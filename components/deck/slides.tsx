import type { DeckCustom } from "@/lib/deck/custom";
import type { ReactNode } from "react";
import { Overlap, Waterfall, Budget, DecisionTree, Pathway, Watch } from "./ReviewGraphics";
import ProductPreview from "./ProductPreview";
import s from "./Buyer.module.css";

const teal = "#4ac9dc";
function Frame({ label, title, children, dark = false }: {
  label: string; title: ReactNode; children: ReactNode; dark?: boolean;
}) {
  return <div className={s.page + (dark ? " " + s.dark : "")}>
    <div className={s.label}>{label}</div>
    <h2>{title}</h2>
    {children}
  </div>;
}

function Costs() {
  return <svg role="img" aria-label="Illustration. Renewal costs rise 12 percent. The change in employee outcomes is unknown." viewBox="0 0 458 355">
    <defs><linearGradient id="costFan"><stop stopColor={teal} stopOpacity=".04"/><stop offset="1" stopColor={teal} stopOpacity=".32"/></linearGradient></defs>
    {[55,115,175,235,295].map(y=><path key={y} d={`M20 ${y}H426`} stroke="#ffffff22"/>)}
    <path d="M28 236 Q190 215 414 143 L414 292 Q220 241 28 236" fill="url(#costFan)" />
    <path d="M28 236 L414 215" stroke={teal} strokeWidth="2" strokeDasharray="6 7"/>
    <path d="M28 236 C155 211 265 154 414 65" fill="none" stroke="#fff" strokeWidth="4"/>
    <circle cx="28" cy="236" r="6" fill="#fff"/><circle cx="414" cy="65" r="7" fill={teal}/>
    <text x="413" y="36" textAnchor="end" fill="#fff" fontSize="21">Renewal cost +12%</text>
    <text x="402" y="207" textAnchor="end" fill="#fff" fontSize="21">Employee value?</text>
    <g fill="#d3dbe6" fontSize="16"><text x="20" y="325">Current plan</text><text x="426" y="325" textAnchor="end">Renewal</text></g>
  </svg>;
}

function Roles() {
  return <div className={s.map}>
    {[
      ["Vendor","Reports participation and outcomes"],
      ["Broker","Compares bids and negotiates terms"],
      ["Carrier","Shows what the plan already covers"],
    ].map(([role,job])=><div key={role}><strong>{role}</strong>{job}</div>)}
    <svg viewBox="0 0 900 64" preserveAspectRatio="none" aria-hidden="true">
      <path d="M148 0V14Q148 32 168 32H732Q752 32 752 14V0M450 0V59" fill="none" stroke={teal} strokeWidth="2"/>
      <path d="M442 49L450 63L458 49" fill={teal}/>
    </svg>
    <div className={s.owner}><strong>HR and Finance</strong>HR recommends what employees need. Finance decides what to fund.</div>
  </div>;
}

