import {
  Eyebrow,
  EyebrowLight,
  Section,
  DarkSection,
  GhostButton,
  GhostButtonLight,
  GradientButton,
  GradientRule,
} from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";

export const metadata = {
  title: "Pricing",
  description:
    "Compare the free Portfolio Score with an annual advisory plan. Get a quote based on your programs, data and review schedule.",
};

const tiers = [
  {
    label: "Portfolio Score",
    price: "Free",
    body: "Share your workforce profile and benefits. Receive a written assessment and a suggested mix of programs by email. No meeting required.",
    ctaLabel: "Get your free Portfolio Score",
    ctaHref: "/request-report",
    featured: false,
  },
  {
    label: "Annual advisory service",
    price: "Custom quote",
    body: "An independent advisor reviews your portfolio each year, tests vendor claims and helps HR and Finance track results between renewals. Agree on review dates and reporting needs up front.",
    ctaLabel: "Get a quote",
    ctaHref: "/contact",
    featured: true,
  },
  /*
    The founding-membership tier lived here. Removed with the rest of the
    founder content: a published prepay-and-council-seat tier reads as raising
    capital, and a buyer evaluating a five-year vendor relationship reacts badly
    to that. The offer still exists — it's discussed directly, and the deck is
    at /deck/founders behind a signed link.
  */
];

