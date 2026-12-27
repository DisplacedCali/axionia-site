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
    const { action, ts, label, domain, id, deck } = JSON.parse(raw);
    if (!Number.isSafeInteger(ts) || Math.abs(Date.now() / 1000 - ts) > 90 ||
        deck !== "buyer" || !["mint", "activity"].includes(action) ||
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
