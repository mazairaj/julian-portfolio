import Image from "next/image";

import { Crop } from "./Work1Kit";

// work-1 on the home card: the layers editor from the case study, playing itself. A pointer drags the bag, picks
// green canvas, then presses Reset. Pure CSS animation (globals.css, "w1e-"), no client JS. Everything is placed in
// container units (cqw) so the pointer lands on the same spots at any width. Phones drop the side panel and the
// pointer and keep the photo with a colour pill floating over its top. Generated, fictional images.
const W1 = "/assets/images/work-1";
const SIZES = "(min-width: 1280px) 300px, (min-width: 640px) 40vw, 90vw";

const BOX = {
  bag: { x: 56, y: 71.2, w: 24.4, h: 18.4 },
  dog: { x: 15.2, y: 64, w: 31.2, h: 33.4 },
  person: { x: 30.8, y: 12.8, w: 34.2, h: 80.5 },
  bg: { x: 0, y: 0, w: 100, h: 100 },
};

const LAYERS = [
  { key: "bag", name: "Duffel bag" },
  { key: "dog", name: "Dog", src: `${W1}/layer-dog.png` },
  { key: "person", name: "Model", src: `${W1}/layer-person.png` },
  { key: "bg", name: "Background", src: `${W1}/plate.jpg` },
];

const Swatch = ({ color, ring, className = "relative" }) => (
  <span className={`block rounded-full ${className}`} style={{ background: color }}>
    <span className="absolute -inset-[0.5cqw] rounded-full ring-1 ring-white/15" />
    <span className={`${ring} absolute -inset-[0.5cqw] rounded-full ring-2 ring-accent`} />
  </span>
);

