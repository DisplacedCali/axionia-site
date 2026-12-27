import { createPublicKey, verify } from "node:crypto";
import { resolveCompanyByDomain } from "@/lib/company";
import { mintDeckLink } from "@/lib/deckLinks";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

// Public verification key only. Rotate alongside Jarvis's local signing key.
// No staff session, database credential or deck signing key leaves Axionia.
const key = createPublicKey({
  key: { kty: "OKP", crv: "Ed25519", x: "62lSL_U3MHyYnjdljddipIjIyOWMCg2609fbWyAyngE" },
  format: "jwk",
});

function reply(data: object, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(req: Request) {
  const size = Number(req.headers.get("content-length"));
  const signature = req.headers.get("x-jarvis-signature") ?? "";
  if (!size || size > 1024 || !/^[a-f0-9]{128}$/.test(signature)) return reply({}, 401);
  const raw = await req.text();
  if (Buffer.byteLength(raw) !== size ||
      !verify(null, Buffer.from("axionia-buyer-v1\n" + raw), key, Buffer.from(signature, "hex"))) {
    return reply({}, 401);
  }
  try {
    const { action, ts, label, domain, id, deck, since, until, offset } = JSON.parse(raw);
    if (!Number.isSafeInteger(ts) || Math.abs(Date.now() / 1000 - ts) > 90 ||
        deck !== "buyer") return reply({}, 400);

    // CRM replication only needs activity metadata. Never export a bearer URL,
    // arbitrary staff labels, visitor identifiers, or gated-deck activity.
    if (action === "links" || action === "events") {
      if (![since, until, offset].every(Number.isSafeInteger) || since < 0 ||
          until <= since || until > ts + 90 || offset < 0) return reply({}, 400);
      const links = action === "links";
      const db = createAdminClient();
      const query = links
        ? db.from("deck_links").select("id,created_at,label,company_id")
        : db.from("deck_events").select("id,created_at,link_label,company_id,event,max_slide,total_slides");
      const { data, error } = await query.eq("deck", "buyer")
        .gte("created_at", new Date(since * 1000).toISOString())
        .lt("created_at", new Date(until * 1000).toISOString())
        .order("created_at").order("id").range(offset, offset + 199);
      if (error || !data) return reply({}, 503);
      const ids = [...new Set(data.map(r => r.company_id).filter(Boolean))];
      const names = new Map<string, string>();
      if (ids.length) {
        const companies = await db.from("companies").select("id,name,domain").in("id", ids);
        if (companies.error) return reply({}, 503);
        for (const c of companies.data) names.set(c.id, c.name || c.domain);
      }
      return reply({ rows: data.map(r => {
        const tag = "label" in r ? r.label : r.link_label;
        return {
          id: r.id, at: r.created_at, company: names.get(r.company_id) || null,
          company_id: r.company_id, kind: "event" in r ? r.event : "created",
          slide: "max_slide" in r ? r.max_slide : null,
          total: "total_slides" in r ? r.total_slides : null,
          label: /^Jarvis-[0-9a-f]{24}$/.test(tag || "") ? tag : null,
        };
      }) });
    }
    if (!["mint", "activity"].includes(action) ||
        typeof label !== "string" || !/^Jarvis-[0-9a-f]{24}$/.test(label) ||
        typeof domain !== "string" || !/^[a-z0-9.-]{1,253}$/.test(domain) ||
        typeof id !== "string" || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(id)) {
      return reply({}, 400);
    }
    const db = createAdminClient();
    if (action === "activity") {
      const { data, count, error } = await db.from("deck_events")
        .select("created_at", { count: "exact" }).eq("deck", "buyer")
        .eq("link_label", label).eq("event", "view")
        .order("created_at", { ascending: false }).limit(1);
      if (error || count === null) return reply({}, 503);
      return reply({ views: count, last: data?.[0]?.created_at ?? null });
    }

    // A replay can only retrieve this request's row, never mint another link.
    const existing = await db.from("deck_links").select("url").eq("id", id)
      .eq("label", label).eq("deck", "buyer").maybeSingle();
    if (existing.error) return reply({}, 503);
    if (existing.data) return reply({ url: existing.data.url });
    const company = await resolveCompanyByDomain(db, domain);
    const token = mintDeckLink(label, 30, "buyer", company ? { kind: "company", id: company.id } : null);
    if (!token) return reply({}, 503);
    const url = "https://www.axionia.com/deck?k=" + encodeURIComponent(token);
    const { error } = await db.from("deck_links").insert({
      id, deck: "buyer", label, url, company_id: company?.id ?? null,
      expires_at: new Date(Date.now() + 30 * 86400000).toISOString(),
    });
    if (error) return reply({}, 503);
    return reply({ url });
  } catch {
    return reply({}, 503);
  }
}
