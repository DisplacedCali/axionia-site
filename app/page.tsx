import { Section, DarkSection, Eyebrow, EyebrowLight, PrimaryButton, GhostButton, GhostButtonLight } from "@/components/ui";
import RenewalBrief from "@/components/RenewalBrief";
import { DecisionTree, Overlap, Waterfall } from "@/components/deck/ReviewGraphics";
import styles from "@/components/deck/Buyer.module.css";
import RadarPreview from "@/components/RadarPreview";

export const metadata = {
  title: { absolute: "Axionia | Independent benefits review for HR and Finance" },
  description: "Compare the cost and value of employee benefits before renewal. Axionia helps HR and Finance test vendor claims and decide which programs to keep, renegotiate or replace.",
};

export default function Home() {
  return (
    <>
      <Section>
        <div className="grid lg:grid-cols-[1.08fr_1fr] gap-10 lg:gap-16 items-center">
          <div>
            <Eyebrow>Independent benefits review</Eyebrow>
            <h1 className="font-serif font-light text-[44px] sm:text-[64px] lg:text-[68px] leading-[1.03] tracking-tight">
              Your benefits costs are rising. Is the value rising too?
            </h1>
            <p className="mt-6 text-lg leading-relaxed max-w-xl">
              Axionia helps HR show Finance what employees gain from each program, which savings the evidence supports and what to change before renewal.
            </p>
            <p className="mt-4 max-w-xl text-gray-warm leading-relaxed">
              An independent advisor works with your team and broker to compare vendor claims with your costs, workforce needs and employee feedback.
            </p>
            <div className="mt-8 flex flex-wrap gap-5 items-center">
              <PrimaryButton href="/request-report">Get your free Portfolio Score</PrimaryButton>
              <a href="/deck" className="text-sm underline underline-offset-4">View the buyer deck</a>
              <a href="/benefits-brief.pdf" className="text-sm underline underline-offset-4">One-page brief (PDF)</a>
            </div>
          </div>
          <RenewalBrief />
        </div>
      </Section>

      <div className="bg-white">
        <Section>
          <div className="grid md:grid-cols-2 items-center gap-10 lg:gap-20">
            <div>
              <Eyebrow>Inside a renewal · Illustrative case</Eyebrow>
              <h2 className="font-serif text-4xl sm:text-5xl leading-tight">Every program was approved. The portfolio never was.</h2>
              <p className="mt-6 leading-relaxed">Meridian has two weeks to renew its virtual therapy contract. A care navigator referred an employee to therapy. The employee recovered without surgery. Both vendors count the avoided surgery as savings.</p>
              <p className="mt-5 text-xl leading-snug">HR wants to keep a service employees use. Finance needs to know how much of the savings it can count.</p>
            </div>
            <div className={styles.site}><Overlap /></div>
          </div>
        </Section>
      </div>
      <Section>
        <Eyebrow>Testing vendor claims · Illustrative annual amounts</Eyebrow>
        <h2 className="font-serif text-4xl sm:text-5xl leading-tight">What would you have spent without it?</h2>
        <p className="mt-5 max-w-3xl leading-relaxed">Across a year of claims, some costs would have fallen even without the programs. Estimate that baseline using comparable employees, remove savings another vendor already counted and subtract the fees.</p>
        <div className={styles.site}><Waterfall /></div>
        <div className="flex flex-wrap gap-6 items-center justify-between">
          <p className="max-w-xl leading-relaxed">The $50K is an estimate to test against claims. If the comparison data is missing, Finance should leave that amount out of the budget.</p>
          <GhostButton href="/check-a-claim">Check a vendor claim</GhostButton>
        </div>
      </Section>
      <DarkSection>
        <EyebrowLight>How Axionia helps</EyebrowLight>
        <h2 className="font-serif text-4xl sm:text-5xl leading-tight">What deserves another year of funding?</h2>
        <p className="my-6 max-w-3xl leading-relaxed text-gray-cool">Your advisor works with HR, Finance and your broker to compare each program with the alternatives. Sometimes the evidence supports spending more to close a gap in care.</p>
        <div className={styles.site}><DecisionTree /></div>
        <div className="flex flex-wrap gap-4 mt-10">
          <GhostButtonLight href="/platform">Explore the platform</GhostButtonLight>
          <GhostButtonLight href="/advisory">How advisory works</GhostButtonLight>
        </div>
      </DarkSection>
      <Section>
        <Eyebrow>Between renewals</Eyebrow>
        <h2 className="font-serif text-4xl sm:text-5xl leading-tight">Someone owns the follow-up.</h2>
        <p className="mt-5 max-w-2xl leading-relaxed">Your advisor checks results against the promise behind each renewal. HR gets an early warning when a target slips. Finance gets a short monthly update and a quarterly opportunity to change course.</p>
        <div className="grid md:grid-cols-3 gap-7 mt-10">
          {[
            ["HR leaders","Show what employees need and why a program deserves funding.","/for/hr"],
            ["Finance teams","Separate verified savings from assumptions in the budget.","/for/cfo"],
            ["Brokers","Bring a measurable outcome to the negotiating table.","/for/brokers"],
          ].map(([role,body,href])=><a key={href} href={href} className="group border-t border-blue pt-4">
            <h3 className="font-serif text-3xl group-hover:underline">{role} →</h3>
            <p className="mt-3 leading-relaxed">{body}</p>
          </a>)}
        </div>
      </Section>
      <Section>
        <h2 className="font-serif text-4xl sm:text-5xl leading-tight">Start with a free Portfolio Score</h2>
        <p className="my-5 max-w-2xl leading-relaxed">Tell us about your workforce and benefits. We’ll email a written assessment and a suggested mix of programs. No meeting required. Here’s an illustrative score.</p>
        <RadarPreview />
        <div className="mt-8 flex flex-wrap gap-4">
          <PrimaryButton href="/request-report">Get your free Portfolio Score</PrimaryButton>
          <GhostButton href="/example-report.html">Read a sample report</GhostButton>
          <GhostButton href="/contact">Discuss a renewal</GhostButton>
        </div>
      </Section>
    </>
  );
}
