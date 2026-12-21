// Career arc: a proportional timeline that replaces the old desk illustration on /resume.
// Built in code from approved dates only (resume page data). No invented milestones.
const START = 2012;
const END = 2027; // right edge of the axis (current role runs to "now")
const span = END - START;
const pct = (year) => `${((year - START) / span) * 100}%`;

const CareerArc = ({ stages }) => {
  const ticks = [2012, 2016, 2020, 2024];
  return (
    <figure className="w-full">
      {/* desktop: proportional bars on one axis */}
      <div aria-hidden="true" className="hidden md:block relative h-[148px]">
        <div className="absolute left-0 right-0 top-[52px] h-px bg-white/15" />
        {ticks.map((y) => (
          <span key={y} className="absolute top-[64px] -translate-x-1/2 text-[11px] text-white/55" style={{ left: pct(y) }}>
            {y}
          </span>
        ))}
        <span className="absolute top-[64px] right-0 text-[11px] text-accent">now</span>
        {stages.map((s) => (
          <div
            key={s.label}
            className="absolute top-0"
            style={{ left: pct(s.from), width: `calc(${pct(s.to ?? END)} - ${pct(s.from)})` }}
          >
            <span className={`block text-[11px] uppercase tracking-[0.08em] mb-2 truncate ${s.current ? "text-accent" : "text-white/60"}`}>
              {s.org}
            </span>
            <div className={`h-[14px] rounded-full mt-[9px] ${s.current ? "bg-accent" : s.kind === "study" ? "border border-dashed border-white/40" : "bg-white/25"}`} />
            <span className="block mt-9 pr-3 text-[13px] leading-snug text-white/80">{s.label}</span>
          </div>
        ))}
      </div>

      {/* phones: vertical list with a rail */}
      <ol aria-hidden="true" className="md:hidden relative flex flex-col gap-5 pl-6 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-white/15">
        {[...stages].reverse().map((s) => (
          <li key={s.label} className="relative">
            <span className={`absolute -left-6 top-[6px] w-[11px] h-[11px] rounded-full ${s.current ? "bg-accent" : s.kind === "study" ? "border border-dashed border-white/50 bg-primary" : "bg-white/40"}`} />
            <span className={`block text-[11px] uppercase tracking-[0.08em] ${s.current ? "text-accent" : "text-white/60"}`}>
              {s.org} · {s.from} — {s.to ?? "now"}
            </span>
            <span className="block text-sm text-white/80">{s.label}</span>
          </li>
        ))}
      </ol>

      <figcaption className="sr-only">
        Career timeline:{" "}
        {stages.map((s) => `${s.label} at ${s.org}, ${s.from} to ${s.to ?? "now"}`).join("; ")}.
      </figcaption>
    </figure>
  );
};

export default CareerArc;
