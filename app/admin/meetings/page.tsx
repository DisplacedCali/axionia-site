import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { Section } from "@/components/ui";
import MeetingNotes from "@/components/admin/MeetingNotes";

export const dynamic = "force-dynamic";

type Playbook = {
  title: string;
  objective: string;
  prep: string[];
  opening: string;
  agenda: { time: string; title: string; questions: string[] }[];
  value: string;
  close: string;
  capture: string[];
  signals: string[];
};

const playbooks: Record<"investor" | "buyer", Playbook> = {
  investor: {
    title: "Investor / strategic adviser",
    objective: "Pressure-test the commercial thesis, learn what evidence matters, and earn relevant introductions. Fundraising is a separate conversation unless agreed in advance.",
    prep: [
      "Review the person's background and investment or operating experience.",
      "Identify the one commercial assumption you most need their help testing.",
      "Bring a concise description of Axionia, known evidence, and what remains unproven. Separate facts from hypotheses.",
    ],
    opening: "I believe employers would benefit from a more independent way to evaluate healthcare investments. I'm testing where that becomes a business. I'd value your candid view of where the thesis could be wrong.",
    agenda: [
      { time: "0–5 min", title: "Context and credibility", questions: [
        "What is most relevant in your experience to this problem?",
        "Here is what we believe, what we have learned so far, and what we are testing next.",
      ] },
      { time: "5–20 min", title: "Test the business thesis", questions: [
        "Where do you see the biggest commercial risk?",
        "Who has the strongest incentive to pay: employers, consultants, or another buyer? Why?",
        "What alternatives or incumbents would make this difficult to sell?",
        "What would you need to see to believe the business is repeatable?",
        "What evidence or milestone would make this investable? What would make you pass?",
        "What would you test first if you were building this?",
      ] },
      { time: "20–25 min", title: "Exchange perspective", questions: [
        "Offer one relevant insight from healthcare analytics or benefits evaluation, clearly distinguishing evidence from opinion.",
        "Ask which part of the current thesis resonates and which needs revision.",
      ] },
      { time: "25–30 min", title: "Next steps", questions: [
        "Who are two or three people you think we should speak to?",
        "Would you be comfortable introducing us, or should we reach out directly?",
        "What would be useful to share when we next reconnect?",
      ] },
    ],
    value: "Provide a concise, relevant industry observation or an update on validated market learning. Offer to share a short synthesis after discovery, without promising confidential information or unsupported results.",
    close: "Confirm any introduction or follow-up explicitly. Thank them for challenging the thesis; do not treat friendly feedback as investment intent.",
    capture: ["Commercial risks and objections", "Buyer / channel hypotheses", "Evidence or milestones required", "Direct quotes (with permission where appropriate)", "Introductions and follow-up commitments", "Next experiment, owner and due date"],
    signals: ["Specific introduction or agreed follow-up", "Concrete milestone or evidence requirement", "Explicit reasons for passing or skepticism", "Distinguish advice, interest and actual investment commitment"],
  },
  buyer: {
    title: "Potential buyer / market research",
    objective: "Understand a real decision, pain, ownership, current alternatives and the conditions that could support a paid engagement. Do not lead with a demo.",
    prep: [
      "Review the organization, interviewee's role and relevant benefits context from known sources.",
      "Choose a recent decision or investment to explore, not a product feature to sell.",
      "Ask permission before taking attributed notes or recording; avoid member-level or confidential data.",
    ],
    opening: "I'm exploring how employers make healthcare benefit decisions, particularly how they assess value and vendor claims. I'd like to understand a recent decision you've made, what worked and what didn't. I'm not here to give you a sales presentation.",
    agenda: [
      { time: "0–5 min", title: "Understand the role", questions: [
        "What healthcare benefit decisions are you responsible for?",
        "Walk me through the last time you evaluated a new benefit, vendor, or renewal.",
      ] },
      { time: "5–20 min", title: "Follow the real decision", questions: [
        "What triggered the evaluation? What made it urgent, or not?",
        "What did you do, who was involved, and who made the final decision?",
        "What took the most time or created the most uncertainty?",
        "What did your broker, consultant, vendor, or internal team provide? What was still missing?",
        "How did you assess ROI and the credibility of savings claims? What happened after the decision?",
        "What did the process cost in time, spend, or missed opportunities, if you can estimate?",
        "How have you addressed the problem before? What would make independent help unnecessary?",
        "Who controls the budget? When does funding or procurement typically open up?",
      ] },
      { time: "20–25 min", title: "Give something useful", questions: [
        "Reflect back what you heard and ask whether you interpreted it correctly.",
        "Offer one relevant observation or practical way to frame uncertainty. Ask whether it helps.",
        "Only if invited, briefly explain the service hypothesis and ask what would make it useful or not.",
      ] },
      { time: "25–30 min", title: "Test a next step", questions: [
        "Is there an upcoming decision where independent analysis would be useful?",
        "If a defined assessment could help, what would its scope, decision deadline and approval path look like?",
        "Would you consider a small paid pilot on that decision? If not, what would prevent it?",
        "Who else should we speak with, and may we follow up?",
      ] },
    ],
    value: "Offer one useful observation from experience or a practical decision question. If appropriate, offer to share aggregated, anonymized themes after multiple interviews, with no identifying or confidential details.",
    close: "Agree on a specific next step only if warranted. Record objections and no-interest responses as useful evidence, not failures.",
    capture: ["Recent decision and triggering event", "Pain, frequency and impact", "Current solution and its limitations", "Decision-maker, budget owner and procurement timing", "Direct quotes and counterevidence", "Willingness to pay / pilot scope (not assumed)", "Agreed next step, owner and due date"],
    signals: ["Specific recent decision with measurable friction", "Budget, decision-maker and timeline identified", "Concrete paid-pilot or procurement discussion", "No urgency, adequate incumbent solution or no budget is meaningful counterevidence"],
  },
};