export default function Work1EditorLoop({ alt }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="relative w-full aspect-[4/5] sm:aspect-[16/10] overflow-hidden rounded-lg border border-white/10 bg-[#1c1c22] text-white [container-type:inline-size]"
    >
      {/* top bar */}
      <div className="absolute inset-x-0 top-0 h-[12cqw] sm:h-[6cqw] flex items-center gap-[1.5cqw] sm:gap-[0.8cqw] border-b border-white/10 px-[4cqw] sm:px-[2.2cqw]">
        <span className="text-[4cqw] sm:text-[1.7cqw] text-white/90">Campaign photo</span>
        <span className="text-[3.2cqw] sm:text-[1.3cqw] text-white/40">4 layers</span>
      </div>
      <span className="w1e-reset absolute top-[3.8cqw] right-[16cqw] sm:top-[1.5cqw] sm:left-[81cqw] sm:right-auto sm:w-[6cqw] h-[4.4cqw] sm:h-[3cqw] grid place-items-center text-[3.2cqw] sm:text-[1.35cqw]">
        Reset
      </span>
      <svg aria-hidden="true" viewBox="0 0 16 16" className="absolute top-[4cqw] right-[9cqw] sm:top-[1.9cqw] sm:left-[89cqw] sm:right-auto w-[4cqw] sm:w-[2.1cqw] fill-white/70">
        <path fillRule="evenodd" d="M8 3a5 5 0 1 1-4.546 2.914.5.5 0 0 0-.908-.417A6 6 0 1 0 8 2v1z" />
        <path d="M8 4.466V.534a.25.25 0 0 0-.41-.192L5.23 2.308a.25.25 0 0 0 0 .384l2.36 1.966A.25.25 0 0 0 8 4.466z" />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 16 16" className="absolute top-[4cqw] right-[3.5cqw] sm:top-[1.9cqw] sm:left-[93.5cqw] sm:right-auto w-[4cqw] sm:w-[2.1cqw] fill-white/25">
        <path fillRule="evenodd" d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2v1z" />
        <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466z" />
      </svg>

      {/* canvas */}
      <div className="absolute left-0 right-0 bottom-0 top-[12cqw] sm:top-[6cqw] sm:right-[38cqw] bg-[#18181d] bg-[radial-gradient(rgba(255,255,255,0.06)_1.2px,transparent_1.2px)] [background-size:16px_16px]" />
      <div className="absolute left-0 right-0 bottom-0 top-[12cqw] sm:top-[10.25cqw] sm:left-[11.8cqw] sm:w-[38.4cqw] sm:h-[48cqw] sm:right-auto sm:bottom-auto overflow-hidden sm:rounded-[0.6cqw] sm:shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <Image src={`${W1}/plate.jpg`} alt="" fill sizes={SIZES} className="object-cover" />
        <div className="w1e-bag absolute inset-0">
          <Image src={`${W1}/layer-bag.png`} alt="" fill sizes={SIZES} className="object-cover" />
          <div className="w1e-green absolute inset-0">
            <Image src={`${W1}/layer-bag-green.png`} alt="" fill sizes={SIZES} className="object-cover" />
          </div>
          <span
            className="absolute border border-accent"
            style={{ left: `${BOX.bag.x}%`, top: `${BOX.bag.y}%`, width: `${BOX.bag.w}%`, height: `${BOX.bag.h}%` }}
          >
            {["-left-[0.5cqw] -top-[0.5cqw]", "-right-[0.5cqw] -top-[0.5cqw]", "-left-[0.5cqw] -bottom-[0.5cqw]", "-right-[0.5cqw] -bottom-[0.5cqw]"].map((p) => (
              <span key={p} className={`absolute ${p} w-[1.6cqw] h-[1.6cqw] sm:w-[0.9cqw] sm:h-[0.9cqw] bg-[#1c1c22] border border-accent`} />
            ))}
          </span>
        </div>
      </div>
      <span className="w1e-hint hidden sm:block absolute top-[59.2cqw] left-0 w-[62cqw] text-center text-[1.3cqw] text-white/45">
        Drag the bag to move it.
      </span>

      {/* phones: floating colour pill */}
      <div className="sm:hidden absolute top-[15cqw] left-[4cqw] flex items-center gap-[3.5cqw] rounded-full border border-white/10 bg-[#232329]/95 px-[4cqw] py-[2.4cqw] shadow-lg">
        <Swatch color="#9a5a2e" ring="w1e-ring-tan" className="relative w-[6cqw] h-[6cqw]" />
        <Swatch color="#2f4a35" ring="w1e-ring-green" className="relative w-[6cqw] h-[6cqw]" />
        <span className="relative whitespace-nowrap text-[3.4cqw] text-white/85">
          <span className="w1e-label-tan absolute inset-y-0 left-0 flex items-center">Tan leather</span>
          <span className="w1e-label-green flex items-center">Green canvas</span>
        </span>
      </div>

      {/* side panel (tablet and up) */}
      <div className="hidden sm:block absolute top-[6cqw] bottom-0 left-[62cqw] right-0 border-l border-white/10">
        <span className="absolute top-[2.2cqw] left-[2.2cqw] text-[1.3cqw] text-white/45">Layers</span>
        {LAYERS.map((l, i) => (
          <div
            key={l.key}
            className={`absolute left-[1.4cqw] right-[1.4cqw] h-[4.8cqw] flex items-center gap-[1.2cqw] rounded-[0.8cqw] px-[0.8cqw] ${i === 0 ? "bg-white/[0.07]" : ""}`}
            style={{ top: `${5 + i * 5.4}cqw` }}
          >
            {l.key === "bag" ? (
              <span className="relative block w-[3.4cqw] h-[3.4cqw] shrink-0">
                <Crop src={`${W1}/layer-bag.png`} box={BOX.bag} className="absolute inset-0 !border-accent/70" />
                <span className="w1e-green absolute inset-0">
                  <Crop src={`${W1}/layer-bag-green.png`} box={BOX.bag} className="absolute inset-0 !border-accent/70" />
                </span>
              </span>
            ) : (
              <Crop src={l.src} box={BOX[l.key]} className="w-[3.4cqw] h-[3.4cqw]" />
            )}
            <span className="flex flex-col">
              <span className={`text-[1.45cqw] ${i === 0 ? "text-white" : "text-white/80"}`}>{l.name}</span>
              {l.key === "bg" && <span className="text-[1.1cqw] text-white/45">filled in</span>}
            </span>
            {i === 0 && (
              <svg aria-hidden="true" viewBox="0 0 16 16" className="ml-auto w-[1.7cqw] fill-white/60">
                <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z" />
                <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z" />
              </svg>
            )}
          </div>
        ))}

        <div className="absolute left-0 right-0 top-[27.5cqw] border-t border-white/10" />
        <span className="absolute top-[30cqw] left-[2.2cqw] text-[1.45cqw] font-semibold">Duffel bag</span>
        <span className="w1e-readout absolute top-[30.2cqw] right-[2.2cqw] text-[1.25cqw] tabular-nums text-white/45">−21, −6</span>

        <span className="absolute top-[34.6cqw] left-[2.2cqw] text-[1.3cqw] text-white/55">Opacity</span>
        <span className="absolute top-[34.6cqw] right-[2.2cqw] text-[1.3cqw] text-white/85">100%</span>
        <span className="absolute top-[38.4cqw] left-[2.2cqw] right-[2.2cqw] h-[0.6cqw] rounded-full bg-accent" />
        <span className="absolute top-[37.7cqw] right-[2cqw] w-[2cqw] h-[2cqw] rounded-full bg-accent" />

        <span className="absolute top-[42.2cqw] left-[2.2cqw] text-[1.3cqw] text-white/55">Colour</span>
        <span className="absolute top-[42.2cqw] right-[2.2cqw] text-[1.3cqw] text-white/85">
          <span className="w1e-label-tan absolute right-0 whitespace-nowrap">Tan leather</span>
          <span className="w1e-label-green whitespace-nowrap">Green canvas</span>
        </span>
        <Swatch color="#9a5a2e" ring="w1e-ring-tan" className="absolute top-[45.5cqw] left-[2cqw] w-[3.4cqw] h-[3.4cqw]" />
        <Swatch color="#2f4a35" ring="w1e-ring-green" className="absolute top-[45.5cqw] left-[6.6cqw] w-[3.4cqw] h-[3.4cqw]" />
      </div>

      {/* pointer (tablet and up) */}
      <div className="w1e-cursor hidden sm:block absolute left-0 top-0 pointer-events-none" aria-hidden="true">
        <svg className="w-[2.2cqw] h-auto drop-shadow" viewBox="0 0 26 38">
          <path d="M1 1 L1 31 L9 24 L15 37 L21 34 L15 22 L25 22 Z" fill="#00ff99" stroke="#1c1c22" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
