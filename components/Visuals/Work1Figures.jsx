import { BsImage, BsDiagram3, BsMagic, BsGrid3X3Gap, BsActivity } from "react-icons/bs";

// Shared frame for responsive (non-fixed-ratio) studio figures.
export const Panel = ({ alt, children, className = "" }) => (
  <div
    role="img"
    aria-label={alt}
    className={`rounded-lg border border-white/10 bg-[#1c1c22] bg-[radial-gradient(rgba(255,255,255,0.07)_1.3px,transparent_1.3px)] [background-size:28px_28px] p-5 md:p-8 ${className}`}
  >
    {children}
  </div>
);

// ---------- work-1-a: how an edit moves through the system ----------
const NODES = [
  { icon: BsImage, title: "Client app", text: "The designer picks a product image and asks for a change." },
  { icon: BsDiagram3, title: "Image analysis", text: "A new service finds the product's parts, using a product-part taxonomy." },
  { icon: BsMagic, title: "Editing workflow", text: "Several model steps run in order, steered by prompts and tool schemas.", key: true },
  { icon: BsGrid3X3Gap, title: "Review", text: "Results come back to the client as variants to compare." },
];

export function Work1Flow({ alt }) {
  return (
    <Panel alt={alt}>
      <ol className="grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-0">
        {NODES.map(({ icon: Icon, title, text, key }, i) => (
          <li key={title} className="relative flex md:flex-col gap-4 md:gap-0">
            {/* connector */}
            {i < NODES.length - 1 && (
              <span aria-hidden="true" className="hidden md:block absolute top-[27px] left-[56px] right-0 h-px bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.3)_0_6px,transparent_6px_12px)]" />
            )}
            {i < NODES.length - 1 && (
              <span aria-hidden="true" className="md:hidden absolute left-[27px] top-[56px] bottom-[-12px] w-px bg-white/20" />
            )}
            <span
              className={`relative z-10 shrink-0 grid place-items-center w-14 h-14 rounded-xl border ${
                key ? "bg-accent text-primary border-accent" : "bg-[#232329] text-white/80 border-white/15"
              }`}
            >
              <Icon className="text-xl" />
            </span>
            <span className="md:pt-5 md:pr-6 flex flex-col gap-1">
              <span className="text-[11px] uppercase tracking-[0.08em] text-white/60">Step {i + 1}</span>
              <span className={`font-semibold leading-snug ${key ? "text-accent" : "text-white"}`}>{title}</span>
              <span className="text-sm text-white/70 leading-relaxed">{text}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-6 md:mt-8 flex items-center gap-3 rounded-lg border border-dashed border-white/20 px-4 py-3 text-sm text-white/70">
        <BsActivity aria-hidden="true" className="text-accent shrink-0" />
        <span>Tracing and product analytics run alongside every step, so the team can see what the system and its users are doing.</span>
      </div>
    </Panel>
  );
}

// ---------- work-1-c: what the model comparison looked at ----------
const GROUPS = [
  { name: "Output", items: ["Editing", "Masking", "Transparency", "Multi-object scenes", "Text", "Vector output"] },
  { name: "Practical", items: ["Cost", "Latency"] },
];

const Withheld = () => (
  <span aria-hidden="true" className="block h-3 rounded-full bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.16)_0_4px,transparent_4px_8px)]" />
);

export function Work1Criteria({ alt }) {
  return (
    <Panel alt={alt} className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6 lg:gap-8">
      <div className="rounded-lg bg-[#232329] border border-white/10 overflow-hidden">
        <div className="grid grid-cols-[1fr_72px_72px] md:grid-cols-[1fr_96px_96px] text-[11px] uppercase tracking-[0.08em] text-white/60 px-4 py-3 border-b border-white/10">
          <span>Compared on</span>
          <span className="text-center">Model A</span>
          <span className="text-center">Model B</span>
        </div>
        {GROUPS.map((g) => (
          <div key={g.name}>
            <div className="px-4 pt-3 pb-1 text-[11px] uppercase tracking-[0.08em] text-accent">{g.name}</div>
            {g.items.map((item) => (
              <div key={item} className="grid grid-cols-[1fr_72px_72px] md:grid-cols-[1fr_96px_96px] items-center px-4 py-2 text-sm text-white/85">
                <span>{item}</span>
                <span className="px-3"><Withheld /></span>
                <span className="px-3"><Withheld /></span>
              </div>
            ))}
          </div>
        ))}
        <p className="px-4 py-3 mt-2 border-t border-white/10 text-xs text-white/60">
          Scores withheld: not yet validated with human designers.
        </p>
      </div>
      <div className="flex flex-col justify-center gap-5">
        <div className="flex flex-col gap-2">
          <span className="text-[11px] uppercase tracking-[0.08em] text-white/60">Finding</span>
          <p className="text-lg leading-snug">No single model won on every criterion.</p>
        </div>
        <div className="flex flex-col gap-3 rounded-lg border border-accent/50 bg-accent/[0.06] p-4">
          <span className="text-[11px] uppercase tracking-[0.08em] text-accent">Recommendation, adopted</span>
          <div className="flex flex-col gap-2 text-sm">
            {["Job 1", "Job 2", "Job 3"].map((job, i) => (
              <div key={job} className="flex items-center gap-2 text-white/80">
                <span className="rounded bg-white/10 px-2 py-0.5">{job}</span>
                <span aria-hidden="true" className="flex-1 h-px bg-white/25" />
                <span className={`rounded px-2 py-0.5 ${i === 1 ? "bg-[#b9a8ff] text-primary" : "bg-accent text-primary"}`}>
                  {i === 1 ? "Model B" : "Model A"}
                </span>
              </div>
            ))}
          </div>
          <p className="text-sm text-white/70">A model for each kind of job, not one model for everything.</p>
        </div>
      </div>
    </Panel>
  );
}
