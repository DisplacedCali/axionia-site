import {
  Eyebrow,
  EyebrowLight,
  Section,
  DarkSection,
  GhostButton,
  GhostButtonLight,
  GradientButton,
} from "@/components/ui";
import ProductPreview from "@/components/deck/ProductPreview";
import styles from "@/components/deck/Buyer.module.css";
import WorkflowDemo from "@/components/WorkflowDemo";
import ReportDemo from "@/components/ReportDemo";
import ObjectiveWeighting from "@/components/ObjectiveWeighting";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "The Platform",
  description: "Explore a sample benefits portfolio, compare vendor ratings and test the assumptions behind a renewal decision.",
};


export default function Platform() {
  return (
    <>
      <Section>
        <Eyebrow>Platform preview</Eyebrow>
        <h1 className="font-serif text-5xl md:text-6xl leading-tight">Which programs need a closer look?</h1>
        <p className="my-6 max-w-3xl text-lg leading-relaxed">Explore Meridian’s illustrative portfolio. Select a view to see why a vendor earned its rating, how participation changes the estimate or when a missed target calls for action.</p>
        <div className={styles.site}><ProductPreview standalone /></div>
        <div className="mt-9 flex flex-wrap items-center gap-5">
          <GhostButton href="#report">Test the assumptions</GhostButton>
          <a className="underline underline-offset-4" href="/benefits-brief.pdf">Read the one-page brief (PDF)</a>
        </div>
      </Section>
      {/* ─────────────── INTERACTIVE REPORT ─────────────── */}
      <div id="report" className="bg-base-2 scroll-mt-24">
        <Section className="py-16 sm:py-24">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <Eyebrow>Interactive example</Eyebrow>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight">How sensitive is the result to participation?</h2>
              <p className="mt-5 leading-relaxed">Change the workforce profile and assumptions in this sample report. Watch how the estimate moves before deciding which figures to ask a vendor to verify.</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ReportDemo />
          </Reveal>

          {/*
            The demo lets you turn the dials; this is the finished thing on a
            worked example, assumption ledger and all. Deliberately not gated —
            this page promises nothing is hidden behind a login two screens up,
            and putting the proof of that behind an email capture would break
            the promise on the page that makes it.
          */}
          <Reveal delay={0.15}>
            <div className="mt-12 border-l-2 border-blue pl-6 max-w-2xl">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-blue mb-2">
                The finished article
              </div>
              <p className="text-[16px] leading-[1.75] text-gray-warm">
                In this separate worked example, follow seven programs from combined vendor claims of $5.02M to an adjusted estimate of $2.16M. The report lists the assumptions behind each adjustment.
              </p>
              <div className="mt-5">
                <GhostButton href="/example-report.html">
                  Read a full worked report
                </GhostButton>
              </div>
            </div>
          </Reveal>
        </Section>
      </div>

      {/* ─────────────── OBJECTIVE WEIGHTING ─────────────── */}
      <Section className="py-16 sm:py-24">
        <ObjectiveWeighting />
      </Section>

      <DarkSection>
        <EyebrowLight>From analysis to action</EyebrowLight>
        <h2 className="font-serif text-4xl md:text-5xl leading-tight">An advisor helps you act on the results.</h2>
        <p className="mt-6 max-w-2xl leading-relaxed">Take a disputed savings claim to your advisor. Together you can trace it to the underlying study, request evidence from the vendor and negotiate a performance measure with your broker.</p>
        <div className="flex gap-4 mt-8 flex-wrap">
          <GhostButtonLight href="/advisory">See the first 90 days</GhostButtonLight>
          <GhostButtonLight href="/platform/outputs">See what you receive</GhostButtonLight>
        </div>
      </DarkSection>

      {/* ─────────────── WORKFLOW WALKTHROUGH ─────────────── */}
      <div className="bg-base-2">
        <Section className="py-16 sm:py-24">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <Eyebrow>Illustrative example</Eyebrow>
              <h2 className="font-serif font-light text-3xl md:text-5xl leading-tight">
                Follow a sample renewal.
              </h2>
              <p className="mt-6 text-[16px] leading-[1.7] text-gray-warm">
                Meridian Manufacturing&rsquo;s broker just recommended a virtual MSK
                program at $180 PMPM in savings. Step through what Axionia found.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <WorkflowDemo />
          </Reveal>
        </Section>
      </div>

      {/* ─────────────── CONVERSION ─────────────── */}
      <DarkSection>
        <div className="max-w-3xl">
          <Reveal>
            <EyebrowLight>Start here</EyebrowLight>
            <h2 className="font-serif font-light text-4xl md:text-6xl leading-[1.1]">
              Get this run on your actual portfolio.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-measure text-[16px] leading-[1.75] text-gray-cool">
              The Portfolio Score is free and there&rsquo;s no sales call attached to
              it. If it&rsquo;s useful, the deeper analysis is there when you want it.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-4">
              <GradientButton href="/request-report">Get your free report</GradientButton>
              <GhostButtonLight href="/contact">Book a call</GhostButtonLight>
            </div>
          </Reveal>
        </div>
      </DarkSection>
    </>
  );
}
