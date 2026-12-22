import { CheckCircle2, XCircle, MinusCircle, AlertTriangle, CircleDot, CalendarClock, Mail, FileBarChart, ArrowUpRight, ArrowDownRight, Target } from "lucide-react";

import { E, Stage } from "./kit";
import { AppFrame, Avatar } from "./Enterprise";

// Static SmarterD-chapter screens in the fictional light-theme app (see Enterprise.jsx). Every company, vendor,
// person, question, risk, KPI and date is invented. Server-rendered, no client JS.

const Card = ({ children, style, className = "" }) => (
  <div className={className} style={{ background: E.panel, border: `1px solid ${E.border}`, borderRadius: "0.55em", ...style }}>
    {children}
  </div>
);

const CardHead = ({ title, right }) => (
  <div className="flex items-center justify-between shrink-0" style={{ padding: "0.6em 0.8em", borderBottom: `1px solid ${E.border}` }}>
    <span style={{ fontSize: "0.66em", fontWeight: 600 }}>{title}</span>
    {typeof right === "string" ? <span style={{ fontSize: "0.56em", color: E.muted }}>{right}</span> : right}
  </div>
);

const Pill = ({ ink, bg, Icon, children }) => (
  <span className="inline-flex items-center whitespace-nowrap justify-self-start" style={{ gap: "0.3em", fontSize: "0.54em", fontWeight: 600, color: ink, background: bg, borderRadius: "1em", padding: "0.2em 0.6em" }}>
    {Icon && <Icon style={{ width: "1.1em", height: "1.1em" }} strokeWidth={2.4} />}
    {children}
  </span>
);

// ---------- work-4-c: risk assessment, questionnaire → register ----------
const ANSWERS = {
  yes: { label: "Yes", Icon: CheckCircle2, ink: E.ok },
  no: { label: "No", Icon: XCircle, ink: E.bad },
  partial: { label: "Partly", Icon: MinusCircle, ink: E.warn },
};
const QUESTIONS = [
  ["Is customer data encrypted at rest?", "yes"],
  ["Is MFA enforced for every admin account?", "no"],
  ["Is customer data stored only in approved regions?", "partial"],
  ["Is the incident response plan tested every year?", "no"],
  ["Are subprocessors reviewed every year?", "partial"],
  ["Are backups restored and tested?", "yes"],
];

// Score = likelihood × impact. Bands: 15+ critical, 8–14 high, under 8 medium/low.
const RISKS = [
  { t: "MFA not enforced for vendor admins", l: 4, i: 4, who: "RK" },
  { t: "Customer data outside approved regions", l: 3, i: 4, who: "AL" },
  { t: "Incident response plan not tested", l: 3, i: 3, who: "DS" },
  { t: "Subprocessor list out of date", l: 2, i: 2, who: "MP" },
];
const band = (s) =>
  s >= 15
    ? { label: "Critical", ink: E.bad, bg: E.badSoft, cell: "#f6c9c1", Icon: AlertTriangle }
    : s >= 8
    ? { label: "High", ink: E.warn, bg: E.warnSoft, cell: "#f8dfb5", Icon: AlertTriangle }
    : { label: "Low", ink: E.muted, bg: "#eef0f4", cell: "#e6e9ef", Icon: CircleDot };

const HeatGrid = () => (
  <div className="flex" style={{ gap: "0.4em" }}>
    <span className="flex items-center" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", fontSize: "0.5em", color: E.muted }}>Impact</span>
    <div className="flex flex-col" style={{ gap: "0.3em" }}>
      <div className="grid" style={{ gridTemplateColumns: "repeat(5, 1.9em)", gap: "0.2em" }}>
        {[5, 4, 3, 2, 1].map((imp) =>
          [1, 2, 3, 4, 5].map((lik) => {
            const n = RISKS.filter((r) => r.l === lik && r.i === imp).length;
            const b = band(lik * imp);
            return (
              <span key={`${imp}-${lik}`} className="grid place-items-center" style={{ height: "1.25em", borderRadius: "0.25em", background: b.cell, opacity: n ? 1 : 0.55 }}>
                {n > 0 && (
                  <span className="grid place-items-center rounded-full" style={{ width: "1.15em", height: "1.15em", background: b.ink, color: "#fff", fontSize: "0.56em", fontWeight: 700 }}>{n}</span>
                )}
              </span>
            );
          })
        )}
      </div>
      <span className="text-center" style={{ fontSize: "0.5em", color: E.muted }}>Likelihood</span>
    </div>
  </div>
);

