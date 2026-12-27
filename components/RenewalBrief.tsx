"use client";

import { useState } from "react";
import styles from "./RenewalBrief.module.css";

// Illustrative annual costs from Meridian’s eight decisions in DeckFlow.
const groups = [
  { label: "Keep or expand", amount: 620, lines: [
    ["Fitness stipend", "Expand access", 170],
    ["Telehealth", "Keep coverage", 150],
    ["Diabetes care", "Keep and review outcomes", 300],
  ], reason: "The fitness stipend ranks highest against Meridian’s priorities. HR recommends expanding it and keeping diabetes care and telehealth." },
  { label: "Renegotiate", amount: 980, lines: [
    ["Virtual therapy", "Tie fees to participation", 290],
    ["Care navigation", "Check for overlap", 190],
    ["Family building", "Review eligibility", 500],
  ], reason: "Two vendors take credit for the same avoided care. Check their evidence and count any shared savings once." },
  { label: "Cut or replace", amount: 240, lines: [
    ["Employee assistance", "Find a better fit", 142],
    ["Second opinions", "Remove duplicate", 98],
  ], reason: "The carrier already covers second opinions. Before replacing employee assistance, ask employees what keeps them from using it." },
] as const;

export default function RenewalBrief() {
  const [selected, setSelected] = useState(1);
  const group = groups[selected];
  return (
    <section data-deck-keys="local" className={styles.brief} aria-label="Illustrative benefits review">
      <div className={styles.kicker}>Meridian Manufacturing · Illustration</div>
      <div className={styles.total}>$1.84 million</div>
      <p>Annual program costs across eight benefits</p>
      <div className={styles.bar} aria-hidden="true">
        {groups.map((g, i) => <span key={g.label} style={{ flex: g.amount, opacity: i === selected ? 1 : .45 }} />)}
      </div>
      {groups.map((g, i) => (
        <button type="button" key={g.label} onClick={() => setSelected(i)} aria-pressed={i === selected}>
          <span>{g.label}</span><b>${g.amount}K</b><span aria-hidden="true">{selected === i ? "↓" : "→"}</span>
        </button>
      ))}
      <div className={styles.detail} aria-live="polite" aria-atomic="true">
        <h3>{group.label}</h3>
        {group.lines.map(([name, action, cost]) => (
          <div key={name}><span>{name}</span><span>{action}</span><span>${cost}K</span></div>
        ))}
        <p>{group.reason}</p>
      </div>
    </section>
  );
}
