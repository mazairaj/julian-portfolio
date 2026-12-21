"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { GLYPH, PRODUCTS as CARDS } from "./board";

// work-2-a: two people bring a different card to the front at the same moment.
// Without a shared sequence each side ends with a different stacking order; with the server
// sequencing every action, both converge. Orders are listed bottom → top.
const START = ["photo", "chart", "note", "shape"];
const toFront = (order, id) => [...order.filter((x) => x !== id), id];

const ANA_LOCAL = toFront(START, "photo");
const BEN_LOCAL = toFront(START, "chart");
const SERVER_ORDER = toFront(toFront(START, "photo"), "chart");

const STEPS = {
  before: [
    { ana: START, ben: START, text: "Ana and Ben see the same four cards in the same order." },
    { ana: ANA_LOCAL, ben: BEN_LOCAL, text: "At the same moment, Ana brings Photo to the front and Ben brings Chart to the front." },
    { ana: ANA_LOCAL, ben: BEN_LOCAL, text: "Each side sends its whole new order to the other. Nothing decides which change came first." },
    { ana: BEN_LOCAL, ben: ANA_LOCAL, text: "Each side overwrites its order with the other's list. Their screens now disagree about what's on top.", end: "bad" },
  ],
  after: [
    { ana: START, ben: START, text: "Ana and Ben see the same four cards in the same order." },
    { ana: ANA_LOCAL, ben: BEN_LOCAL, text: "At the same moment, Ana brings Photo to the front and Ben brings Chart to the front." },
    { ana: ANA_LOCAL, ben: BEN_LOCAL, text: "Each sends only the card it moved and where it goes. The server puts both into one sequence: #41, then #42." },
    { ana: SERVER_ORDER, ben: SERVER_ORDER, text: "Both clients apply #41 then #42, so both end with the same order.", end: "good" },
  ],
};

const DOTS = { backgroundImage: "radial-gradient(rgba(255,255,255,0.08) 1.2px, transparent 1.4px)", backgroundSize: "18px 18px" };

// Small multiplayer cursor with a pill label, as on a shared board.
const Pointer = ({ color, name }) => (
  <span className="absolute pointer-events-none flex items-start" style={{ right: 0, bottom: 0, transform: "translate(55%, 55%)", zIndex: 10 }}>
    <svg viewBox="0 0 18 27" className="w-3 md:w-3.5 h-auto" aria-hidden="true">
      <path d="M0 0 L0 22 L6 17 L10.5 27 L15 25 L10.5 15.5 L18 15.5 Z" fill={color} stroke="#1c1c22" strokeWidth="2" strokeLinejoin="round" />
    </svg>
    <span className="mt-3 -ml-0.5 rounded-full px-2 py-[1px] text-[10px] md:text-[11px] font-bold text-primary" style={{ background: color }}>{name}</span>
  </span>
);

const Stack = ({ who, color, order, moved, reduce }) => (
  <div className="flex flex-col gap-2">
    <div className="relative rounded-xl bg-[#26262e] border border-white/10 shadow-[0_10px_28px_rgba(0,0,0,0.42)] p-2 md:p-3 flex flex-col gap-2">
      <div className="flex items-center gap-2 text-xs text-white/70 px-1">
        <span className="w-2.5 h-2.5 rounded-[3px]" style={{ background: color }} />
        {who}&apos;s screen
      </div>
      <div className="relative rounded-lg bg-[#1f1f25]" style={{ aspectRatio: "4/3", ...DOTS }}>
        {order.map((id, i) => {
          const c = CARDS[id];
          const hot = id === moved;
          return (
            <motion.div
              key={id}
              className="absolute rounded-lg bg-[#2e2e37] p-[3.5%] flex flex-col gap-1 shadow-[0_6px_16px_rgba(0,0,0,0.4)] border-2"
              style={{ width: "50%", height: "53%", zIndex: i, borderColor: hot ? color : "transparent" }}
              initial={false}
              animate={{ left: `${6 + i * 13}%`, top: `${4 + i * 11}%` }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 28 }}
            >
              <span className="relative flex-1 min-h-0 rounded-md" style={{ background: `${c.color}4d` }}>
                <svg viewBox="0 0 24 24" className="absolute inset-0 m-auto h-[64%] w-auto" aria-hidden="true">
                  <path d={GLYPH[c.glyph]} fill={c.color} />
                </svg>
              </span>
              <span className="text-[11px] md:text-xs font-semibold leading-none pb-[2%]">{c.name}</span>
              {hot && <Pointer color={color} name={who} />}
            </motion.div>
          );
        })}
      </div>
    </div>
    <p className="text-[11px] md:text-xs text-white/60">
      Front to back: {[...order].reverse().map((id) => CARDS[id].name).join(", ")}
    </p>
  </div>
);

