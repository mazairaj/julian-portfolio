"use client";

import { useState } from "react";
import { Check, Pencil, Sparkles, CheckCircle2, Circle, Inbox, Tag, Wrench } from "lucide-react";

import { E } from "./kit";

// work-4-e: suggested ticket fixes. The AI suggests a category and a fix for each incoming ticket; a person
// confirms the suggestion or changes it, then the next ticket opens. Every ticket, person and fix is invented.
const CATEGORIES = [
  "Network access › VPN",
  "Access request › Application access",
  "Endpoint › Security updates",
  "Email › Suspicious message",
  "Hardware › Replacement",
];

const TICKETS = [
  {
    id: "INC-2207",
    title: "VPN won't connect after a password reset",
    from: "Dana S. · Finance",
    when: "9:12",
    body: "I reset my password this morning and now the VPN keeps saying my credentials are wrong.",
    cat: 0,
    fix: "Clear the saved VPN password on the laptop, then sign in again with the new password.",
  },
  {
    id: "INC-2211",
    title: "New starter can't open the HR system",
    from: "Marco P. · People team",
    when: "9:40",
    body: "Our new hire started today and gets an access denied page when opening the HR system.",
    cat: 1,
    fix: "Add the user to the HR system's employee group, then ask them to sign out and back in.",
  },
  {
    id: "INC-2214",
    title: "Laptop flagged for a missing security update",
    from: "Device monitoring",
    when: "10:05",
    body: "Endpoint LT-0482 has been missing a critical security update for 9 days.",
    cat: 2,
    fix: "Push the pending update from device management and schedule a restart tonight.",
  },
];