function RiskAssessment() {
  return (
    <AppFrame active={5} crumbs={["Risk assessments", "Northbeam Logistics"]}>
      <div className="flex items-end justify-between">
        <span className="flex flex-col">
          <span style={{ fontSize: "1.1em", fontWeight: 700 }}>Vendor risk assessment</span>
          <span style={{ fontSize: "0.6em", color: E.muted }}>Northbeam Logistics · logistics provider · handles customer data</span>
        </span>
        <Pill ink={E.brand} bg={E.brandSoft} Icon={CircleDot}>In review</Pill>
      </div>
      <div className="flex-1 min-h-0 grid" style={{ gridTemplateColumns: "1fr 1.25fr", gap: "0.7em" }}>
        <Card className="flex flex-col min-h-0 overflow-hidden">
          <CardHead title="Questionnaire" right="22 of 24 answered" />
          <div style={{ padding: "0.5em 0.8em 0.2em" }}>
            <div className="overflow-hidden" style={{ height: "0.3em", borderRadius: "1em", background: E.border }}>
              <div style={{ width: "92%", height: "100%", background: E.ok, borderRadius: "1em" }} />
            </div>
          </div>
          {QUESTIONS.map(([q, a], i) => {
            const A = ANSWERS[a];
            return (
              <div key={q} className="flex items-center" style={{ gap: "0.6em", padding: "0.45em 0.8em", borderTop: i ? `1px solid ${E.border}` : "none" }}>
                <span className="flex-1 min-w-0" style={{ fontSize: "0.6em", lineHeight: 1.35 }}>{q}</span>
                <span className="inline-flex items-center shrink-0" style={{ gap: "0.25em", fontSize: "0.56em", fontWeight: 600, color: A.ink }}>
                  <A.Icon style={{ width: "1.15em", height: "1.15em" }} strokeWidth={2.4} /> {A.label}
                </span>
              </div>
            );
          })}
        </Card>
        <Card className="flex flex-col min-h-0 overflow-hidden">
          <CardHead title="Risk register" right="Score = likelihood × impact" />
          <div className="flex items-center" style={{ gap: "1em", padding: "0.5em 0.8em", borderBottom: `1px solid ${E.border}` }}>
            <HeatGrid />
            <div className="flex flex-col" style={{ gap: "0.35em", fontSize: "0.56em", color: E.muted }}>
              <span><b style={{ color: E.text }}>4 risks</b> from this assessment</span>
              <span><b style={{ color: E.bad }}>1 critical</b>, 2 high, 1 low</span>
            </div>
          </div>
          <div className="grid" style={{ gridTemplateColumns: "1fr 1em 1em 3.4em 1em", gap: "0.8em", padding: "0.4em 0.8em 0.3em" }}>
            {["Risk", "L", "I", "Score", ""].map((h, i) => (
              <span key={i} className={i === 1 || i === 2 ? "text-center" : ""} style={{ fontSize: "0.5em", color: E.faint, textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</span>
            ))}
          </div>
          {RISKS.map((r) => {
            const s = r.l * r.i;
            const b = band(s);
            return (
              <div key={r.t} className="grid items-center" style={{ gridTemplateColumns: "1fr 1em 1em 3.4em 1em", gap: "0.8em", padding: "0.34em 0.8em", borderTop: `1px solid ${E.border}` }}>
                <span className="truncate" style={{ fontSize: "0.6em", fontWeight: 500 }}>{r.t}</span>
                <span className="text-center" style={{ fontSize: "0.6em", color: E.muted }}>{r.l}</span>
                <span className="text-center" style={{ fontSize: "0.6em", color: E.muted }}>{r.i}</span>
                <Pill ink={b.ink} bg={b.bg} Icon={b.Icon}>{s} {b.label}</Pill>
                <Avatar i={r.who} tone={r.l + r.i} />
              </div>
            );
          })}
        </Card>
      </div>
    </AppFrame>
  );
}

export function Work4Risk({ alt }) {
  return (
    <Stage ratio="16/10" alt={alt} units={46} className="border border-white/10">
      <RiskAssessment />
    </Stage>
  );
}

// ---------- work-4-f: program KPIs and a scheduled report ----------
const KPIS = [
  { label: "Vendors assessed", value: "18", of: "of 24", target: "24 by 30 June", ok: true, up: true },
  { label: "Tasks finished on time", value: "92%", target: "90% or more", ok: true, up: true },
  { label: "Open high and critical risks", value: "5", target: "3 or fewer", ok: false, up: true },
  { label: "Days to close a finding", value: "11", target: "14 or fewer", ok: true, up: false },
];

const ReportThumb = () => (
  <div className="flex flex-col shrink-0" style={{ width: "7.2em", padding: "0.6em", gap: "0.35em", background: "#fff", border: `1px solid ${E.border}`, borderRadius: "0.3em", boxShadow: "0 0.3em 0.8em rgba(27,34,48,0.08)" }}>
    <span style={{ height: "0.4em", width: "70%", background: E.text, borderRadius: "0.2em", opacity: 0.8 }} />
    <span style={{ height: "0.25em", width: "45%", background: E.faint, borderRadius: "0.2em" }} />
    <span className="grid grid-cols-2" style={{ gap: "0.25em", marginTop: "0.2em" }}>
      {[0, 1, 2, 3].map((i) => (
        <span key={i} style={{ height: "1.1em", background: i === 2 ? E.badSoft : E.brandSoft, borderRadius: "0.2em" }} />
      ))}
    </span>
    <span className="flex items-end" style={{ gap: "0.2em", height: "2em", marginTop: "0.2em" }}>
      {[40, 55, 50, 70, 65, 80].map((h, i) => (
        <span key={i} className="flex-1" style={{ height: `${h}%`, background: E.brand, opacity: i === 5 ? 1 : 0.35, borderRadius: "0.1em" }} />
      ))}
    </span>
    {[90, 75, 82].map((w) => (
      <span key={w} style={{ height: "0.22em", width: `${w}%`, background: E.border, borderRadius: "0.2em" }} />
    ))}
  </div>
);

function KpiReports() {
  return (
    <AppFrame active={1} crumbs={["Programs", "Vendor risk review FY25", "KPIs and reports"]}>
      <div className="flex items-end justify-between">
        <span className="flex flex-col">
          <span style={{ fontSize: "1.1em", fontWeight: 700 }}>Vendor risk review FY25</span>
          <span style={{ fontSize: "0.6em", color: E.muted }}>KPIs tracked against this program · goal: assess every vendor that handles customer data</span>
        </span>
      </div>
      <div className="grid grid-cols-4" style={{ gap: "0.6em" }}>
        {KPIS.map((k) => (
          <Card key={k.label} className="flex flex-col" style={{ padding: "0.7em 0.8em", gap: "0.25em" }}>
            <span style={{ fontSize: "0.58em", color: E.muted }}>{k.label}</span>
            <span className="flex items-baseline" style={{ gap: "0.3em" }}>
              <span style={{ fontSize: "1.45em", fontWeight: 700, lineHeight: 1.15 }}>{k.value}</span>
              {k.of && <span style={{ fontSize: "0.6em", color: E.muted }}>{k.of}</span>}
              {k.up ? (
                <ArrowUpRight style={{ width: "0.8em", height: "0.8em", color: E.faint }} />
              ) : (
                <ArrowDownRight style={{ width: "0.8em", height: "0.8em", color: E.faint }} />
              )}
            </span>
            <span className="flex items-center justify-between" style={{ gap: "0.4em" }}>
              <span className="inline-flex items-center truncate" style={{ gap: "0.25em", fontSize: "0.52em", color: E.faint }}>
                <Target style={{ width: "1.1em", height: "1.1em" }} /> {k.target}
              </span>
              <Pill ink={k.ok ? E.ok : E.bad} bg={k.ok ? E.okSoft : E.badSoft}>{k.ok ? "On track" : "Off track"}</Pill>
            </span>
          </Card>
        ))}
      </div>
      <div className="flex-1 min-h-0 grid" style={{ gridTemplateColumns: "1.5fr 1fr", gap: "0.6em" }}>
        <Card className="flex flex-col min-h-0 overflow-hidden">
          <CardHead title="Scheduled report" right={<Pill ink={E.ok} bg={E.okSoft} Icon={CheckCircle2}>Active</Pill>} />
          <div className="flex-1 min-h-0 flex" style={{ gap: "1em", padding: "0.8em" }}>
            <div className="flex-1 min-w-0 flex flex-col" style={{ gap: "0.6em" }}>
              <span style={{ fontSize: "0.72em", fontWeight: 600 }}>Weekly status, vendor risk review</span>
              {[
                [CalendarClock, "Every Monday at 8:00"],
                [FileBarChart, "KPIs, milestones and overdue tasks"],
                [Mail, "Program owner, security lead and 2 more"],
              ].map(([Icon, t]) => (
                <span key={t} className="flex items-center" style={{ gap: "0.5em", fontSize: "0.6em", color: E.muted }}>
                  <Icon style={{ width: "1.2em", height: "1.2em", color: E.brand }} /> {t}
                </span>
              ))}
              <span className="flex items-center" style={{ gap: "0.2em", marginTop: "auto" }}>
                {["AL", "RK", "DS", "MP"].map((a, i) => (
                  <Avatar key={a} i={a} tone={i} />
                ))}
                <span style={{ fontSize: "0.54em", color: E.faint, marginLeft: "0.6em" }}>Next send Mon 7 April</span>
              </span>
            </div>
            <ReportThumb />
          </div>
        </Card>
        <Card className="flex flex-col min-h-0 overflow-hidden">
          <CardHead title="Sent" right="Last 3" />
          {["Mon 31 March", "Mon 24 March", "Mon 17 March"].map((d, i) => (
            <div key={d} className="flex items-center justify-between" style={{ padding: "0.55em 0.8em", borderTop: i ? `1px solid ${E.border}` : "none" }}>
              <span className="flex flex-col">
                <span style={{ fontSize: "0.6em", fontWeight: 500 }}>{d}, 8:00</span>
                <span style={{ fontSize: "0.52em", color: E.muted }}>4 recipients</span>
              </span>
              <CheckCircle2 style={{ width: "0.9em", height: "0.9em", color: E.ok }} />
            </div>
          ))}
        </Card>
      </div>
    </AppFrame>
  );
}

export function Work4Kpi({ alt }) {
  return (
    <Stage ratio="16/10" alt={alt} units={46} className="border border-white/10">
      <KpiReports />
    </Stage>
  );
}
