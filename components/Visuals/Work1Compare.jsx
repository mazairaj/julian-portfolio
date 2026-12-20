"use client";

import { useState } from "react";

import { SWATCH, Sweater, SweaterDefs } from "./kit";

// work-1-b: drag to compare one edit. Only the selected part changes; everything else stays identical.
const Scene = ({ p, sleeveL }) => (
  <svg viewBox="0 0 800 600" className="block w-full h-auto" aria-hidden="true">
    <defs>
      <radialGradient id={`${p}-bg`} cx="0.5" cy="0.38" r="0.75">
        <stop offset="0" stopColor="#efece6" />
        <stop offset="1" stopColor="#d9d4ca" />
      </radialGradient>
    </defs>
    <SweaterDefs p={p} />
    <rect width="800" height="600" fill={`url(#${p}-bg)`} />
    <Sweater p={p} body={SWATCH.sage} sleeveL={sleeveL} transform="translate(150 80)" />
  </svg>
);

export default function Work1Compare({ alt }) {
  const [pos, setPos] = useState(50);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative overflow-hidden rounded-lg select-none has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent" aria-label={alt} role="group">
        <Scene p="w1b-before" sleeveL={SWATCH.sage} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Scene p="w1b-after" sleeveL={SWATCH.terracotta} />
        </div>

        {/* divider + handle */}
        <div aria-hidden="true" className="absolute inset-y-0 w-[2px] bg-primary/80 pointer-events-none" style={{ left: `calc(${pos}% - 1px)` }}>
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center w-10 h-10 rounded-full bg-primary text-accent text-sm font-semibold shadow-lg">
            ⟷
          </span>
        </div>
        <span aria-hidden="true" className="absolute left-3 top-3 rounded-full bg-primary/85 px-3 py-1 text-xs text-accent">After</span>
        <span aria-hidden="true" className="absolute right-3 top-3 rounded-full bg-primary/85 px-3 py-1 text-xs text-white">Before</span>

        <input
          type="range"
          min="0"
          max="100"
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare after and before: drag right to see more of the edited image"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
      <p className="text-sm text-white/70">
        <span className="text-white">Edit:</span> “Make the left sleeve terracotta.” Drag to compare. Only the selected part changes.
      </p>
    </div>
  );
}