export default function Pricing() {
  return (
    <>
      {/* ─────────────── HERO ─────────────── */}
      <div className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-52 -right-32 w-[560px] h-[560px] rounded-full opacity-[0.06] blur-3xl"
          style={{
            background:
              "radial-gradient(circle, #4AC9DC 0%, #2463EB 55%, transparent 72%)",
          }}
        />
        <Section className="relative pt-24 pb-16">
          <Reveal>
            <Eyebrow>Pricing</Eyebrow>
            <h1 className="font-serif font-light text-[40px] sm:text-5xl md:text-7xl leading-[1.06] sm:leading-[1.08] tracking-tight max-w-3xl">
              Start with a free assessment.
              <br />Get an annual quote for ongoing advice.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-measure text-[17px] leading-[1.7] text-gray-warm">
              Your annual fee depends on the programs and vendors in scope, the data available for review and how often you want to meet. We agree on the rate at the start and hold it for the contract term.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-14">
              <GradientRule />
            </div>
          </Reveal>
        </Section>
      </div>

      {/* ─────────────── TIERS ─────────────── */}
      <div className="bg-base-2">
        <Section className="py-16 sm:py-24">
          <Stagger className="grid md:grid-cols-2 gap-8">
            {tiers.map((t) => (
              <StaggerItem
                key={t.label}
                className={`group relative flex flex-col bg-base p-9 border transition-colors duration-300 overflow-hidden ${
                  t.featured
                    ? "border-navy"
                    : "border-border hover:border-navy"
                }`}
              >
                {t.featured && (
                  <div className="absolute top-0 left-0 h-full w-[3px] bg-axionia-gradient" />
                )}
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-warm">
                  {t.label}
                </span>
                <span className="font-serif font-light text-4xl mt-4 mb-1">
                  {t.price}
                </span>
                <p className="text-[14px] leading-[1.7] text-gray-warm mt-4 flex-1">
                  {t.body}
                </p>
                <div className="mt-8">
                  <GhostButton href={t.ctaHref}>{t.ctaLabel}</GhostButton>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Section>
      </div>

      {/* ─────────────── HOW PRICING WORKS (dark) ─────────────── */}
      <DarkSection>
        <div className="grid lg:grid-cols-[1fr_1fr] gap-14 items-start">
          <div>
            <Reveal>
              <EyebrowLight>Why it&rsquo;s priced this way</EyebrowLight>
              <h2 className="font-serif font-light text-4xl md:text-5xl leading-[1.12] max-w-xl">
                What your annual fee covers
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-measure text-[16px] leading-[1.75] text-gray-cool">
                Bring your advisor into renewal discussions with your broker. Ask for a second opinion on a new proposal, review performance against the original assumptions and decide when to change course.
              </p>
            </Reveal>
          </div>

          <Stagger className="grid gap-8 lg:pt-4">
            <StaggerItem className="border-t border-white/15 pt-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal mb-2">
                No per-report fees
              </div>
              <p className="text-[15px] leading-[1.7] text-gray-cool">
                You aren&rsquo;t charged for asking another question or running another
                scenario. That would penalize exactly the behavior we want.
              </p>
            </StaggerItem>
            <StaggerItem className="border-t border-white/15 pt-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal mb-2">
                No vendor commissions
              </div>
              <p className="text-[15px] leading-[1.7] text-gray-cool">
                We take no compensation from any vendor, broker, or carrier whose
                programs we evaluate. Ever.
              </p>
            </StaggerItem>
            <StaggerItem className="border-t border-white/15 pt-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal mb-2">
                Optional performance terms
              </div>
              <p className="text-[15px] leading-[1.7] text-gray-cool">
                You can choose to tie part of the fee to savings both sides can verify on invoices. Model estimates never determine our compensation.
              </p>
            </StaggerItem>
            <StaggerItem className="border-t border-white/15 pt-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal mb-2">
                Your rate is locked when you join
              </div>
              <p className="text-[15px] leading-[1.7] text-gray-cool">
                The agreed rate stays fixed for the term, even when your spending changes.
              </p>
            </StaggerItem>
            <StaggerItem className="border-t border-white/15 pt-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal mb-2">
                A schedule that fits your data
              </div>
              <p className="text-[15px] leading-[1.7] text-gray-cool">
                For example, you might choose a short monthly update for Finance and a quarterly review with HR, with earlier notice if a vendor misses an agreed target.
              </p>
            </StaggerItem>
          </Stagger>
        </div>
      </DarkSection>

      {/* ─────────────── VERIFIABLE SAVINGS ─────────────── */}
      <div className="bg-base-2">
        <Section className="py-16 sm:py-24">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <Eyebrow>Performance pricing</Eyebrow>
              <h2 className="font-serif font-light text-3xl md:text-5xl leading-tight">
                Which savings qualify?
              </h2>
              <p className="mt-6 text-[16px] leading-[1.7] text-gray-warm">
                If you choose performance pricing, we agree on a baseline, the costs to include and how to verify the result before work begins.
              </p>
            </div>
          </Reveal>

          <Stagger className="grid md:grid-cols-2 gap-px bg-border border border-border">
            <StaggerItem className="bg-base p-8 md:p-10">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-pos" />
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-pos">
                  Verifiable — we&rsquo;ll take risk here
                </span>
              </div>
              <h3 className="font-serif text-2xl mb-4">
                Savings you can point at on an invoice.
              </h3>
              <ul className="space-y-2.5 mb-5">
                {[
                  "A contracted rate that actually came down",
                  "An administration fee eliminated",
                  "A duplicate program cancelled",
                  "Rebate pass-through recovered in renegotiation",
                  "Ineligible dependents removed from the plan",
                ].map((x) => (
                  <li
                    key={x}
                    className="text-[14px] leading-[1.6] text-gray-warm pl-4 border-l-2 border-pos/30"
                  >
                    {x}
                  </li>
                ))}
              </ul>
              <p className="text-[13px] leading-[1.65] text-gray-warm">
                We compare the agreed baseline with actual invoices and account for the costs of making the change.
              </p>
            </StaggerItem>

            <StaggerItem className="bg-base p-8 md:p-10">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-caution" />
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-caution">
                  Modeled — we will never price on this
                </span>
              </div>
              <h3 className="font-serif text-2xl mb-4">
                Savings that depend on someone&rsquo;s estimate.
              </h3>
              <ul className="space-y-2.5 mb-5">
                {[
                  "A clinical program's projected reduction in spend",
                  "Avoided surgeries or avoided admissions",
                  "Productivity or absenteeism improvements",
                  "Retention and satisfaction gains",
                ].map((x) => (
                  <li
                    key={x}
                    className="text-[14px] leading-[1.6] text-gray-warm pl-4 border-l-2 border-caution/30"
                  >
                    {x}
                  </li>
                ))}
              </ul>
              <p className="text-[13px] leading-[1.65] text-gray-warm">
                Every one of these requires an attribution judgment. If our fee moved
                with those judgments, we&rsquo;d have exactly the conflict we exist to
                expose — and you could no longer trust the haircuts we apply to a
                vendor&rsquo;s claim.
              </p>
            </StaggerItem>
          </Stagger>

          <Reveal delay={0.15}>
            <div className="mt-8 border-l-2 border-blue pl-6 py-1 max-w-2xl">
              <p className="font-serif italic text-xl md:text-2xl leading-snug text-navy">
                An independent check that gets paid more when the number is bigger
                isn&rsquo;t independent.
              </p>
            </div>
            <div className="mt-8">
              <GhostButton href="/contact?interest=performance-pricing">
                Discuss an at-risk arrangement
              </GhostButton>
            </div>
          </Reveal>
        </Section>
      </div>

      {/* ─────────────── ON-PREM ─────────────── */}
      <Section className="py-16 sm:py-24">
        <Reveal>
          <div className="grid md:grid-cols-[1fr_1.2fr] gap-12 items-start">
            <div>
              <Eyebrow>Enterprise Add-On</Eyebrow>
              <h2 className="font-serif font-light text-3xl md:text-4xl leading-tight">
                On-Prem HR AI Agents
              </h2>
            </div>
            <div>
              <p className="text-[15px] leading-[1.7] text-gray-warm max-w-measure">
                For organizations with strict data-residency, security, or procurement
                requirements, Axionia offers a custom on-premises implementation of its
                HR AI agents — a dedicated buy-up layered on top of the standard service,
                not a replacement for it. Your data stays inside your infrastructure.
                This is the usual path at large employers, who tend to have both the
                procurement requirements and the internal capacity to host it.
              </p>
              <p className="mt-4 text-[15px] leading-[1.7] text-gray-warm max-w-measure">
                Because every on-prem deployment is scoped to the buyer&rsquo;s
                environment, pricing is quoted directly rather than published.
              </p>
              <div className="mt-7">
                <GhostButton href="/contact?interest=on-prem">
                  Contact us about on-prem
                </GhostButton>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* ─────────────── CONVERSION ─────────────── */}
      <DarkSection>
        <div className="max-w-3xl">
          <Reveal>
            <EyebrowLight>Start here</EyebrowLight>
            <h2 className="font-serif font-light text-4xl md:text-6xl leading-[1.1]">
              Start with the free score. Decide the rest later.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-measure text-[16px] leading-[1.75] text-gray-cool">
              Request your Portfolio Score by email, or bring us a renewal date and the programs you want to review for an annual quote.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-4">
              <GradientButton href="/request-report">Get your free report</GradientButton>
              <GhostButtonLight href="/contact">Get a quote</GhostButtonLight>
            </div>
          </Reveal>
        </div>
      </DarkSection>
    </>
  );
}
