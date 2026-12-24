"use client";

import { useState } from "react";
import Image from "next/image";

// work-1-b: drag to compare one edit. The park photos are registered pixel-for-pixel, so only the season changes.
const W1 = "/assets/images/work-1";
const SIZES = "(min-width: 768px) 520px, 100vw";

export default function Work1Compare({ alt }) {
  const [pos, setPos] = useState(50);

  return (
    <div className="flex flex-col gap-3 max-w-[520px]">
      <div
        className="relative aspect-square overflow-hidden rounded-lg select-none bg-[#232329] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent"
        aria-label={alt}
        role="group"
      >
        <Image src={`${W1}/park-dog-autumn.jpg`} alt="" fill sizes={SIZES} className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={`${W1}/park-dog-winter.jpg`} alt="" fill sizes={SIZES} className="object-cover" />
        </div>

        {/* divider + handle */}
        <div aria-hidden="true" className="absolute inset-y-0 w-[2px] bg-accent shadow-[0_0_10px_rgba(0,255,153,0.5)] pointer-events-none" style={{ left: `calc(${pos}% - 1px)` }}>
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
          aria-label="Compare after and before: drag right to see more of the edited photo"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
      <p className="text-sm text-white/70">
        The edit <span className="text-white">“Make it winter”</span> changes the setting and some of the details, like snow, coats and hats, and keeps everything else the same. Drag to compare.
      </p>
    </div>
  );
}
