"use client";

import { useState } from "react";
import { Check, Pencil, Sparkles, FileText, CheckCircle2 } from "lucide-react";

import { E } from "./kit";

// work-4-b: the AI suggests, a person decides. A fictional contract on the left, suggested values on the right;
// each value links to the passage it came from and has to be accepted or edited before saving.
const FIELDS = [
  { id: "vendor", label: "Vendor legal name", value: "Northbeam Logistics LLC" },
  { id: "start", label: "Contract start", value: "1 March 2025" },
  { id: "term", label: "Initial term", value: "24 months" },
  { id: "renew", label: "Renewal", value: "Auto-renews for 12 months" },
  { id: "notice", label: "Termination notice", value: "90 days, in writing" },
  { id: "data", label: "Customer data shared", value: "Yes: names and shipping addresses" },
];

// The contract text, with the spans each field was drawn from.
const DOC = [
  ["This Master Services Agreement is made between Calder Health, Inc. (“Customer”) and ", null],
  ["Northbeam Logistics LLC", "vendor"],
  [" (“Vendor”), effective ", null],
  ["1 March 2025", "start"],
  [".\n\n2. Term. The Agreement runs for an initial term of ", null],
  ["twenty-four (24) months", "term"],
  [" and ", null],
  ["renews automatically for successive twelve (12) month periods", "renew"],
  [" unless either party ends it.\n\n7. Termination. Either party may terminate on ", null],
  ["ninety (90) days’ written notice", "notice"],
  [".\n\n9. Data. To perform the services, Customer will provide Vendor with ", null],
  ["customer names and shipping addresses", "data"],
  [", which Vendor will protect as set out in Schedule B.", null],
];

