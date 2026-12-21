"use client";

import { useRef, useState } from "react";
import Image from "next/image";

// work-1-e: the photo split into layers. Drag the bag (or use the button / arrow keys); the background underneath
// is already whole, because the bag was removed from it and the gap filled. Generated, fictional images.
const W1 = "/assets/images/work-1";
const SIZES = "(min-width: 768px) 460px, 100vw";

// Object boxes in % of the frame, measured from the masks.
const BOX = {
  bag: { x: 56, y: 71.2, w: 24.4, h: 18.4 },
  dog: { x: 15.2, y: 64, w: 31.2, h: 33.4 },
  person: { x: 30.8, y: 12.8, w: 34.2, h: 80.5 },
};
const LIFTED = { x: 6, y: -34 }; // where "Lift the bag out" puts it, in % of the frame

// A thumbnail that crops a full-frame layer to its object's box.
const Thumb = ({ src, box }) => {
  // Size the 4:5 frame (k = its width in % of the square thumb) so the box fits with a little padding, then centre it.
  const k = (100 / Math.max(box.w / 100, (box.h / 100) * 1.25)) * 0.9;
  const bw = (box.w / 100) * k;
  const bh = (box.h / 100) * 1.25 * k;
  return (
    <span className="relative block w-11 h-11 shrink-0 overflow-hidden rounded-md border border-white/10 bg-[repeating-conic-gradient(#2c2c33_0_25%,#232329_0_50%)] [background-size:10px_10px]">
      <span
        className="absolute block"
        style={{
          width: `${k}%`,
          height: `${1.25 * k}%`,
          left: `${(100 - bw) / 2 - (box.x / 100) * k}%`,
          top: `${(100 - bh) / 2 - (box.y / 100) * 1.25 * k}%`,
        }}
      >
        <Image src={src} alt="" fill sizes="88px" className="object-cover" />
      </span>
    </span>
  );
};

const LAYERS = [
  { key: "bag", name: "Bag", src: `${W1}/layer-bag.png`, box: BOX.bag },
  { key: "dog", name: "Dog", src: `${W1}/layer-dog.png`, box: BOX.dog },
  { key: "person", name: "Person", src: `${W1}/layer-person.png`, box: BOX.person },
  { key: "bg", name: "Background", src: `${W1}/plate.jpg`, box: { x: 0, y: 0, w: 100, h: 100 } },
];

export default function Work1Layers({ alt }) {
  const [off, setOff] = useState({ x: 0, y: 0 });
  const frame = useRef(null);
  const drag = useRef(null);

  const clamp = (o) => ({
    x: Math.min(100 - BOX.bag.x - BOX.bag.w, Math.max(-BOX.bag.x, o.x)),
    y: Math.min(100 - BOX.bag.y - BOX.bag.h, Math.max(-BOX.bag.y, o.y)),
  });
  const moved = Math.abs(off.x) + Math.abs(off.y) > 1;

  const onDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { px: e.clientX, py: e.clientY, start: off };
  };
  const onMove = (e) => {
    if (!drag.current || !frame.current) return;
    const r = frame.current.getBoundingClientRect();
    const { px, py, start } = drag.current;
    setOff(clamp({ x: start.x + ((e.clientX - px) / r.width) * 100, y: start.y + ((e.clientY - py) / r.height) * 100 }));
  };
  const onUp = () => (drag.current = null);
  const onKey = (e) => {
    const step = e.shiftKey ? 10 : 3;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!d) return;
    e.preventDefault();
    setOff((o) => clamp({ x: o.x + d[0], y: o.y + d[1] }));
  };

  const t = `translate(${off.x}%, ${off.y}%)`;

  return (
    <div className="flex flex-col gap-3" role="group" aria-label={alt}>
      <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_200px] lg:grid-cols-[minmax(0,460px)_220px] gap-4 md:gap-6 items-start">
        {/* canvas */}
        <div ref={frame} className="relative aspect-[4/5] overflow-hidden rounded-lg border border-white/10 bg-[#232329] select-none touch-none">
          <Image src={`${W1}/plate.jpg`} alt="" fill sizes={SIZES} className="object-cover" />
          <div className="absolute inset-0 pointer-events-none transition-transform duration-300 ease-out motion-reduce:transition-none" style={{ transform: t, transitionDuration: drag.current ? "0ms" : undefined }}>
            <Image src={`${W1}/layer-bag.png`} alt="" fill sizes={SIZES} className={`object-cover ${moved ? "drop-shadow-[0_18px_22px_rgba(0,0,0,0.55)]" : ""}`} />
          </div>
          <button
            type="button"
            aria-label="Bag layer. Drag, or use the arrow keys, to move it."
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onKeyDown={onKey}
            className="absolute cursor-grab active:cursor-grabbing rounded-md border-2 border-dashed border-accent/80 transition-transform duration-300 ease-out motion-reduce:transition-none focus-visible:outline-offset-4"
            style={{
              left: `${BOX.bag.x}%`,
              top: `${BOX.bag.y}%`,
              width: `${BOX.bag.w}%`,
              height: `${BOX.bag.h}%`,
              transform: `translate(${(off.x / BOX.bag.w) * 100}%, ${(off.y / BOX.bag.h) * 100}%)`,
              transitionDuration: drag.current ? "0ms" : undefined,
            }}
          >
            <span className="absolute -top-7 left-0 rounded bg-accent px-2 py-0.5 text-xs font-semibold text-primary">Bag</span>
          </button>
        </div>

        {/* layers panel */}
        <div className="flex flex-col gap-3">
          <span className="text-xs text-white/60">Layers</span>
          <ol className="flex flex-col gap-1.5">
            {LAYERS.map((l) => (
              <li
                key={l.key}
                className={`flex items-center gap-3 rounded-lg border px-2.5 py-2 text-sm ${
                  l.key === "bag" ? "border-accent/60 bg-accent/10 text-white" : "border-white/10 bg-[#232329] text-white/75"
                }`}
              >
                <Thumb src={l.src} box={l.box} />
                {l.name}
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={() => setOff(moved ? { x: 0, y: 0 } : clamp(LIFTED))}
            className="self-start mt-1 whitespace-nowrap rounded-full border border-accent/60 px-4 py-2 text-sm text-accent hover:bg-accent hover:text-primary transition-colors"
          >
            {moved ? "Put the bag back" : "Lift the bag out"}
          </button>
        </div>
      </div>
      <p className="text-sm text-white/70">
        Each object is its own layer. Move the bag and the background behind it is already whole.
      </p>
    </div>
  );
}
