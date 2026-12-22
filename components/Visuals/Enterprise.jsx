import {
  LayoutDashboard,
  FolderKanban,
  ListChecks,
  FileText,
  ShieldCheck,
  AlertTriangle,
  Building2,
  Settings,
  CheckCircle2,
  Clock,
  CircleDot,
  Circle,
  Bell,
  Search,
} from "lucide-react";

import { E, Stage } from "./kit";

// Fictional light-theme enterprise app used by the SmarterD images. Sized in em so the same screen works as a
// thumbnail (cover) or a figure: the Stage sets 1em from the container width. Every name and number is invented.

const NAV = [LayoutDashboard, FolderKanban, ListChecks, FileText, ShieldCheck, AlertTriangle, Building2];

export const Avatar = ({ i, tone = 0 }) => {
  const tones = ["#dbe4ff", "#fde2cf", "#d6f0e3", "#efe0fb", "#fff1c2"];
  const ink = ["#2b4bb3", "#9a4a17", "#14674a", "#6b3aa0", "#7a5a00"];
  return (
    <span
      className="inline-grid place-items-center rounded-full font-semibold shrink-0"
      style={{ width: "1.7em", height: "1.7em", fontSize: "0.62em", background: tones[tone % 5], color: ink[tone % 5] }}
    >
      {i}
    </span>
  );
};

// App frame: slim icon rail, top bar with breadcrumb, content slot. No logos, no browser chrome.
export const AppFrame = ({ active = 1, crumbs = [], children, style }) => (
  <div className="absolute inset-0 flex overflow-hidden" style={{ background: E.bg, fontFamily: E.sans, color: E.text, borderRadius: "0.6em", ...style }}>
    <nav className="flex flex-col items-center shrink-0" style={{ width: "3em", background: "#1f2a44", paddingTop: "0.8em", gap: "0.55em" }}>
      <span style={{ width: "1.5em", height: "1.5em", borderRadius: "0.4em", background: E.brand, marginBottom: "0.5em" }} />
      {NAV.map((Icon, i) => (
        <span
          key={i}
          className="grid place-items-center"
          style={{ width: "2em", height: "2em", borderRadius: "0.45em", background: i === active ? "rgba(255,255,255,0.14)" : "transparent", color: i === active ? "#fff" : "#9aa6bf" }}
        >
          <Icon style={{ width: "1.05em", height: "1.05em" }} strokeWidth={2} />
        </span>
      ))}
      <span className="mt-auto" style={{ color: "#9aa6bf", marginBottom: "0.8em" }}>
        <Settings style={{ width: "1.05em", height: "1.05em" }} />
      </span>
    </nav>
    <div className="flex-1 flex flex-col min-w-0">
      <header className="flex items-center shrink-0" style={{ height: "2.8em", padding: "0 1.2em", gap: "0.8em", background: E.panel, borderBottom: `1px solid ${E.border}` }}>
        <span className="flex items-center truncate" style={{ fontSize: "0.72em", gap: "0.5em", color: E.muted }}>
          {crumbs.map((c, i) => (
            <span key={c} style={{ color: i === crumbs.length - 1 ? E.text : E.muted, fontWeight: i === crumbs.length - 1 ? 600 : 400 }}>
              {i > 0 && <span style={{ marginRight: "0.5em", color: E.faint }}>/</span>}
              {c}
            </span>
          ))}
        </span>
        <span className="ml-auto flex items-center" style={{ gap: "0.7em", color: E.faint }}>
          <span className="flex items-center" style={{ fontSize: "0.62em", gap: "0.4em", border: `1px solid ${E.border}`, borderRadius: "0.5em", padding: "0.35em 0.7em", width: "11em" }}>
            <Search style={{ width: "1.1em", height: "1.1em" }} /> Search
          </span>
          <Bell style={{ width: "0.95em", height: "0.95em" }} />
          <span style={{ fontSize: "0.58em", color: E.warn, background: E.warnSoft, borderRadius: "1em", padding: "0.2em 0.7em", fontWeight: 600 }}>Sample data</span>
          <Avatar i="JM" tone={0} />
        </span>
      </header>
      <main className="flex-1 min-h-0 flex flex-col" style={{ padding: "1em 1.2em", gap: "0.8em" }}>
        {children}
      </main>
    </div>
  </div>
);

