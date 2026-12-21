import {
  FileStack,
  ListTree,
  UserCheck,
  BellRing,
  LayoutDashboard,
  Mail,
  PencilLine,
  RefreshCcw,
  Sheet,
  Gauge,
  ShieldCheck,
  ClipboardCheck,
  Bug,
  ScanSearch,
  Workflow,
  Network,
  Users,
  Layers,
} from "lucide-react";

import { Panel } from "./Work1Figures";

// ---------- work-4-a: the same program, by hand vs. by the platform ----------
const MANUAL = [
  { Icon: PencilLine, t: "Write the plan by hand" },
  { Icon: Mail, t: "Assign work one by one" },
  { Icon: RefreshCcw, t: "Chase status" },
  { Icon: Sheet, t: "Update the tracker" },
];
const AUTO = [
  { Icon: FileStack, t: "Pick a template" },
  { Icon: ListTree, t: "Milestones, tasks and subtasks generated" },
  { Icon: UserCheck, t: "Owners and due dates assigned" },
  { Icon: BellRing, t: "Reminders sent" },
  { Icon: LayoutDashboard, t: "Dashboard: to do, in progress, overdue, complete" },
];

const Lane = ({ title, sub, steps, auto }) => (
  <div className="flex flex-col gap-3">
    <div className="flex items-baseline justify-between gap-3">
      <span className={`text-sm font-semibold ${auto ? "text-accent" : "text-white/80"}`}>{title}</span>
      <span className="text-[11px] text-white/60">{sub}</span>
    </div>
    <ol className={`grid grid-cols-1 sm:grid-cols-2 ${auto ? "lg:grid-cols-5" : "lg:grid-cols-4"} gap-2`}>
      {steps.map(({ Icon, t }, i) => (
        <li
          key={t}
          className={`relative flex lg:flex-col items-center lg:items-start gap-3 rounded-lg border px-3 py-3 ${
            auto ? "border-accent/40 bg-accent/[0.06]" : "border-dashed border-white/20 bg-white/[0.02]"
          }`}
        >
          <Icon aria-hidden="true" className={`w-5 h-5 shrink-0 ${auto ? "text-accent" : "text-white/50"}`} />
          <span className={`text-[13px] leading-snug ${auto ? "text-white" : "text-white/70"}`}>{t}</span>
          <span aria-hidden="true" className="hidden lg:block absolute top-3 right-3 text-[10px] text-white/40">{i + 1}</span>
        </li>
      ))}
    </ol>
  </div>
);

export function Work4Flow({ alt }) {
  return (
    <Panel alt={alt} className="flex flex-col gap-7">
      <Lane title="By hand" sub="for every new program" steps={MANUAL} />
      <div aria-hidden="true" className="flex items-center gap-3 text-[11px] uppercase tracking-[0.08em] text-white/60">
        <span className="h-px flex-1 bg-white/15" />
        became
        <span className="h-px flex-1 bg-white/15" />
      </div>
      <Lane title="In the programs module" sub="the platform does the repetitive part" steps={AUTO} auto />
    </Panel>
  );
}

// ---------- work-5-a: seven modules, four areas, one shared foundation ----------
const AREAS = [
  { name: "Risk", mods: [Gauge, ScanSearch] },
  { name: "Compliance", mods: [ShieldCheck, ClipboardCheck] },
  { name: "Vulnerability management", mods: [Bug, Network] },
  { name: "Operational automation", mods: [Workflow] },
];

export function Work5Map({ alt }) {
  let n = 0;
  return (
    <Panel alt={alt} className="flex flex-col gap-4">
      <div className="flex items-center gap-3 rounded-lg border border-white/15 px-4 py-3 text-sm text-white/80">
        <Users aria-hidden="true" className="w-5 h-5 text-white/60 shrink-0" />
        Requirements from about ten customers, turned into features
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {AREAS.map((a) => (
          <div key={a.name} className="flex flex-col gap-2 rounded-lg border border-white/10 bg-[#232329] p-3">
            <span className="text-[11px] uppercase tracking-[0.08em] text-white/60 min-h-[2.6em]">{a.name}</span>
            {a.mods.map((Icon) => {
              n += 1;
              return (
                <span key={n} className="flex items-center gap-2 rounded-md border border-accent/40 bg-accent/[0.06] px-3 py-2">
                  <Icon aria-hidden="true" className="w-4 h-4 text-accent" />
                  <span className="text-[13px] text-white whitespace-nowrap">Module {n}</span>
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-accent/50 px-4 py-3">
        <Layers aria-hidden="true" className="w-5 h-5 text-accent shrink-0" />
        <span className="text-sm font-semibold text-white mr-2">Shared design system</span>
        {["Reusable components", "Shared patterns", "Dashboards", "AI-assisted workflows"].map((c) => (
          <span key={c} className="rounded-full bg-white/[0.07] px-3 py-1 text-[12px] text-white/80">{c}</span>
        ))}
      </div>
      <p className="text-[12px] text-white/60">Frontend architecture led across all seven modules. Module names withheld.</p>
    </Panel>
  );
}