export default async function MeetingPlaybooksPage({ searchParams }: { searchParams: { type?: string } }) {
  await requireStaff();
  const type = searchParams.type === "investor" ? "investor" : "buyer";
  const p = playbooks[type];
  return (
    <Section className="pt-12 pb-24">
      <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
        <div>
          <h1 className="font-serif font-light text-4xl">Meeting playbooks</h1>
          <p className="mt-3 text-[14px] text-gray-warm max-w-2xl">A conversation guide, not a script. Choose the prompts that fit, listen to the answer, and follow the evidence.</p>
        </div>
        <Link href="/admin/companies" className="text-blue text-sm hover:underline">Company CRM</Link>
      </div>
      <nav aria-label="Meeting type" className="flex flex-wrap gap-2 mb-8">
        {(["buyer", "investor"] as const).map((key) => (
          <Link key={key} href={"/admin/meetings?type=" + key} aria-current={key === type ? "page" : undefined}
            className={"border px-4 py-2 text-sm " + (key === type ? "bg-navy text-base border-navy" : "border-border text-navy hover:border-navy")}>
            {key === "buyer" ? "Buyer / research" : "Investor / adviser"}
          </Link>
        ))}
      </nav>
      <div className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-8 items-start">
        <div className="space-y-6">
          <div className="border border-border p-6">
            <h2 className="font-serif text-2xl">{p.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-warm">{p.objective}</p>
            <h3 className="mt-6 font-mono uppercase tracking-wider text-[11px] text-navy">Before the meeting</h3>
            <ul className="list-disc pl-5 mt-2 space-y-2 text-sm">{p.prep.map((s) => <li key={s}>{s}</li>)}</ul>
            <h3 className="mt-6 font-mono uppercase tracking-wider text-[11px] text-navy">Suggested opening</h3>
            <p className="mt-2 pl-4 border-l-2 border-blue font-serif text-lg italic">{p.opening}</p>
          </div>
          {p.agenda.map((a) => (
            <div className="border border-border p-6" key={a.title}>
              <p className="font-mono text-[10px] uppercase tracking-wider text-gray-cool">{a.time}</p>
              <h3 className="font-serif text-xl mt-1">{a.title}</h3>
              <ul className="list-disc pl-5 mt-3 space-y-2.5 text-[14px] leading-relaxed">
                {a.questions.map((q) => <li key={q}>{q}</li>)}
              </ul>
            </div>
          ))}
          <div className="border-l-2 border-teal bg-base-2 p-5">
            <h3 className="font-serif text-xl">Give value</h3><p className="mt-2 text-sm leading-relaxed">{p.value}</p>
            <h3 className="font-serif text-xl mt-5">Close</h3><p className="mt-2 text-sm leading-relaxed">{p.close}</p>
          </div>
        </div>
        <aside className="space-y-6">
          <div className="border border-border p-5">
            <h3 className="font-serif text-xl">What counts as evidence</h3>
            <ul className="list-disc pl-5 mt-3 space-y-2 text-sm leading-relaxed">{p.signals.map((s) => <li key={s}>{s}</li>)}</ul>
            <p className="mt-4 text-xs text-gray-warm">Compliments, enthusiasm and hypothetical interest are not commitments.</p>
          </div>
          <MeetingNotes key={type} title={p.title} fields={p.capture} />
          <Link href="/admin/companies" className="inline-block text-sm text-blue hover:underline">Record agreed next action in company CRM</Link>
        </aside>
      </div>
    </Section>
  );
}
