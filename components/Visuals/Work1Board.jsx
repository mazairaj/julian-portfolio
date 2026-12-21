"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BsCursorFill, BsFonts, BsImage, BsStars, BsArrowRight, BsPauseFill, BsPlayFill } from "react-icons/bs";

import { Crop } from "./Work1Kit";

// work-1-d: chaining steps on a board. Reference images already on the board are selected, each gets a role, one
// prompt turns them into a photo, and the photo feeds the next step. Cards record what they were made from.
// It steps itself every 2 s while on screen (a fill on Next shows the timer); keyboard focus inside holds the
// step, any manual step or the pause button stops autoplay, and reduced motion never autoplays.
// Step through with Back / Next (or the Generate buttons). Generated, fictional images; no product UI.
const W1 = "/assets/images/work-1";

const INPUTS = [
  { key: "model", name: "Model", role: "Subject", src: `${W1}/layer-person.png`, box: { x: 30.8, y: 12.8, w: 34.2, h: 80.5 } },
  { key: "dog", name: "Dog", role: "Subject", src: `${W1}/layer-dog.png`, box: { x: 15.2, y: 64, w: 31.2, h: 33.4 } },
  { key: "vehicle", name: "Vehicle", role: "Prop", src: `${W1}/plate.jpg`, box: { x: 64, y: 18, w: 36, h: 50 }, photo: true },
  { key: "duffel", name: "Duffel", role: "Product", src: `${W1}/product-duffel.jpg`, square: true },
  { key: "setting", name: "Setting", role: "Location", src: `${W1}/plate.jpg`, box: { x: 0, y: 0, w: 46, h: 30 }, photo: true },
];

const STEPS = [
  { title: "Select images on the board", text: "References stay ordinary board images. Nothing new to learn before the first click." },
  { title: "Give each image a role", text: "Subject, prop, product or location, so the model knows what each one is for." },
  { title: "Write one prompt", text: "The selection and the prompt travel together as one request." },
  { title: "Generate", text: "The result lands on the board as a card that remembers what it was made from." },
  { title: "Chain the next step", text: "Any result can be the input to the next edit. Only the bag changes here." },
];

const PROMPT = "Put the model and the dog by the vehicle in this setting, with the duffel at his feet. Late-afternoon light.";
const EDIT = "Make the bag deep green canvas.";

// Desktop board positions, in % of the board (x of width, y of height). Card widths are in cqw.
const POS = {
  inputs: [
    [5, 12],
    [20, 12],
    [5, 41],
    [20, 41],
    [5, 70],
  ],
  bar: [5, 3],
  prompt: [38, 24],
  result: [67, 5],
  edit: [60, 60],
  variant: [85, 46],
};

const show = (on) => `transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${on ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"}`;

const Thumb = ({ input, className }) =>
  input.square ? (
    <span className={`relative block shrink-0 overflow-hidden rounded-md border border-white/10 bg-[#d9d5cf] ${className}`}>
      <Image src={input.src} alt="" fill sizes="160px" className="object-cover" />
    </span>
  ) : (
    <Crop src={input.src} box={input.box} pad={input.photo ? 1.6 : 0.9} checker={!input.photo} className={className} />
  );

const Card = ({ children, selected, className = "", style }) => (
  <div
    className={`absolute rounded-[1cqw] border bg-[#232329] p-[0.6cqw] shadow-[0_10px_30px_rgba(0,0,0,0.35)] ${selected ? "border-accent" : "border-white/10"} ${className}`}
    style={style}
  >
    {children}
  </div>
);

const GenButton = ({ onClick, label, className = "" }) => (
  <button
    type="button"
    onClick={onClick}
    className={`inline-flex items-center gap-[0.6cqw] rounded-full bg-accent font-semibold text-primary hover:brightness-110 ${className}`}
  >
    <BsStars aria-hidden="true" /> {label}
  </button>
);