export default function Work2Demo({ alt }) {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState("after");
  const [step, setStep] = useState(0);
  const s = STEPS[mode][step];
  const last = step === STEPS[mode].length - 1;

  const pick = (m) => {
    setMode(m);
    setStep(0);
  };

  return (
    <div role="group" aria-label={alt} className="rounded-lg border border-white/10 bg-[#1c1c22] p-4 md:p-6 flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Sync model" className="inline-flex rounded-full border border-white/15 p-1 text-xs">
          {[
            ["before", "No sequence"],
            ["after", "Server sequence"],
          ].map(([m, label]) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => pick(m)}
              className={`rounded-full px-3 min-h-[32px] transition-colors ${mode === m ? "bg-accent text-primary font-semibold" : "text-white/70 hover:text-white"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="text-xs text-white/60">Step {step + 1} of {STEPS[mode].length}</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-[1fr_190px_1fr] gap-4 items-start">
        <Stack who="Ana" color="#00ff99" order={s.ana} moved={step > 0 ? "photo" : undefined} reduce={reduce} />
        <div className="col-span-2 md:col-span-1 order-last md:order-none flex flex-col gap-2 md:pt-6">
          <span className="text-[11px] uppercase tracking-[0.08em] text-white/60">{mode === "after" ? "Server sequence" : "Between them"}</span>
          {mode === "after" ? (
            [
              ["#41", "Ana · Photo → front"],
              ["#42", "Ben · Chart → front"],
            ].map(([n, t]) => (
              <div
                key={n}
                className={`rounded-md border px-3 py-2 text-xs transition-opacity ${step >= 2 ? "opacity-100 border-accent/60 bg-accent/[0.07]" : "opacity-30 border-white/15"}`}
              >
                <span className="text-accent font-semibold mr-2">{n}</span>
                {t}
              </div>
            ))
          ) : (
            [
              ["Ana → Ben", "whole order"],
              ["Ben → Ana", "whole order"],
            ].map(([n, t]) => (
              <div key={n} className={`rounded-md border px-3 py-2 text-xs transition-opacity ${step >= 2 ? "opacity-100 border-[#ffc46b]/60" : "opacity-30 border-white/15"}`}>
                <span className="text-[#ffc46b] font-semibold mr-2">{n}</span>
                {t}
              </div>
            ))
          )}
        </div>
        <Stack who="Ben" color="#b9a8ff" order={s.ben} moved={step > 0 ? "chart" : undefined} reduce={reduce} />
      </div>

      <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between border-t border-white/10 pt-4">
        <p aria-live="polite" className="text-sm text-white/85 max-w-[60ch]">
          {s.end && (
            <span className={`mr-2 font-semibold ${s.end === "good" ? "text-accent" : "text-[#ffc46b]"}`}>
              {s.end === "good" ? "✓ Same order." : "✗ Orders differ."}
            </span>
          )}
          {s.text}
        </p>
        <div className="flex gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setStep(0)}
            disabled={step === 0}
            className="rounded-full border border-white/20 px-4 min-h-[36px] text-xs text-white/80 hover:border-white/40 disabled:opacity-40"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={() => setStep((n) => Math.min(n + 1, STEPS[mode].length - 1))}
            disabled={last}
            className="rounded-full bg-accent px-4 min-h-[36px] text-xs font-semibold text-primary hover:bg-accent-hover disabled:opacity-40"
          >
            Next step
          </button>
        </div>
      </div>
    </div>
  );
}