export function buildSlides(custom: DeckCustom = {}) {
  const ctx = custom.context;
  return [
    <div key="cover" className={s.page+" "+s.dark+" "+s.cover}>
      <div>
        <div className={s.label}>Independent benefits review</div>
        <h1>{custom.cover?.headline || <>Your benefits costs are rising.<br/><em>Is the value rising too?</em></>}</h1>
        <p>{custom.cover?.sub ?? "Your renewal quote tells you what you’ll pay. What evidence tells you what employees will gain?"}</p>
        <a className={s.link} href="/benefits-brief.pdf" target="_blank" rel="noopener">Read the one-page brief (PDF)</a>
      </div>
      <figure><Costs/><figcaption>Illustrative renewal scenario</figcaption></figure>
    </div>,


    ...(ctx
      ? [
          <div className={s.client+" dk-navy dk-pad"} key="s0b">
            <div className="dk-eyebrow dk-eyebrow-l">
              {ctx.eyebrow ?? "Where this starts for you"}
            </div>
            {ctx.title && <h2 className="dk-h2 dk-h2-l">{ctx.title}</h2>}
            {ctx.lede && <p className="dk-sub dk-sub-l">{ctx.lede}</p>}
            {ctx.points && ctx.points.length > 0 && (
              <div className="dk-grid-2 dk-tight">
                {ctx.points.map((p) => (
                  <div className="dk-gap" key={p.k}>
                    <div className="dk-gap-k">{p.k}</div>
                    <div className="dk-gap-v">{p.v}</div>
                  </div>
                ))}
              </div>
            )}
          </div>,
        ]
      : []),

    <Frame key="overlap" label="Meridian Manufacturing · Illustrative case" title={<>Every program was approved.<br/><em>The portfolio never was.</em></>}>
      <div className={s.duo}>
        <Overlap/>
        <div><h3>Two vendors claim the same result.</h3>
          <p>One employee saw a virtual therapist after a referral from care navigation. Both vendors credit their program for an avoided surgery.</p>
          <p className={s.callout}>How much can Finance count when both reports arrive?</p>
        </div>
      </div>
    </Frame>,

    <Frame key="accountability" dark label="Decision ownership" title="Who is accountable for the outcome?">
      <Roles/>
      <p className={s.takeaway}>Before signing, name one person to check whether the promised outcome actually happens.</p>
    </Frame>,

    <Frame key="scorecard" label="Contract review · Counseling example" title={<>Activity is easy to measure.<br/><em>Value is harder to establish.</em></>}>
      <div className={s.score}>
        <div><b>What the vendor reports</b><b>What the employer needs to know</b></div>
        {[
          ["Enrollment increased","Could employees on every shift get an appointment?"],
          ["Members completed more visits","Did symptoms improve enough to justify more visits?"],
          ["The call center met its response target","How long did people wait to see a clinician?"],
        ].map(([metric,question])=><div key={metric}><span>{metric}</span><strong>{question}</strong></div>)}
      </div>
      <p className={s.takeaway}>Put the outcome, the target and the review date in the contract.</p>
    </Frame>,

    <Frame key="attribution" label="Illustrative savings analysis · Annual figures" title="What would you have spent without it?">
      <p>Start with the vendors’ combined savings claims. Subtract costs that would have fallen anyway, then remove duplicate claims and program fees.</p>
      <Waterfall/>
      <p className={s.takeaway}>Finance can test the $50K estimate against actual claims before booking any savings.</p>
    </Frame>,

    <Frame key="budget" label="Meridian · Illustrative allocation" title="What else could the same money buy?">
      <div className={s.duo}>
        <Budget/>
        <div>
          <h3>One budget, two ways to use it.</h3>
          <p>Meridian’s carrier already includes second opinions. If shift workers struggle to find care, HR could redirect that duplicate fee to evening counseling.</p>
          <p className={s.callout}>Test the change by tracking how long employees wait for their first appointment.</p>
        </div>
      </div>
    </Frame>,

    <Frame key="framework" dark label="Introducing Axionia" title="An independent review before you renew">
      <p>Axionia brings HR, Finance and your broker together around one recommendation for each program.</p>
      <DecisionTree/>
    </Frame>,

    <Frame key="product" label="Axionia platform · Illustrative product preview" title="Which programs need a closer look?">
      <ProductPreview/>
    </Frame>,

    <Frame key="advisor" label="Your dedicated advisor" title="Who challenges the recommendation?">
      <div className={s.advisor}>
        <div>
          <h3>The data raises a question.</h3>
          <p>Only 2% of Meridian employees use the assistance program. Before recommending a cut, your advisor asks staff what gets in the way.</p>
          <p className={s.callout}>If appointment hours exclude a shift, low use can hide unmet demand.</p>
        </div>
        <div className={s.memo}>
          <div className={s.label}>Illustrative advisor recommendation</div>
          <h3>Test evening access before replacing the program.</h3>
          <dl>{[
            ["HR","Confirm the access gap with shift workers."],
            ["Broker","Request evening hours and a wait-time commitment."],
            ["Finance","Set a spending limit for the pilot."],
          ].map(([name,task])=><div key={name}><dt>{name}</dt><dd>{task}</dd></div>)}</dl>
        </div>
      </div>
    </Frame>,

    <Frame key="timeline" label="Sample implementation plan" title="Your first 90 days with Axionia">
      <Pathway steps={[
        ["Days 1–30","Gather contracts, vendor studies, invoices and available claims with HR and your broker.","Program inventory and renewal calendar"],
        ["Days 31–60","Survey employees, benchmark the current mix and test whether reported outcomes apply to your workforce.","Evidence review and gaps in coverage"],
        ["Days 61–90","Rank alternatives with HR and Finance. Agree on what to keep, renegotiate or replace.","Decision brief and negotiation priorities"],
      ]}/>
      <p className={s.takeaway}>If a renewal is imminent, review that contract first.</p>
    </Frame>,

    <Frame key="monitor" label="Between renewals · Illustrative monthly report" title="Your advisor flags what needs attention.">
      <div className={s.report}>
        <div><strong>Days to first counseling appointment</strong><Watch/></div>
        <div>
          <div className={s.alert}>Access target missed</div>
          <h3>Employees now wait 12 days.</h3>
          <p>The target is seven. HR asks the provider for a staffing plan. Your advisor checks the next report to see whether access improved.</p>
        </div>
      </div>
      <div className={s.cycle}><span>Flag missed targets</span><span>Brief Finance monthly</span><span>Reassess quarterly</span></div>
    </Frame>,

    <Frame key="close" dark label="Next steps" title={<>Which renewal is <em>on your desk?</em></>}>
      <div className={s.offers}>
        <div><h3>Free Portfolio Score</h3><p>Share your workforce profile and current benefits. We’ll email a written assessment and a suggested mix of programs. No meeting required.</p>
          <a href="https://axionia.com/request-report">Get your free Portfolio Score</a>
        </div>
        <div><h3>Annual advisory service</h3><p>Bring a renewal date and the programs you want to review. We’ll quote an annual fee for the assessment, reporting and follow-up.</p>
          <a href="https://axionia.com/contact">Discuss a renewal</a>
        </div>
      </div>
      <p className={s.fine}>We take no vendor, carrier or broker commissions. Optional performance fees depend on savings both sides can verify on invoices.</p>
      <a className={s.link} href="/benefits-brief.pdf" target="_blank" rel="noopener">Share the one-page brief (PDF)</a>
    </Frame>,
  ];
}

export const SLIDES = buildSlides();