export default function DocToForm({ alt }) {
  const [focus, setFocus] = useState(null);
  const [state, setState] = useState({}); // id → "accepted" | "editing" | "edited"
  const [values, setValues] = useState(Object.fromEntries(FIELDS.map((f) => [f.id, f.value])));
  const done = FIELDS.filter((f) => state[f.id] === "accepted" || state[f.id] === "edited").length;
  const all = done === FIELDS.length;

  const set = (id, s) => setState((p) => ({ ...p, [id]: s }));

  return (
    <div role="group" aria-label={alt} className="rounded-lg border border-white/10 overflow-hidden" style={{ background: E.bg, color: E.text, fontFamily: E.sans }}>
      {/* steps */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 text-[12px]" style={{ background: E.panel, borderBottom: `1px solid ${E.border}` }}>
        {["Choose a document", "Choose what to extract", "Review the values"].map((s, i) => (
          <span key={s} className="inline-flex items-center gap-2" style={{ color: i === 2 ? E.text : E.muted, fontWeight: i === 2 ? 600 : 400 }}>
            <span
              className="grid place-items-center w-5 h-5 rounded-full text-[11px]"
              style={{ background: i < 2 ? E.okSoft : E.brand, color: i < 2 ? E.ok : "#fff" }}
            >
              {i < 2 ? <Check className="w-3 h-3" strokeWidth={3} /> : 3}
            </span>
            {s}
          </span>
        ))}
        <span className="ml-auto rounded-full px-2.5 py-0.5 text-[11px] font-semibold" style={{ color: E.warn, background: E.warnSoft }}>Sample data</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* document */}
        <div className="p-4 lg:border-r" style={{ borderColor: E.border }}>
          <div className="flex items-center gap-2 mb-3 text-[12px]" style={{ color: E.muted }}>
            <FileText className="w-4 h-4" /> Northbeam_MSA_2025.pdf · page 1 of 6
          </div>
          <div className="rounded-md p-4 text-[12.5px] leading-[1.7] whitespace-pre-line shadow-sm" style={{ background: E.panel, border: `1px solid ${E.border}` }}>
            <p className="font-semibold mb-2 text-[13px]">Master Services Agreement</p>
            {DOC.map(([text, id], i) =>
              id ? (
                <mark
                  key={i}
                  className="rounded px-0.5 transition-colors"
                  style={{
                    background: focus === id ? "#ffe08a" : state[id] ? E.okSoft : E.brandSoft,
                    color: E.text,
                    outline: focus === id ? `2px solid ${E.warn}` : "none",
                  }}
                >
                  {text}
                </mark>
              ) : (
                <span key={i}>{text}</span>
              )
            )}
          </div>
        </div>

        {/* suggested values */}
        <div className="p-4 flex flex-col gap-2.5">
          <div className="flex items-center justify-between text-[12px]">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Sparkles className="w-4 h-4" style={{ color: E.brand }} /> Vendor record · suggested values
            </span>
            <span style={{ color: E.muted }} aria-live="polite">{done} of {FIELDS.length} confirmed</span>
          </div>
          {FIELDS.map((f) => {
            const s = state[f.id];
            const ok = s === "accepted" || s === "edited";
            return (
              <div
                key={f.id}
                onMouseEnter={() => setFocus(f.id)}
                onMouseLeave={() => setFocus(null)}
                onFocus={() => setFocus(f.id)}
                onBlur={() => setFocus(null)}
                className="rounded-md px-3 py-2 flex items-center gap-3"
                style={{ background: E.panel, border: `1px solid ${focus === f.id ? E.brand : ok ? "#bfe6d2" : E.border}` }}
              >
                <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                  <span className="text-[11px]" style={{ color: E.muted }}>{f.label}</span>
                  {s === "editing" ? (
                    <input
                      autoFocus
                      aria-label={f.label}
                      value={values[f.id]}
                      onChange={(e) => setValues((v) => ({ ...v, [f.id]: e.target.value }))}
                      onKeyDown={(e) => e.key === "Enter" && set(f.id, "edited")}
                      className="text-[13px] rounded px-1.5 py-0.5 outline-none"
                      style={{ border: `1px solid ${E.brand}`, color: E.text, background: "#fff" }}
                    />
                  ) : (
                    <span className="text-[13px] font-medium break-words">{values[f.id]}</span>
                  )}
                </div>
                {ok ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold" style={{ color: E.ok }}>
                    <CheckCircle2 className="w-4 h-4" /> {s === "edited" ? "Edited" : "Accepted"}
                  </span>
                ) : s === "editing" ? (
                  <button type="button" onClick={() => set(f.id, "edited")} className="rounded px-2.5 min-h-[28px] text-[11px] font-semibold text-white" style={{ background: E.brand }}>
                    Done
                  </button>
                ) : (
                  <span className="flex gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => set(f.id, "accepted")}
                      aria-label={`Accept ${f.label}`}
                      className="inline-flex items-center gap-1 rounded px-2 min-h-[28px] text-[11px] font-semibold"
                      style={{ background: E.okSoft, color: E.ok }}
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={3} /> Accept
                    </button>
                    <button
                      type="button"
                      onClick={() => set(f.id, "editing")}
                      aria-label={`Edit ${f.label}`}
                      className="inline-flex items-center gap-1 rounded px-2 min-h-[28px] text-[11px] font-semibold"
                      style={{ background: "#eef0f4", color: E.muted }}
                    >
                      <Pencil className="w-3.5 h-3.5" /> Edit
                    </button>
                  </span>
                )}
              </div>
            );
          })}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => setState(Object.fromEntries(FIELDS.map((f) => [f.id, state[f.id] === "edited" ? "edited" : "accepted"])))}
              className="text-[12px] underline underline-offset-2 min-h-[28px]"
              style={{ color: E.brand }}
            >
              Accept all remaining
            </button>
            <span className="flex gap-2">
              <button type="button" onClick={() => setState({})} className="rounded-md px-3 min-h-[32px] text-[12px]" style={{ border: `1px solid ${E.border}`, color: E.muted, background: "#fff" }}>
                Reset
              </button>
              <button
                type="button"
                disabled={!all}
                className="rounded-md px-3 min-h-[32px] text-[12px] font-semibold text-white disabled:opacity-40"
                style={{ background: E.brand }}
              >
                Save to vendor record
              </button>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