export default function TicketSuggest({ alt }) {
  const [cur, setCur] = useState(0);
  const [state, setState] = useState({}); // id → "confirmed" | "changed"
  const [edit, setEdit] = useState(null); // { cat, fix } while changing
  const [final, setFinal] = useState({}); // id → { cat, fix } after a change

  const t = TICKETS[cur];
  const s = state[t.id];
  const shown = final[t.id] ?? { cat: t.cat, fix: t.fix };
  const done = TICKETS.filter((x) => state[x.id]).length;

  const decide = (kind, value) => {
    const next = { ...state, [t.id]: kind };
    setState(next);
    if (value) setFinal((f) => ({ ...f, [t.id]: value }));
    setEdit(null);
    const n = TICKETS.findIndex((x) => !next[x.id]);
    if (n !== -1) setCur(n);
  };
  const reset = () => {
    setCur(0);
    setState({});
    setEdit(null);
    setFinal({});
  };

  return (
    <div role="group" aria-label={alt} className="rounded-lg border border-white/10 overflow-hidden" style={{ background: E.bg, color: E.text, fontFamily: E.sans }}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 text-[12px]" style={{ background: E.panel, borderBottom: `1px solid ${E.border}` }}>
        <span className="inline-flex items-center gap-2 font-semibold">
          <Inbox className="w-4 h-4" style={{ color: E.brand }} /> Service desk · new tickets
        </span>
        <span style={{ color: E.muted }} aria-live="polite">{done} of {TICKETS.length} reviewed</span>
        <span className="ml-auto rounded-full px-2.5 py-0.5 text-[11px] font-semibold" style={{ color: E.warn, background: E.warnSoft }}>Sample data</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]">
        {/* queue */}
        <div className="p-3 md:border-r flex flex-col gap-1.5" style={{ borderColor: E.border }}>
          {TICKETS.map((x, i) => {
            const st = state[x.id];
            const on = i === cur;
            return (
              <button
                key={x.id}
                type="button"
                onClick={() => {
                  setCur(i);
                  setEdit(null);
                }}
                aria-current={on ? "step" : undefined}
                className="flex items-start gap-2 rounded-md px-2.5 py-2 text-left"
                style={{ background: on ? E.panel : "transparent", border: `1px solid ${on ? E.brand : "transparent"}` }}
              >
                {st ? (
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: E.ok }} />
                ) : (
                  <Circle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: E.faint }} />
                )}
                <span className="flex flex-col min-w-0 gap-0.5">
                  <span className="text-[10px]" style={{ color: E.faint }}>{x.id} · {x.when}</span>
                  <span className="text-[12px] leading-snug" style={{ fontWeight: on ? 600 : 400 }}>{x.title}</span>
                  <span className="text-[10px]" style={{ color: st ? E.ok : E.muted }}>
                    {st === "changed" ? "Changed and confirmed" : st ? "Suggestion confirmed" : "Suggestion ready"}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* ticket */}
        <div className="p-4 flex flex-col gap-3 min-w-0">
          <div className="flex flex-col gap-1">
            <span className="text-[11px]" style={{ color: E.muted }}>{t.id} · {t.from} · received {t.when}</span>
            <p className="text-[14px] font-semibold leading-snug">{t.title}</p>
            <p className="text-[13px] leading-relaxed rounded-md px-3 py-2" style={{ background: E.panel, border: `1px solid ${E.border}`, color: E.muted }}>{t.body}</p>
          </div>

          <div className="rounded-md p-3 flex flex-col gap-2.5" style={{ background: s ? E.panel : "#f7f9ff", border: `1px solid ${edit ? E.brand : s ? "#bfe6d2" : "#cdd8f7"}` }}>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: s ? E.ok : E.brand }}>
              {s ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
              {s === "changed" ? "Changed by you" : s ? "Confirmed by you" : "Suggested by AI"}
            </span>

            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-1.5 text-[11px]" style={{ color: E.muted }}>
                <Tag className="w-3.5 h-3.5" /> Category
              </span>
              {edit ? (
                <select
                  aria-label="Category"
                  value={edit.cat}
                  onChange={(e) => setEdit((v) => ({ ...v, cat: Number(e.target.value) }))}
                  className="text-[13px] rounded px-1.5 py-1 outline-none"
                  style={{ border: `1px solid ${E.brand}`, background: "#fff", color: E.text }}
                >
                  {CATEGORIES.map((c, i) => (
                    <option key={c} value={i}>{c}</option>
                  ))}
                </select>
              ) : (
                <span className="text-[13px] font-medium">{CATEGORIES[shown.cat]}</span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-1.5 text-[11px]" style={{ color: E.muted }}>
                <Wrench className="w-3.5 h-3.5" /> Suggested fix
              </span>
              {edit ? (
                <textarea
                  aria-label="Fix"
                  rows={3}
                  value={edit.fix}
                  onChange={(e) => setEdit((v) => ({ ...v, fix: e.target.value }))}
                  className="text-[13px] leading-relaxed rounded px-2 py-1.5 outline-none resize-none"
                  style={{ border: `1px solid ${E.brand}`, background: "#fff", color: E.text }}
                />
              ) : (
                <span className="text-[13px] leading-relaxed">{shown.fix}</span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {edit ? (
              <>
                <button type="button" onClick={() => decide("changed", edit)} className="inline-flex items-center gap-1.5 rounded-md px-3 min-h-[32px] text-[12px] font-semibold text-white" style={{ background: E.brand }}>
                  <Check className="w-3.5 h-3.5" strokeWidth={3} /> Save and confirm
                </button>
                <button type="button" onClick={() => setEdit(null)} className="rounded-md px-3 min-h-[32px] text-[12px]" style={{ border: `1px solid ${E.border}`, color: E.muted, background: "#fff" }}>
                  Cancel
                </button>
              </>
            ) : s ? (
              <span className="text-[12px] min-h-[32px] inline-flex items-center" style={{ color: E.muted }}>
                {done === TICKETS.length ? "Every new ticket has been reviewed." : "Pick another ticket from the list."}
              </span>
            ) : (
              <>
                <button type="button" onClick={() => decide("confirmed")} aria-label={`Confirm suggestion for ${t.id}`} className="inline-flex items-center gap-1.5 rounded-md px-3 min-h-[32px] text-[12px] font-semibold" style={{ background: E.okSoft, color: E.ok }}>
                  <Check className="w-3.5 h-3.5" strokeWidth={3} /> Confirm
                </button>
                <button type="button" onClick={() => setEdit({ ...shown })} aria-label={`Change suggestion for ${t.id}`} className="inline-flex items-center gap-1.5 rounded-md px-3 min-h-[32px] text-[12px] font-semibold" style={{ background: "#eef0f4", color: E.muted }}>
                  <Pencil className="w-3.5 h-3.5" /> Change
                </button>
              </>
            )}
            <button type="button" onClick={reset} className="ml-auto rounded-md px-3 min-h-[32px] text-[12px]" style={{ border: `1px solid ${E.border}`, color: E.muted, background: "#fff" }}>
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
