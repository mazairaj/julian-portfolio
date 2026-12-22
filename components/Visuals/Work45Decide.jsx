import { FileText, ShieldCheck, Inbox, Sparkles, UserCheck, CheckCircle2, ArrowRight } from "lucide-react";

import { Panel } from "./Work1Figures";
import { E } from "./kit";

// ---------- work-4-g: the AI suggests, a person decides ----------
// Same pattern in three workflows: the software drafts, a person checks it, then the result is saved.
const ROWS = [
  { Icon: FileText, flow: "Vendor contract", draft: "Extracts the contract terms into a stepped form", decide: "Accepts or edits each value", result: "Vendor record saved" },
  { Icon: ShieldCheck, flow: "Compliance control", draft: "Drafts an answer from the chosen policies", decide: "Confirms or edits each answer", result: "Assessment submitted" },
  { Icon: Inbox, flow: "Service ticket", draft: "Suggests a category or a fix", decide: "Confirms or changes the suggestion", result: "Ticket updated" },
];

const COLS = [
  { key: "draft", Icon: Sparkles, title: "Software drafts" },
  { key: "decide", Icon: UserCheck, title: "A person decides", mint: true },
  { key: "result", Icon: CheckCircle2, title: "Saved" },
];

export function Work4Decide({ alt }) {
  return (
    <Panel alt={alt} className="flex flex-col gap-3">
      {/* column heads, desktop */}
      <div aria-hidden="true" className="hidden md:grid md:grid-cols-[10rem_1fr_1fr_1fr] gap-3 px-1 text-[11px] uppercase tracking-[0.08em]">
        <span className="text-white/60">Workflow</span>
        {COLS.map((c) => (
          <span key={c.key} className={`flex items-center gap-2 ${c.mint ? "text-accent" : "text-white/60"}`}>
            <c.Icon className="w-4 h-4" /> {c.title}
          </span>
        ))}
      </div>
      {ROWS.map((r) => (
        <div key={r.flow} className="grid grid-cols-1 md:grid-cols-[10rem_1fr_1fr_1fr] gap-2 md:gap-3 items-stretch">
          <span className="flex items-center gap-2.5 text-sm font-semibold text-white md:px-1">
            <r.Icon aria-hidden="true" className="w-5 h-5 text-white/60 shrink-0" /> {r.flow}
          </span>
          {COLS.map((c, i) => (
            <span
              key={c.key}
              className={`relative flex items-center gap-2 rounded-lg border px-3 py-2.5 text-[13px] leading-snug ${
                c.mint ? "border-accent/60 bg-accent/[0.08] text-white" : "border-white/10 bg-[#232329] text-white/75"
              }`}
            >
              <span className="md:hidden text-[10px] uppercase tracking-[0.08em] text-white/50 w-16 shrink-0">{c.title}</span>
              {r[c.key]}
              {i < COLS.length - 1 && (
                <ArrowRight aria-hidden="true" className="hidden md:block absolute -right-[13px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/40" />
              )}
            </span>
          ))}
        </div>
      ))}
      <p className="pt-2 text-[12px] text-white/60">In each flow the interface is built around checking, editing and confirming what the software drafted.</p>
    </Panel>
  );
}

// ---------- work-5-b: one component library across the modules ----------
// Before: each module styled its own buttons, status labels and table rows. After: one shared set.
const MODULES = ["Risk", "Compliance", "Programs"];

// Deliberately inconsistent "before" styles, one per module.
const BEFORE = [
  { btn: { background: "#2f6fd6", color: "#fff", borderRadius: 2, padding: "5px 14px", fontWeight: 700, textTransform: "uppercase", fontSize: 10, letterSpacing: "0.06em" }, chip: { background: "#ffd9d2", color: "#a3240f", borderRadius: 2, padding: "2px 6px", fontSize: 10 }, chipText: "HIGH", row: { padding: "4px 6px", fontSize: 11, borderBottom: "1px dashed #c7ccd6" } },
  { btn: { background: "#fff", color: "#1d7a4f", border: "2px solid #1d7a4f", borderRadius: 18, padding: "4px 16px", fontSize: 12 }, chip: { background: "transparent", color: "#c4321f", border: "1px solid #c4321f", borderRadius: 10, padding: "1px 8px", fontSize: 11 }, chipText: "High risk", row: { padding: "9px 10px", fontSize: 13, borderBottom: "1px solid #e2e5eb", background: "#fafbfc" } },
  { btn: { background: "#6b7a90", color: "#fff", borderRadius: 6, padding: "7px 10px", fontSize: 13 }, chip: { background: "#fbe7c6", color: "#8a5200", borderRadius: 4, padding: "3px 7px", fontSize: 12, fontWeight: 700 }, chipText: "! High", row: { padding: "6px 8px", fontSize: 12, borderBottom: "2px solid #d5dae3" } },
];

const AFTER = {
  btn: { background: E.brand, color: "#fff", borderRadius: 6, padding: "5px 12px", fontSize: 12, fontWeight: 600 },
  chip: { background: E.warnSoft, color: E.warn, borderRadius: 999, padding: "2px 8px", fontSize: 11, fontWeight: 600 },
  chipText: "High",
  row: { padding: "7px 10px", fontSize: 12, borderBottom: `1px solid ${E.border}` },
};

const ACTIONS = ["Start assessment", "Add evidence", "New program"];
const ROWTEXT = ["Vendor data stored offshore", "Access reviews overdue", "Kick-off and scoping"];

const ModuleCard = ({ name, s, i }) => (
  <div className="rounded-md overflow-hidden" style={{ background: "#fff", border: `1px solid ${E.border}`, fontFamily: E.sans, color: E.text }}>
    <div className="px-2.5 py-1.5 text-[10px] uppercase tracking-[0.06em]" style={{ color: E.muted, background: E.bg, borderBottom: `1px solid ${E.border}` }}>{name}</div>
    <div className="p-2.5 flex flex-col gap-2">
      <span className="self-start" style={s.btn}>{ACTIONS[i]}</span>
      <div className="flex items-center justify-between gap-2" style={s.row}>
        <span className="truncate">{ROWTEXT[i]}</span>
        <span className="shrink-0" style={s.chip}>{s.chipText}</span>
      </div>
    </div>
  </div>
);

export function Work5Library({ alt }) {
  return (
    <Panel alt={alt} className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
      {[
        { title: "Before", sub: "each module styled its own", styles: BEFORE, mint: false },
        { title: "After", sub: "one shared component library", styles: [AFTER, AFTER, AFTER], mint: true },
      ].map((side) => (
        <div key={side.title} className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-3">
            <span className={`text-sm font-semibold ${side.mint ? "text-accent" : "text-white/80"}`}>{side.title}</span>
            <span className="text-[11px] text-white/60">{side.sub}</span>
          </div>
          <div className={`flex flex-col gap-2 rounded-lg p-2.5 ${side.mint ? "border border-accent/40 bg-accent/[0.05]" : "border border-dashed border-white/20"}`}>
            {MODULES.map((m, i) => (
              <ModuleCard key={m} name={m} s={side.styles[i]} i={i} />
            ))}
          </div>
          <p className="text-[12px] text-white/60">
            {side.mint
              ? "Same button, status label and table row in every module."
              : "The same three parts, built three different ways."}
          </p>
        </div>
      ))}
    </Panel>
  );
}