// Status chips always pair colour with an icon and a label.
const STATUS = {
  todo: { label: "To do", Icon: Circle, ink: E.muted, bg: "#eef0f4" },
  progress: { label: "In progress", Icon: CircleDot, ink: E.brand, bg: E.brandSoft },
  overdue: { label: "Overdue", Icon: Clock, ink: E.bad, bg: E.badSoft },
  done: { label: "Complete", Icon: CheckCircle2, ink: E.ok, bg: E.okSoft },
};

export const StatusChip = ({ s, n }) => {
  const { label, Icon, ink, bg } = STATUS[s];
  return (
    <span className="inline-flex items-center whitespace-nowrap" style={{ gap: "0.35em", fontSize: "0.62em", fontWeight: 600, color: ink, background: bg, borderRadius: "1em", padding: "0.25em 0.7em" }}>
      <Icon style={{ width: "1.1em", height: "1.1em" }} strokeWidth={2.4} />
      {n != null && <span style={{ color: E.text }}>{n}</span>}
      {label}
    </span>
  );
};

const Card = ({ children, style, className = "" }) => (
  <div className={className} style={{ background: E.panel, border: `1px solid ${E.border}`, borderRadius: "0.55em", ...style }}>
    {children}
  </div>
);

// ---------- Program tracker (work-4 cover) ----------
const MILESTONES = [
  { name: "Kick-off and scoping", who: "AL", t: 2, start: 0, len: 2, s: "done", pct: 100 },
  { name: "Collect vendor documents", who: "RK", t: 1, start: 1, len: 3, s: "done", pct: 100 },
  { name: "Assess security controls", who: "MP", t: 3, start: 3, len: 4, s: "progress", pct: 55 },
  { name: "Remediation plan", who: "DS", t: 4, start: 5, len: 3, s: "overdue", pct: 20 },
  { name: "Review and sign-off", who: "AL", t: 2, start: 8, len: 2, s: "todo", pct: 0 },
];
const BAR = { done: E.ok, progress: E.brand, overdue: E.bad, todo: "#b8c0cc" };

