import { Section, DarkSection, Eyebrow, EyebrowLight, GhostButton, GhostButtonLight } from "@/components/ui";
import { Pathway, Watch, Budget } from "@/components/deck/ReviewGraphics";
import styles from "@/components/deck/Buyer.module.css";
import { assessment, oversight } from "@/components/ReviewPlan";

export const metadata = {
  title: "Benefits advisory for HR and Finance",
  description: "Work with an independent benefits advisor on your next renewal, from the first inventory to monthly reporting and quarterly reviews.",
};

export default function Advisory() {
  return (
    <>
      <Section>
        <Eyebrow>Annual advisory service</Eyebrow>
        <h1 className="font-serif text-5xl md:text-7xl max-w-4xl leading-[1.07]">Who checks the results after you sign?</h1>
        <p className="text-lg my-6 max-w-2xl leading-relaxed">A dedicated advisor learns how your business works. Bring a contract, a new proposal or a question about employee access. Your advisor will review the evidence with HR, challenge assumptions with the vendor and help Finance decide what to fund.</p>
        <div className="flex gap-5 items-center flex-wrap">
          <GhostButton href="/contact">Discuss a renewal</GhostButton>
          <a href="/deck" className="underline underline-offset-4">View the buyer deck</a>
        </div>
      </Section>
      <div className="bg-white">
        <Section>
          <Eyebrow>Sample implementation plan</Eyebrow>
          <h2 className="font-serif text-4xl sm:text-5xl">Your first 90 days</h2>
          <div className={styles.site}>
            <Pathway steps={assessment.map(([period,question,body]) => [period,body,question])} />
          </div>
          <p className="mt-8 max-w-2xl">If a contract expires sooner, we start there. Your broker leads the negotiation with evidence your team can take back to the vendor.</p>
        </Section>
      </div>
      <Section>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <Eyebrow>Illustrative case · Meridian Manufacturing</Eyebrow>
            <h2 className="font-serif text-4xl sm:text-5xl leading-tight">Low use can hide a real need.</h2>
            <p className="mt-6 leading-relaxed">Only 2% of Meridian’s employees use the assistance program. Before recommending a cut, an advisor would compare survey responses with appointment availability. Can night shift workers get counseling when they need it?</p>
            <p className="mt-5 leading-relaxed">The carrier already includes second opinions. If hours are the barrier, HR could move the duplicate $98K fee into an evening pilot and ask the provider to commit to a wait-time target.</p>
          </div>
          <div className={styles.site}><Budget /></div>
        </div>
      </Section>
      <DarkSection>
        <div className="grid lg:grid-cols-2 items-center gap-10 lg:gap-20">
          <div>
            <EyebrowLight>Sample review schedule</EyebrowLight>
            <h2 className="font-serif text-4xl sm:text-5xl leading-tight">A missed target triggers a conversation.</h2>
            <p className="mt-5 text-gray-cool leading-relaxed">Agree on the warning signs up front. Where data arrives weekly, your advisor can check for exceptions each week. If the provider reports less often, agree on what you can check sooner.</p>
            <dl>{oversight.map(([when,title,body])=><div className="mt-5 border-t border-white/25 pt-4" key={when}>
              <dt className="text-teal">{when} · {title}</dt><dd className="mt-1 text-base">{body}</dd>
            </div>)}</dl>
          </div>
          <figure className={styles.site+" bg-white text-navy p-5 md:p-9"}>
            <figcaption>Wait for a first counseling appointment, in days</figcaption>
            <Watch />
            <p className="border-t border-border pt-5 text-sm">In this example, employees waited nine days in May. HR asks for a staffing plan. When the wait reaches twelve days in June, the broker brings the missed target to the contract review.</p>
          </figure>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <GhostButtonLight href="/pricing">Explore annual pricing</GhostButtonLight>
          <GhostButtonLight href="/request-report">Get your free Portfolio Score</GhostButtonLight>
        </div>
      </DarkSection>
    </>
  );
}
