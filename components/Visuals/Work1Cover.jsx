import Image from "next/image";

import { FictionBadge } from "./Work1Kit";

// work-1 cover. One idea, on a loop: the image analysis finds each object in a photo, the designer picks
// the bag, asks for a change, and only the bag changes. Pure CSS animation (globals.css, "w1c-"), no client JS.
// The photo and its edit are generated, fictional and registered pixel-for-pixel, so the cross-fade only moves the bag.
const W1 = "/assets/images/work-1";
const SIZES = "(min-width: 1280px) 520px, 45vw";

// Object boxes in % of the photo frame, measured from the masks.
const OBJECTS = [
  { key: "person", label: "Person", box: { x: 42.5, y: 17.4 } },
  { key: "dog", label: "Dog", box: { x: 6, y: 58.6 } },
  { key: "bag", label: "Bag", box: { x: 60, y: 72.1 } },
];

export default function Work1Cover({ alt }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="relative w-full aspect-[4/5] sm:aspect-[16/10] overflow-hidden rounded-lg border border-white/10 bg-[#1c1c22] bg-[radial-gradient(rgba(255,255,255,0.07)_1.3px,transparent_1.3px)] [background-size:22px_22px] [container-type:inline-size]"
    >
      {/* Phones: the photo fills the frame and the prompt bar sits over it. Wider: photo left, panel right. */}
      {/* photo */}
      <div className="absolute inset-0 sm:inset-auto sm:top-[7%] sm:bottom-[7%] sm:left-[6%] sm:aspect-[4/5] overflow-hidden sm:rounded-[1.2cqw] sm:border border-white/10 bg-[#232329]">
        <Image src={`${W1}/photo.jpg`} alt="" fill sizes={SIZES} className="object-cover" />
        <div className="w1c-green absolute inset-0">
          <Image src={`${W1}/photo-green.jpg`} alt="" fill sizes={SIZES} className="object-cover" />
        </div>
        {OBJECTS.map((o) => (
          <div key={o.key} className={`w1c-sel-${o.key} absolute inset-0`}>
            <Image src={`${W1}/sel-${o.key}.png`} alt="" fill sizes={SIZES} className="object-cover" />
            <span
              className={`absolute -translate-y-full rounded-[1cqw] sm:rounded-[0.5cqw] bg-accent px-[1.6cqw] py-[0.5cqw] sm:px-[0.8cqw] sm:py-[0.25cqw] text-[3.2cqw] sm:text-[1.5cqw] font-semibold leading-none text-primary ${o.key === "person" ? "hidden sm:block" : ""}`}
              style={{ left: `${o.box.x}%`, top: `calc(${o.box.y}% - 0.6cqw)` }}
            >
              {o.label}
            </span>
          </div>
        ))}
        {/* pointer */}
        <div className="w1c-cursor absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg className="absolute left-0 top-0 w-[5cqw] sm:w-[2.4cqw] h-auto drop-shadow" viewBox="0 0 26 38">
            <path d="M1 1 L1 31 L9 24 L15 37 L21 34 L15 22 L25 22 Z" fill="#00ff99" stroke="#1c1c22" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </div>
        <FictionBadge className="left-[3cqw] bottom-[3cqw] px-[2.4cqw] py-[1.2cqw] text-[3cqw] sm:left-[1.2cqw] sm:bottom-auto sm:top-[1.2cqw] sm:px-[1cqw] sm:py-[0.5cqw] sm:text-[1.25cqw]" />
      </div>

      {/* panel */}
      <div className="absolute top-[4%] left-[5%] right-[5%] sm:top-[7%] sm:bottom-[7%] sm:left-[55%] sm:right-[5%] flex flex-col sm:justify-center gap-[2.4cqw]">
        <div className="hidden sm:flex flex-col gap-[1cqw]">
          <span className="text-[1.5cqw] text-white/55">Found in this photo</span>
          <ul className="flex flex-wrap gap-[0.8cqw]">
            {[...OBJECTS, { key: "car", label: "Car" }, { key: "wall", label: "Wall" }].map((o) => (
              <li
                key={o.key}
                className={`w1c-chip-${o.key} rounded-full border border-white/15 bg-[#232329] px-[1.3cqw] py-[0.6cqw] text-[1.6cqw] leading-none text-white/80`}
              >
                {o.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="w1c-prompt flex items-center gap-[2cqw] sm:gap-[1cqw] rounded-[2.4cqw] sm:rounded-[1.2cqw] border border-white/15 bg-[#232329]/95 p-[2cqw] pl-[3cqw] sm:p-[1.2cqw] sm:pl-[1.6cqw] shadow-lg sm:shadow-none">
          <span className="relative flex-1 overflow-hidden">
            <span aria-hidden="true" className="w1c-ph absolute inset-0 whitespace-nowrap text-[3.6cqw] sm:text-[1.7cqw] leading-tight text-white/35">
              Describe a change…
            </span>
            <span className="w1c-type block whitespace-nowrap text-[3.6cqw] sm:text-[1.7cqw] leading-tight text-white">
              Make the bag deep green canvas
            </span>
          </span>
          <span className="grid shrink-0 place-items-center w-[7cqw] h-[7cqw] sm:w-[3.6cqw] sm:h-[3.6cqw] rounded-full bg-accent">
            <svg viewBox="0 0 24 24" className="w-[55%] h-[55%]" aria-hidden="true">
              <path d="M5 12h13m-5-5 5 5-5 5" fill="none" stroke="#1c1c22" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>

        <div className="w1c-done hidden sm:flex items-center gap-[1cqw] text-[1.5cqw] text-white/70">
          <span className="grid place-items-center w-[2.4cqw] h-[2.4cqw] rounded-full border border-accent text-accent">
            <svg viewBox="0 0 24 24" className="w-[60%] h-[60%]" aria-hidden="true">
              <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          Only the bag changed. Everything else is untouched.
        </div>
      </div>
    </div>
  );
}