export function ProgramTracker() {
  const weeks = 10;
  return (
    <AppFrame active={1} crumbs={["Programs", "Vendor risk review FY25"]}>
      <div className="flex items-end justify-between">
        <div className="flex flex-col" style={{ gap: "0.25em" }}>
          <span style={{ fontSize: "1.15em", fontWeight: 700 }}>Vendor risk review FY25</span>
          <span style={{ fontSize: "0.62em", color: E.muted }}>Created from template “Third-party assessment” · 5 milestones · 53 tasks</span>
        </div>
        <div className="flex" style={{ gap: "0.4em" }}>
          {["Overview", "Tasks", "Gantt", "Documents"].map((t) => (
            <span key={t} style={{ fontSize: "0.64em", padding: "0.4em 0.8em", borderRadius: "0.45em", fontWeight: 600, background: t === "Gantt" ? E.brandSoft : "transparent", color: t === "Gantt" ? E.brand : E.muted }}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap" style={{ gap: "0.5em" }}>
        <StatusChip s="todo" n={12} />
        <StatusChip s="progress" n={8} />
        <StatusChip s="overdue" n={2} />
        <StatusChip s="done" n={31} />
      </div>
      <Card className="flex-1 min-h-0 flex flex-col" style={{ padding: "0.2em 0" }}>
        <div className="flex" style={{ fontSize: "0.58em", color: E.faint, borderBottom: `1px solid ${E.border}`, padding: "0.6em 1.6em" }}>
          <span style={{ width: "38%" }}>Milestone</span>
          <span className="flex-1 flex justify-between">
            {Array.from({ length: weeks }, (_, i) => (
              <span key={i}>W{i + 1}</span>
            ))}
          </span>
        </div>
        <div className="relative flex-1 flex flex-col justify-around" style={{ padding: "0 1em" }}>
          <span className="absolute" style={{ left: `calc(1em + 38% * 0.97 + (100% - 38% - 2em) * 0.46)`, top: 0, bottom: 0, width: "2px", background: E.brand, opacity: 0.5 }} />
          {MILESTONES.map((m) => (
            <div key={m.name} className="flex items-center" style={{ gap: "0.5em" }}>
              <span className="flex items-center" style={{ width: "38%", gap: "0.5em", fontSize: "0.68em" }}>
                <Avatar i={m.who} tone={m.t} />
                <span className="truncate" style={{ fontWeight: 500 }}>{m.name}</span>
              </span>
              <span className="relative flex-1" style={{ height: "1.1em" }}>
                <span
                  className="absolute top-0 bottom-0"
                  style={{ left: `${(m.start / weeks) * 100}%`, width: `${(m.len / weeks) * 100}%`, background: BAR[m.s] + "33", borderRadius: "0.3em" }}
                >
                  <span className="absolute left-0 top-0 bottom-0" style={{ width: `${m.pct}%`, background: BAR[m.s], borderRadius: "0.3em" }} />
                </span>
              </span>
            </div>
          ))}
        </div>
      </Card>
      {/* automation toast */}
      <div
        className="absolute flex items-start"
        style={{ right: "1.4em", bottom: "1.3em", gap: "0.6em", background: "#1f2a44", color: "#fff", borderRadius: "0.6em", padding: "0.8em 1em", width: "17em", boxShadow: "0 0.6em 1.6em rgba(15,23,42,0.28)" }}
      >
        <CheckCircle2 style={{ width: "1.2em", height: "1.2em", color: "#4ade80", flexShrink: 0 }} />
        <span className="flex flex-col" style={{ gap: "0.2em" }}>
          <span style={{ fontSize: "0.68em", fontWeight: 600 }}>6 tasks created from template</span>
          <span style={{ fontSize: "0.6em", color: "#c3cadb" }}>Owners and due dates assigned · reminders scheduled</span>
        </span>
      </div>
    </AppFrame>
  );
}

// ---------- Risk dashboard (work-5-b, and inside the work-5 cover) ----------
const KPIS = [
  { label: "Open findings", value: "128", note: "+6 this week" },
  { label: "Critical", value: "7", note: "2 past due", tone: "bad" },
  { label: "Controls covered", value: "86%", note: "of 240 controls" },
  { label: "Vendors in review", value: "14", note: "3 awaiting documents" },
];
const TREND = [142, 139, 141, 136, 133, 135, 130, 127, 131, 126, 124, 128];
const FINDINGS = [
  ["F-1042", "TLS 1.0 enabled on load balancer", "Edge network", "critical", "RK"],
  ["F-1039", "MFA not enforced for admin group", "Identity", "critical", "AL"],
  ["F-1031", "Backup restore not tested this quarter", "Data platform", "high", "DS"],
  ["F-1027", "Unpatched library in billing service", "Billing", "high", "MP"],
  ["F-1019", "Vendor SOC 2 report expired", "Northbeam Logistics", "medium", "JM"],
];
const SEV = {
  critical: { label: "Critical", Icon: AlertTriangle, ink: E.bad, bg: E.badSoft },
  high: { label: "High", Icon: AlertTriangle, ink: E.warn, bg: E.warnSoft },
  medium: { label: "Medium", Icon: CircleDot, ink: E.muted, bg: "#eef0f4" },
};

const Trend = () => {
  const W = 300;
  const H = 90;
  const min = 120;
  const max = 145;
  const pts = TREND.map((v, i) => [(i / (TREND.length - 1)) * W, H - ((v - min) / (max - min)) * H]);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 -6 ${W} ${H + 12}`} className="block w-full" style={{ height: "100%" }} preserveAspectRatio="none" aria-hidden="true">
      {[0, 0.5, 1].map((t) => (
        <line key={t} x1="0" x2={W} y1={H * t} y2={H * t} stroke={E.border} strokeWidth="1" vectorEffect="non-scaling-stroke" />
      ))}
      <path d={`${d} L${W} ${H} L0 ${H} Z`} fill={E.brand} opacity="0.08" />
      <path d={d} fill="none" stroke={E.brand} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
};

export function RiskDashboard() {
  return (
    <AppFrame active={0} crumbs={["Calder Health", "Risk overview"]}>
      <div className="flex items-end justify-between">
        <span style={{ fontSize: "1.15em", fontWeight: 700 }}>Risk overview</span>
        <span style={{ fontSize: "0.6em", color: E.muted }}>Last 12 weeks · all business units</span>
      </div>
      <div className="grid grid-cols-4" style={{ gap: "0.6em" }}>
        {KPIS.map((k) => (
          <Card key={k.label} style={{ padding: "0.7em 0.8em" }}>
            <div style={{ fontSize: "0.6em", color: E.muted }}>{k.label}</div>
            <div className="flex items-center" style={{ gap: "0.3em", fontSize: "1.5em", fontWeight: 700, lineHeight: 1.2 }}>
              {k.tone === "bad" && <AlertTriangle style={{ width: "0.7em", height: "0.7em", color: E.bad }} strokeWidth={2.5} />}
              {k.value}
            </div>
            <div style={{ fontSize: "0.56em", color: k.tone === "bad" ? E.bad : E.faint }}>{k.note}</div>
          </Card>
        ))}
      </div>
      <div className="flex-1 min-h-0 grid" style={{ gridTemplateColumns: "1fr 1.9fr", gap: "0.6em" }}>
        <Card className="flex flex-col min-h-0" style={{ padding: "0.7em 0.8em", gap: "0.4em" }}>
          <span style={{ fontSize: "0.64em", fontWeight: 600 }}>Open findings</span>
          <span style={{ fontSize: "0.56em", color: E.muted }}>Down from 142 to 128</span>
          <div className="flex-1 min-h-0">
            <Trend />
          </div>
          <div className="flex justify-between" style={{ fontSize: "0.52em", color: E.faint }}>
            <span>12 wk ago</span>
            <span>This week</span>
          </div>
        </Card>
        <Card className="flex flex-col min-h-0 overflow-hidden">
          <div className="flex items-center justify-between" style={{ padding: "0.6em 0.8em", borderBottom: `1px solid ${E.border}` }}>
            <span style={{ fontSize: "0.64em", fontWeight: 600 }}>Top findings</span>
            <span style={{ fontSize: "0.56em", color: E.brand, fontWeight: 600 }}>View all</span>
          </div>
          {FINDINGS.map(([id, title, asset, sev, who], i) => {
            const S = SEV[sev];
            return (
              <div key={id} className="grid items-center" style={{ gridTemplateColumns: "3.6em 1fr 6.4em 1.6em", gap: "0.6em", padding: "0.42em 0.8em", borderTop: i ? `1px solid ${E.border}` : "none" }}>
                <span style={{ fontSize: "0.56em", color: E.faint }}>{id}</span>
                <span className="flex flex-col min-w-0">
                  <span className="truncate" style={{ fontSize: "0.62em", fontWeight: 500 }}>{title}</span>
                  <span className="truncate" style={{ fontSize: "0.52em", color: E.muted }}>{asset}</span>
                </span>
                <span className="inline-flex items-center justify-self-start" style={{ gap: "0.3em", fontSize: "0.54em", fontWeight: 600, color: S.ink, background: S.bg, borderRadius: "1em", padding: "0.2em 0.6em" }}>
                  <S.Icon style={{ width: "1.1em", height: "1.1em" }} strokeWidth={2.4} />
                  {S.label}
                </span>
                <Avatar i={who} tone={i + 1} />
              </div>
            );
          })}
        </Card>
      </div>
    </AppFrame>
  );
}

// ---------- Task board (inside the work-5 cover) ----------
const COLUMNS = [
  { s: "todo", cards: ["Rotate service credentials", "Review firewall rules", "Update asset owners"] },
  { s: "progress", cards: ["Patch billing service", "Vendor questionnaire"] },
  { s: "done", cards: ["Quarterly access review", "Phishing drill", "Policy acknowledgment"] },
];

export function TaskBoard() {
  return (
    <AppFrame active={2} crumbs={["Tasks", "Security operations"]}>
      <span style={{ fontSize: "1.15em", fontWeight: 700 }}>Security operations</span>
      <div className="flex-1 grid grid-cols-3" style={{ gap: "0.6em" }}>
        {COLUMNS.map((c) => (
          <div key={c.s} className="flex flex-col" style={{ gap: "0.5em", background: "#e9ecf2", borderRadius: "0.55em", padding: "0.6em" }}>
            <StatusChip s={c.s} n={c.cards.length} />
            {c.cards.map((t, i) => (
              <Card key={t} style={{ padding: "0.55em 0.6em" }}>
                <div style={{ fontSize: "0.62em", fontWeight: 500 }}>{t}</div>
                <div className="flex items-center justify-between" style={{ marginTop: "0.4em" }}>
                  <span style={{ fontSize: "0.52em", color: E.faint }}>Due in {3 + i * 4} days</span>
                  <Avatar i={["AL", "RK", "MP", "DS"][i % 4]} tone={i + 2} />
                </div>
              </Card>
            ))}
          </div>
        ))}
      </div>
    </AppFrame>
  );
}

// ---------- Covers ----------
export const DarkStage = ({ children }) => (
  <div className="absolute inset-0" style={{ background: "radial-gradient(120% 90% at 70% 10%, #2a2a33 0%, #1c1c22 60%)" }}>
    <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.06) 1.2px, transparent 1.2px)", backgroundSize: "2em 2em" }} />
    {children}
  </div>
);

export const Window = ({ style, children, units = 60 }) => (
  <div className="absolute overflow-hidden" style={{ borderRadius: "0.8em", boxShadow: "0 1.6em 3.2em rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.06)", ...style }}>
    <div className="absolute inset-0" style={{ containerType: "inline-size" }}>
      <div className="absolute inset-0" style={{ fontSize: `${100 / units}cqw` }}>{children}</div>
    </div>
  </div>
);

export function Work4Cover({ alt }) {
  return (
    <Stage ratio="16/10" alt={alt}>
      <DarkStage>
        <Window style={{ left: "6%", top: "8%", width: "88%", height: "84%" }} units={56}>
          <ProgramTracker />
        </Window>
      </DarkStage>
    </Stage>
  );
}

export function Work5Cover({ alt }) {
  return (
    <Stage ratio="16/10" alt={alt}>
      <DarkStage>
        <Window style={{ left: "3%", top: "6%", width: "50%", height: "52%", opacity: 0.9 }} units={46}>
          <TaskBoard />
        </Window>
        <Window style={{ left: "26%", top: "26%", width: "70%", height: "68%" }} units={52}>
          <RiskDashboard />
        </Window>
      </DarkStage>
    </Stage>
  );
}

export function Work5Dashboard({ alt }) {
  return (
    <Stage ratio="4/3" alt={alt} units={44} className="border border-white/10">
      <RiskDashboard />
    </Stage>
  );
}
