"use client";

import { useState } from "react";
import { Check, Pencil, Sparkles, FileText, CheckCircle2, Circle, ChevronLeft, ChevronRight } from "lucide-react";

import { E } from "./kit";

// work-4-d: reviewing AI-drafted compliance answers. The reviewer has picked which policies the AI may draw from;
// the AI has drafted one answer per control; the reviewer goes through the controls one at a time and confirms or
// edits each draft. Submitting unlocks only when every control is done. Every policy, control and answer is invented.
const POLICIES = [
  { name: "Access Control Policy", on: true },
  { name: "Incident Response Plan", on: true },
  { name: "Vendor Management Policy", on: true },
  { name: "Data Protection Standard", on: true },
  { name: "Business Continuity Plan", on: true },
  { name: "Acceptable Use Policy", on: false },
];

const CONTROLS = [
  {
    id: "c1",
    name: "Access reviews",
    q: "How often are user access rights reviewed?",
    draft: "User access to production systems is reviewed every quarter by each system owner. Access that is no longer needed is removed within five business days.",
    src: "Access Control Policy",
  },
  {
    id: "c2",
    name: "Multi-factor sign-in",
    q: "Is multi-factor authentication required for remote and administrative access?",
    draft: "Yes. Multi-factor authentication is required for all remote access and for every administrative account.",
    src: "Access Control Policy",
  },
  {
    id: "c3",
    name: "Incident response",
    q: "Is there a documented process for responding to security incidents?",
    draft: "Yes. Incidents are triaged within one hour of being reported, and the response team holds a review within ten days of closing each one.",
    src: "Incident Response Plan",
  },
  {
    id: "c4",
    name: "Vendor assessments",
    q: "Are vendors that handle customer data assessed?",
    draft: "Vendors that handle customer data complete a security questionnaire before onboarding and again every year.",
    src: "Vendor Management Policy",
  },
  {
    id: "c5",
    name: "Encryption at rest",
    q: "Is customer data encrypted at rest?",
    draft: "Yes. Customer data is encrypted at rest in every production database and backup.",
    src: "Data Protection Standard",
  },
  {
    id: "c6",
    name: "Backup testing",
    q: "Are backups taken and restores tested?",
    draft: "Backups run daily. A full restore is tested twice a year and the results are recorded.",
    src: "Business Continuity Plan",
  },
];

// Opens mid-review so the still state shows confirmed, edited and waiting controls.
const START = { c1: "confirmed", c2: "edited" };
const START_TEXT = { c2: "Yes. Multi-factor authentication is required for all remote access, every administrative account and the VPN." };

const STATUS = {
  confirmed: { label: "Confirmed", ink: E.ok, Icon: CheckCircle2 },
  edited: { label: "Edited", ink: E.ok, Icon: CheckCircle2 },
  todo: { label: "To review", ink: E.faint, Icon: Circle },
};

