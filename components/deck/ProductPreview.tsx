"use client";

import { useRef, useState } from "react";
import DeckFlow from "./DeckFlow";
import s from "./Buyer.module.css";

// Values are the illustrative Meridian scenarios in DeckFlow and the renewal brief.
const views = [
  { name: "Portfolio", heading: "Annual program costs", total: "$1.84M", unit: "8 programs",
    rows: [["Keep or expand",620,"$620K"],["Renegotiate",980,"$980K"],["Cut or replace",240,"$240K"]],
    max: 1000, note: "Review $980K in contracts", why: "Start with virtual therapy. Ask the navigation vendor where its reported savings overlap. These totals represent spending, not savings." },
  { name: "Ratings", heading: "Virtual therapy", total: "5.8 / 10", unit: "Evidence score",
    rows: [["Economic impact",7.2,"7.2"],["Transparency",4.2,"4.2"],["Attribution",3.5,"3.5"]],
    max: 10, note: "Ask for the comparison group", why: "These three of six rating dimensions show why the economic case deserves a second look. Check whether participants and nonparticipants had similar costs before enrollment." },
  { name: "Market", heading: "Fit for this workforce", total: "8.6 / 10", unit: "Onsite therapy",
    rows: [["Current vendor",4.2,"4.2"],["Kinetic Health",7.4,"7.4"],["Onsite therapy",8.6,"8.6"]],
    max: 10, note: "Compare coverage by shift", why: "An onsite option ranks highest for workforce fit. Confirm which locations and shifts it can actually serve before switching." },
  { name: "Scenarios", heading: "Virtual care savings", total: "$54", unit: "Expected per member per month",
    rows: [["Low participation",18,"$18"],["Expected",54,"$54"],["High participation",94,"$94"]],
    max: 100, note: "Check the enrollment assumption", why: "The scenarios assume 8%, 16% and 28% participation. Ask what happens to the fee if actual participation falls short." },
  { name: "Monitoring", heading: "Wait for counseling", total: "12 days", unit: "June · Target of 7 days",
    rows: [["April",6,"6 days"],["May",9,"9 days"],["June",12,"12 days"]],
    max: 14, note: "Escalate the delay", why: "HR should request a staffing plan. Your advisor can check the next report for a return to the agreed target." },
] as const;

export default function ProductPreview({ standalone = false }: { standalone?: boolean }) {
  const [index,setIndex] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const view = views[index];
  return <>
    <div className={s.product}>
      <div className={s.toolbar}><strong>Meridian Manufacturing</strong><span>Sample data</span></div>
      <div className={s.tabs}>
        {views.map((v,i)=><button type="button" key={v.name} aria-pressed={index===i}
          onKeyDown={e=>{if(e.key===" ")e.stopPropagation();}}
          onClick={()=>setIndex(i)}>{v.name}</button>)}
      </div>
      <div className={s.panel} aria-live="polite">
        <div><span>{view.heading}</span><strong>{view.total}</strong><small>{view.unit}</small></div>
        <div>{view.rows.map(([key,n,label])=><div key={key} className={s.metric}>
          <span>{key}</span><b>{label}</b><div><i style={{width:n/view.max*100+"%"}}/></div>
        </div>)}</div>
        <div><b>{view.note}</b><p>{view.why}</p></div>
      </div>
    </div>
    <div className={s.foot}>
      <p>Illustrative interface. Simulations, market comparisons and automated monitoring are in development.</p>
      {standalone ? <a href="/deck" className={s.link}>View the buyer deck</a> : <button type="button" onKeyDown={e=>{if(e.key===" ")e.stopPropagation();}} onClick={()=>modal.current?.showModal()}>Explore the full walkthrough →</button>}
    </div>
    {!standalone && <dialog className={s.demo} ref={modal} aria-label="Illustrative product walkthrough" data-deck-keys="local">
      <div className={s.toolbar}><span>Meridian · Product preview</span>
        <button type="button" onClick={()=>modal.current?.close()}>Close ×</button>
      </div>
      <DeckFlow/>
    </dialog>}
  </>;
}
