"use client";

import { useState } from "react";

export default function MeetingNotes({ title, fields }: { title: string; fields: string[] }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");
  const labels = ["Contact / organization", "Meeting date", ...fields];
  async function copyNotes() {
    const content = [title, ...labels.map((label) => label + ":\n" + (values[label] || "Not captured"))].join("\n\n");
    try {
      await navigator.clipboard.writeText(content);
      setStatus("Copied. Paste into the approved internal record.");
    } catch {
      setStatus("Clipboard unavailable. Select and copy your notes manually.");
    }
  }
  return (
    <div className="border border-border p-5">
      <h3 className="font-serif text-xl">Meeting worksheet</h3>
      <p className="text-xs text-gray-warm mt-2 leading-relaxed">Temporary notes only. Copy before leaving or switching playbooks; this screen does not save notes. Do not enter member-level health data or confidential documents.</p>
      <div className="space-y-4 mt-5">
        {labels.map((label, i) => (
          <div key={label}>
            <label htmlFor={"meeting-note-" + i} className="block text-xs text-navy mb-1.5">{label}</label>
            <textarea id={"meeting-note-" + i} rows={i < 2 ? 1 : 3}
              value={values[label] || ""}
              onChange={(e) => { setValues((previous) => ({ ...previous, [label]: e.target.value })); setStatus(""); }}
              className="w-full border border-border bg-white/50 px-3 py-2 text-sm focus:outline-none focus:border-navy resize-y" />
          </div>
        ))}
      </div>
      <button type="button" onClick={copyNotes} className="mt-4 w-full border border-navy bg-navy text-base px-3 py-2 text-sm">Copy meeting notes</button>
      <p role="status" className="mt-2 text-xs text-gray-warm">{status}</p>
    </div>
  );
}