export default function Work1Board({ alt }) {
  const [step, setStep] = useState(0);
  const go = (n) => setStep(Math.max(0, Math.min(STEPS.length - 1, n)));
  const next = () => setStep((s) => (s === STEPS.length - 1 ? 0 : s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));

  // Autoplay: on unless the reader prefers reduced motion; held while off screen or while focus is inside.
  const root = useRef(null);
  const [auto, setAuto] = useState(false);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    setAuto(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);
  const running = auto && inView && !held;
  const manual = (fn) => () => {
    setAuto(false);
    fn();
  };
  const onBlur = (e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false);
  const at = (n) => step >= n;

  // Connector anchor points (in % of the board).
  const pr = POS.prompt;
  const lines = [
    ...POS.inputs.map(([x, y]) => ({ d: `M ${x + 13} ${y + 12} C ${x + 18} ${y + 12}, ${pr[0] - 6} ${pr[1] + 16}, ${pr[0]} ${pr[1] + 16}`, s: 2 })),
    { d: `M ${pr[0] + 25} ${pr[1] + 16} C ${pr[0] + 28} ${pr[1] + 16}, ${POS.result[0] - 3} ${POS.result[1] + 18}, ${POS.result[0]} ${POS.result[1] + 18}`, s: 3 },
    { d: `M ${POS.result[0] + 7.5} ${POS.result[1] + 40} C ${POS.result[0] + 7.5} ${POS.result[1] + 48}, ${POS.edit[0] + 11} ${POS.edit[1] - 8}, ${POS.edit[0] + 11} ${POS.edit[1]}`, s: 4 },
    { d: `M ${POS.edit[0] + 23} ${POS.edit[1] + 6} C ${POS.edit[0] + 25} ${POS.edit[1] + 6}, ${POS.variant[0] - 3} ${POS.variant[1] + 16}, ${POS.variant[0]} ${POS.variant[1] + 16}`, s: 4 },
  ];

  const stepBar = (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border border-white/10 bg-[#232329] px-4 py-3 text-sm shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
      <span className="shrink-0 text-xs text-accent tabular-nums">
        Step {step + 1} of {STEPS.length}
      </span>
      <span className="flex-1 min-w-0" aria-live={auto ? "off" : "polite"}>
        <span className="block font-semibold text-white">{STEPS[step].title}</span>
        <span className="block text-white/65 text-[13px] leading-snug">{STEPS[step].text}</span>
      </span>
      <span className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => setAuto((a) => !a)}
          aria-label={auto ? "Pause autoplay" : "Play automatically"}
          aria-pressed={auto}
          className="grid place-items-center w-8 h-8 rounded-full text-white/60 hover:text-accent"
        >
          {auto ? <BsPauseFill aria-hidden="true" /> : <BsPlayFill aria-hidden="true" />}
        </button>
        <button type="button" onClick={manual(back)} disabled={step === 0} className="rounded-full border border-white/15 px-3.5 py-1.5 text-white/80 hover:border-white/30 disabled:opacity-35">
          Back
        </button>
        <button
          type="button"
          onClick={manual(next)}
          className="relative isolate inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-accent px-3.5 py-1.5 font-semibold text-primary hover:brightness-110"
        >
          {auto && (
            <span
              key={step}
              aria-hidden="true"
              onAnimationEnd={next}
              className="absolute inset-0 -z-10 origin-left bg-[#00c777] animate-[w1b-timer_2s_linear_forwards]"
              style={{ animationPlayState: running ? "running" : "paused" }}
            />
          )}
          {step === STEPS.length - 1 ? "Start over" : "Next"} {step < STEPS.length - 1 && <BsArrowRight aria-hidden="true" />}
        </button>
      </span>
    </div>
  );

  return (
    <div
      ref={root}
      className="flex flex-col gap-3"
      role="group"
      aria-label={alt}
      onFocus={() => setHeld(true)}
      onBlur={onBlur}
    >
      {/* ---------- board (wide columns: its labels scale with the board, so it needs about 860px) ---------- */}
      <div className="relative hidden lg:block aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#18181d] bg-[radial-gradient(rgba(255,255,255,0.06)_1.2px,transparent_1.2px)] [background-size:20px_20px] [container-type:inline-size] text-white">
        {/* chrome */}
        <span aria-hidden="true" className="absolute right-[1.6cqw] top-[1.6cqw] rounded-full border border-white/10 bg-[#232329] px-[1.2cqw] py-[0.5cqw] text-[1.4cqw] text-white/70">
          Campaign concepts
        </span>
        <span aria-hidden="true" className="absolute left-[1cqw] top-1/2 -translate-y-1/2 flex flex-col gap-[0.4cqw] rounded-[1cqw] border border-white/10 bg-[#232329] p-[0.4cqw] text-[1.4cqw] text-white/55">
          {[BsCursorFill, BsFonts, BsImage, BsStars].map((Icon, i) => (
            <span key={i} className={`grid place-items-center w-[2.6cqw] h-[2.6cqw] rounded-[0.6cqw] ${i === 0 ? "bg-accent text-primary" : ""}`}>
              <Icon />
            </span>
          ))}
        </span>

        {/* connectors */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none">
          {lines.map((l, i) => (
            <path
              key={i}
              d={l.d}
              fill="none"
              stroke="#00ff99"
              strokeOpacity="0.55"
              strokeWidth="1.5"
              strokeDasharray="5 5"
              vectorEffect="non-scaling-stroke"
              className={`transition-opacity duration-500 motion-reduce:transition-none ${at(l.s) ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </svg>

        {/* selection bar */}
        <div className={`absolute flex items-center gap-[1cqw] rounded-full border border-white/10 bg-[#232329] py-[0.4cqw] pl-[1.4cqw] pr-[0.4cqw] text-[1.5cqw] ${show(true)}`} style={{ left: `${POS.bar[0]}%`, top: `${POS.bar[1]}%` }}>
          <span className="text-white/70">{at(0) ? "5 selected" : ""}</span>
          <GenButton onClick={manual(() => go(Math.max(step, 2)))} label="Generate from selection" className="px-[1.4cqw] py-[0.5cqw] text-[1.45cqw]" />
        </div>

        {/* inputs */}
        {INPUTS.map((input, i) => (
          <Card key={input.key} selected={at(0)} className="w-[13cqw]" style={{ left: `${POS.inputs[i][0]}%`, top: `${POS.inputs[i][1]}%` }}>
            <span className="relative block">
              <Thumb input={input} className="w-full aspect-square" />
              <span className={`absolute left-[0.5cqw] top-[0.5cqw] rounded-full bg-accent px-[0.7cqw] py-[0.1cqw] text-[1.4cqw] font-semibold text-primary ${show(at(1))}`}>
                {input.role}
              </span>
            </span>
            <span className="mt-[0.5cqw] block text-[1.6cqw] text-white/85 truncate">{input.name}</span>
          </Card>
        ))}

        {/* prompt */}
        <Card selected={at(2) && !at(3)} className={`w-[25cqw] ${show(at(2))}`} style={{ left: `${pr[0]}%`, top: `${pr[1]}%` }}>
          <div className="flex flex-col gap-[0.8cqw] p-[0.6cqw]">
            <span className="flex items-center justify-between text-[1.4cqw] text-white/55">
              Prompt <span className="rounded border border-white/15 px-[0.5cqw]">4:5</span>
            </span>
            <p className="text-[1.65cqw] leading-snug text-white">“{PROMPT}”</p>
            <GenButton onClick={manual(() => go(Math.max(step, 3)))} label="Generate" className="self-end px-[1.4cqw] py-[0.55cqw] text-[1.5cqw]" />
          </div>
        </Card>

        {/* result */}
        <Card selected={at(3) && !at(4)} className={`w-[15cqw] ${show(at(3))}`} style={{ left: `${POS.result[0]}%`, top: `${POS.result[1]}%` }}>
          <span className="relative block w-full aspect-[4/5] overflow-hidden rounded-[0.6cqw]">
            <Image src={`${W1}/photo.jpg`} alt="" fill sizes="240px" className="object-cover" />
          </span>
          <span className="mt-[0.5cqw] block text-[1.5cqw] text-white/85">Campaign photo</span>
          <span className="block text-[1.4cqw] text-white/50">From 5 images + prompt</span>
        </Card>

        {/* edit */}
        <Card selected={at(4)} className={`w-[23cqw] ${show(at(4))}`} style={{ left: `${POS.edit[0]}%`, top: `${POS.edit[1]}%` }}>
          <div className="flex items-center gap-[0.8cqw] p-[0.4cqw]">
            <span className="relative block w-[3.2cqw] h-[4cqw] shrink-0 overflow-hidden rounded-[0.4cqw]">
              <Image src={`${W1}/photo.jpg`} alt="" fill sizes="64px" className="object-cover" />
            </span>
            <p className="text-[1.6cqw] leading-snug text-white">“{EDIT}”</p>
          </div>
        </Card>

        {/* variant */}
        <Card selected={at(4)} className={`w-[13cqw] ${show(at(4))}`} style={{ left: `${POS.variant[0]}%`, top: `${POS.variant[1]}%` }}>
          <span className="relative block w-full aspect-[4/5] overflow-hidden rounded-[0.6cqw]">
            <Image src={`${W1}/photo-green.jpg`} alt="" fill sizes="220px" className="object-cover" />
          </span>
          <span className="mt-[0.5cqw] block text-[1.5cqw] text-white/85">Bag: green</span>
          <span className="block text-[1.4cqw] text-white/50">From the photo + prompt</span>
        </Card>
      </div>

      {/* ---------- stacked flow (phones and tablets) ---------- */}
      <div className="lg:hidden flex flex-col gap-3 rounded-xl border border-white/10 bg-[#18181d] bg-[radial-gradient(rgba(255,255,255,0.06)_1.2px,transparent_1.2px)] [background-size:20px_20px] p-3 text-white">
        <ul className="grid grid-cols-5 gap-1.5">
          {INPUTS.map((input) => (
            <li key={input.key} className={`rounded-lg border bg-[#232329] p-1 ${at(0) ? "border-accent" : "border-white/10"}`}>
              <Thumb input={input} className="w-full aspect-square" />
              <span className="mt-1 block text-[11px] text-white/80 truncate">{input.name}</span>
              <span className={`block text-[10px] sm:text-[11px] text-accent truncate ${show(at(1))}`}>{input.role}</span>
            </li>
          ))}
        </ul>
        <div className={`rounded-lg border border-accent/50 bg-[#232329] p-3 ${show(at(2))}`}>
          <span className="text-[11px] text-white/55">Prompt</span>
          <p className="mt-1 text-[13px] leading-snug">“{PROMPT}”</p>
        </div>
        <div className={`grid grid-cols-2 gap-3 sm:max-w-[440px] ${show(at(3))}`}>
          <div className="rounded-lg border border-white/10 bg-[#232329] p-1.5">
            <span className="relative block aspect-[4/5] overflow-hidden rounded-md">
              <Image src={`${W1}/photo.jpg`} alt="" fill sizes="45vw" className="object-cover" />
            </span>
            <span className="mt-1 block text-[12px] text-white/85">Campaign photo</span>
            <span className="block text-[11px] text-white/55">From 5 images + 1 prompt</span>
          </div>
          <div className={`rounded-lg border border-accent bg-[#232329] p-1.5 ${show(at(4))}`}>
            <span className="relative block aspect-[4/5] overflow-hidden rounded-md">
              <Image src={`${W1}/photo-green.jpg`} alt="" fill sizes="45vw" className="object-cover" />
            </span>
            <span className="mt-1 block text-[12px] text-white/85">Bag: green</span>
            <span className="block text-[11px] text-white/55">“{EDIT}”</span>
          </div>
        </div>
      </div>

      {stepBar}
    </div>
  );
}