export default function ComplianceReview({ alt }) {
  const [state, setState] = useState(START); // id → "confirmed" | "edited"
  const [text, setText] = useState(Object.fromEntries(CONTROLS.map((c) => [c.id, START_TEXT[c.id] ?? c.draft])));
  const [cur, setCur] = useState(2);
  const [editing, setEditing] = useState(false);

  const c = CONTROLS[cur];
  const done = CONTROLS.filter((x) => state[x.id]).length;
  const all = done === CONTROLS.length;

  // After a decision, move to the next control that still needs review.
  const decide = (s) => {
    const next = { ...state, [c.id]: s };
    setState(next);
    setEditing(false);
    const after = CONTROLS.findIndex((x, i) => i > cur && !next[x.id]);
    const any = CONTROLS.findIndex((x) => !next[x.id]);
    if (after !== -1) setCur(after);
    else if (any !== -1) setCur(any);
  };
  const go = (i) => {
    setCur(i);
    setEditing(false);
  };
  const reset = () => {
    setState(START);
    setText(Object.fromEntries(CONTROLS.map((x) => [x.id, START_TEXT[x.id] ?? x.draft])));
    setCur(2);
    setEditing(false);
  };

  const s = state[c.id];

  return (
    <div role="group" aria-label={alt} className="rounded-lg border border-white/10 overflow-hidden" style={{ background: E.bg, color: E.text, fontFamily: E.sans }}>
      {/* steps */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 text-[12px]" style={{ background: E.panel, borderBottom: `1px solid ${E.border}` }}>
        {["Choose policies", "Draft answers", "Review each control"].map((t, i) => (
          <span key={t} className="inline-flex items-center gap-2" style={{ color: i === 2 ? E.text : E.muted, fontWeight: i === 2 ? 600 : 400 }}>
            <span className="grid place-items-center w-5 h-5 rounded-full text-[11px]" style={{ background: i < 2 ? E.okSoft : E.brand, color: i < 2 ? E.ok : "#fff" }}>
              {i < 2 ? <Check className="w-3 h-3" strokeWidth={3} /> : 3}
            </span>
            {t}
          </span>
        ))}
        <span className="ml-auto rounded-full px-2.5 py-0.5 text-[11px] font-semibold" style={{ color: E.warn, background: E.warnSoft }}>Sample data</span>
      </div>

      {/* sources the reviewer chose */}
      <div className="flex flex-wrap items-center gap-1.5 px-4 py-2.5 text-[11px]" style={{ borderBottom: `1px solid ${E.border}` }}>
        <span className="mr-1" style={{ color: E.muted }}>Drawing from 5 of 6 policies</span>
        {POLICIES.map((p) => (
          <span
            key={p.name}
            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5"
            style={p.on ? { background: E.brandSoft, color: E.brand, fontWeight: 600 } : { border: `1px dashed ${E.border}`, color: E.faint, textDecoration: "line-through" }}
          >
            {p.on && <Check className="w-3 h-3" strokeWidth={3} />}
            {p.name}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
        {/* control queue */}
        <div className="p-3 md:border-r flex flex-col gap-1" style={{ borderColor: E.border }}>
          <div className="flex items-center justify-between px-1 pb-1 text-[12px]">
            <span className="font-semibold">Controls</span>
            <span style={{ color: E.muted }} aria-live="polite">{done} of {CONTROLS.length} done</span>
          </div>
          <div className="h-1 rounded-full mb-1.5 mx-1 overflow-hidden" style={{ background: E.border }}>
            <div className="h-full rounded-full transition-all duration-300" style={{ width: `${(done / CONTROLS.length) * 100}%`, background: E.ok }} />
          </div>
          {CONTROLS.map((x, i) => {
            const st = STATUS[state[x.id] ?? "todo"];
            const on = i === cur;
            return (
              <button
                key={x.id}
                type="button"
                onClick={() => go(i)}
                aria-current={on ? "step" : undefined}
                className="flex items-center gap-2 rounded-md px-2 min-h-[36px] text-left text-[12px]"
                style={{ background: on ? E.panel : "transparent", border: `1px solid ${on ? E.brand : "transparent"}`, color: E.text }}
              >
                <st.Icon className="w-4 h-4 shrink-0" style={{ color: st.ink }} strokeWidth={2.2} />
                <span className="flex-1 min-w-0 truncate" style={{ fontWeight: on ? 600 : 400 }}>{x.name}</span>
                <span className="text-[10px] shrink-0" style={{ color: st.ink }}>{st.label}</span>
              </button>
            );
          })}
        </div>

        {/* current control */}
        <div className="p-4 flex flex-col gap-3 min-w-0">
          <div className="flex items-center justify-between gap-2 text-[11px]" style={{ color: E.muted }}>
            <span>Control {cur + 1} of {CONTROLS.length} · {c.name}</span>
            <span className="flex gap-1">
              <button type="button" aria-label="Previous control" disabled={cur === 0} onClick={() => go(cur - 1)} className="grid place-items-center w-7 h-7 rounded disabled:opacity-30" style={{ border: `1px solid ${E.border}`, background: E.panel }}>
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button type="button" aria-label="Next control" disabled={cur === CONTROLS.length - 1} onClick={() => go(cur + 1)} className="grid place-items-center w-7 h-7 rounded disabled:opacity-30" style={{ border: `1px solid ${E.border}`, background: E.panel }}>
                <ChevronRight className="w-4 h-4" />
              </button>
            </span>
          </div>

          <p className="text-[14px] font-semibold leading-snug">{c.q}</p>

          <div className="rounded-md p-3 flex flex-col gap-2" style={{ background: E.panel, border: `1px solid ${editing ? E.brand : s ? "#bfe6d2" : E.border}` }}>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: s ? E.ok : E.brand }}>
              {s ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
              {s === "edited" ? "Answer, edited by reviewer" : s ? "Answer, confirmed" : "AI draft"}
            </span>
            {editing ? (
              <textarea
                autoFocus
                aria-label={`Answer for ${c.name}`}
                value={text[c.id]}
                onChange={(e) => setText((t) => ({ ...t, [c.id]: e.target.value }))}
                rows={4}
                className="text-[13px] leading-relaxed rounded px-2 py-1.5 outline-none resize-none"
                style={{ border: `1px solid ${E.brand}`, color: E.text, background: "#fff" }}
              />
            ) : (
              <p className="text-[13px] leading-relaxed">{text[c.id]}</p>
            )}
            <span className="inline-flex items-center gap-1.5 text-[11px]" style={{ color: E.muted }}>
              <FileText className="w-3.5 h-3.5" /> Drafted from {c.src}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {editing ? (
              <>
                <button type="button" onClick={() => decide("edited")} className="inline-flex items-center gap-1.5 rounded-md px-3 min-h-[32px] text-[12px] font-semibold text-white" style={{ background: E.brand }}>
                  <Check className="w-3.5 h-3.5" strokeWidth={3} /> Save edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setText((t) => ({ ...t, [c.id]: START_TEXT[c.id] ?? c.draft }));
                    setEditing(false);
                  }}
                  className="rounded-md px-3 min-h-[32px] text-[12px]"
                  style={{ border: `1px solid ${E.border}`, color: E.muted, background: "#fff" }}
                >
                  Cancel
                </button>
              </>
            ) : s ? (
              <button type="button" onClick={() => setEditing(true)} className="inline-flex items-center gap-1.5 rounded-md px-3 min-h-[32px] text-[12px] font-semibold" style={{ background: "#eef0f4", color: E.muted }}>
                <Pencil className="w-3.5 h-3.5" /> Change answer
              </button>
            ) : (
              <>
                <button type="button" onClick={() => decide("confirmed")} aria-label={`Confirm answer for ${c.name}`} className="inline-flex items-center gap-1.5 rounded-md px-3 min-h-[32px] text-[12px] font-semibold" style={{ background: E.okSoft, color: E.ok }}>
                  <Check className="w-3.5 h-3.5" strokeWidth={3} /> Confirm
                </button>
                <button type="button" onClick={() => setEditing(true)} aria-label={`Edit answer for ${c.name}`} className="inline-flex items-center gap-1.5 rounded-md px-3 min-h-[32px] text-[12px] font-semibold" style={{ background: "#eef0f4", color: E.muted }}>
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
              </>
            )}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-end gap-2 pt-3" style={{ borderTop: `1px solid ${E.border}` }}>
            <span className="mr-auto text-[11px]" style={{ color: E.muted }}>
              {all ? "Every control is reviewed." : `${CONTROLS.length - done} left to review`}
            </span>
            <button type="button" onClick={reset} className="rounded-md px-3 min-h-[32px] text-[12px]" style={{ border: `1px solid ${E.border}`, color: E.muted, background: "#fff" }}>
              Reset
            </button>
            <button type="button" disabled={!all} className="rounded-md px-3 min-h-[32px] text-[12px] font-semibold text-white disabled:opacity-40" style={{ background: E.brand }}>
              Submit assessment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
