"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { BsArrowClockwise, BsArrowCounterclockwise, BsEye, BsEyeSlash } from "react-icons/bs";

import { Crop } from "./Work1Kit";

// work-1-e: a photo split into layers, in a small editor. Everything shown works:
// pick a layer, drag the bag (or arrow keys), hide it, change its opacity or colour, undo, redo or reset.
// The background under the bag is the clean plate (bag removed, gap filled). Generated, fictional images.
const W1 = "/assets/images/work-1";
const SIZES = "(min-width: 1024px) 400px, 90vw";

// Object boxes in % of the frame, measured from the masks.
const BOX = {
  bag: { x: 56, y: 71.2, w: 24.4, h: 18.4 },
  dog: { x: 15.2, y: 64, w: 31.2, h: 33.4 },
  person: { x: 30.8, y: 12.8, w: 34.2, h: 80.5 },
  bg: { x: 0, y: 0, w: 100, h: 100 },
};

const LAYERS = [
  { key: "bag", name: "Duffel bag", src: `${W1}/layer-bag.png` },
  { key: "dog", name: "Dog", src: `${W1}/layer-dog.png` },
  { key: "person", name: "Model", src: `${W1}/layer-person.png` },
  { key: "bg", name: "Background", src: `${W1}/plate.jpg`, note: "filled in" },
];

const START = { x: 0, y: 0, opacity: 100, green: false, visible: true };

export default function Work1Layers({ alt }) {
  const [bag, setBag] = useState(START);
  const [past, setPast] = useState([]);
  const [future, setFuture] = useState([]);
  const [selected, setSelected] = useState("bag");
  const [dragging, setDragging] = useState(false);
  const frame = useRef(null);
  const drag = useRef(null);

  // Every finished change goes on the undo stack.
  const commit = (next, from = bag) => {
    setPast((p) => [...p.slice(-30), from]);
    setFuture([]);
    setBag(next);
  };
  const undo = () => {
    if (!past.length) return;
    setFuture((f) => [bag, ...f]);
    setBag(past[past.length - 1]);
    setPast((p) => p.slice(0, -1));
  };
  const redo = () => {
    if (!future.length) return;
    setPast((p) => [...p, bag]);
    setBag(future[0]);
    setFuture((f) => f.slice(1));
  };

  const clamp = (o) => ({
    ...o,
    x: Math.round(Math.min(100 - BOX.bag.x - BOX.bag.w, Math.max(-BOX.bag.x, o.x))),
    y: Math.round(Math.min(100 - BOX.bag.y - BOX.bag.h, Math.max(-BOX.bag.y, o.y))),
  });

  const onDown = (e) => {
    setSelected("bag");
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { px: e.clientX, py: e.clientY, start: bag };
    setDragging(true);
  };
  const onMove = (e) => {
    if (!drag.current || !frame.current) return;
    const r = frame.current.getBoundingClientRect();
    const { px, py, start } = drag.current;
    setBag(clamp({ ...start, x: start.x + ((e.clientX - px) / r.width) * 100, y: start.y + ((e.clientY - py) / r.height) * 100 }));
  };
  const onUp = () => {
    if (!drag.current) return;
    const { start } = drag.current;
    drag.current = null;
    setDragging(false);
    if (start.x !== bag.x || start.y !== bag.y) commit(bag, start);
  };
  const onKey = (e) => {
    const step = e.shiftKey ? 10 : 2;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!d) return;
    e.preventDefault();
    commit(clamp({ ...bag, x: bag.x + d[0], y: bag.y + d[1] }));
  };

  const moved = bag.x !== 0 || bag.y !== 0;
  const changed = moved || bag.opacity !== 100 || bag.green || !bag.visible;
  const ease = dragging ? "" : "transition-transform duration-300 ease-out motion-reduce:transition-none";
  const showHandles = selected === "bag" && bag.visible;
  const bagSrc = bag.green ? `${W1}/layer-bag-green.png` : `${W1}/layer-bag.png`;

  return (
    <div className="flex flex-col gap-3">
      <div role="group" aria-label={alt} className="overflow-hidden rounded-xl border border-white/10 bg-[#1c1c22] text-white">
        {/* top bar */}
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
          <span className="text-sm text-white/90 truncate">Campaign photo</span>
          <span className="text-xs text-white/55">4 layers</span>
          <span className="ml-auto flex items-center gap-1">
            <button
              type="button"
              onClick={() => commit(START)}
              disabled={!changed}
              className="mr-1 rounded-md px-2.5 py-1 text-xs text-white/75 hover:bg-white/5 disabled:text-white/25"
            >
              Reset
            </button>
            <button type="button" onClick={undo} disabled={!past.length} aria-label="Undo" title="Undo" className="grid place-items-center w-8 h-8 rounded-md text-white/75 hover:bg-white/5 disabled:text-white/25">
              <BsArrowCounterclockwise />
            </button>
            <button type="button" onClick={redo} disabled={!future.length} aria-label="Redo" title="Redo" className="grid place-items-center w-8 h-8 rounded-md text-white/75 hover:bg-white/5 disabled:text-white/25">
              <BsArrowClockwise />
            </button>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_230px]">
          {/* layers panel */}
          <div className="order-2 md:order-none md:col-start-2 md:row-start-1 border-t md:border-t-0 md:border-l border-white/10 p-3 flex flex-col gap-2">
            <span className="px-1.5 text-xs text-white/55">Layers</span>
            <ul className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-1 gap-1">
              {LAYERS.map((l) => {
                const isBag = l.key === "bag";
                const on = selected === l.key;
                return (
                  <li key={l.key} className={`flex items-center gap-1 rounded-lg pr-1 transition-colors ${on ? "bg-white/[0.07]" : "hover:bg-white/[0.04]"}`}>
                    <button type="button" onClick={() => setSelected(l.key)} aria-pressed={on} className="flex flex-1 min-w-0 items-center gap-2 p-1.5 text-left text-[13px]">
                      <span className={isBag && !bag.visible ? "opacity-40" : ""}>
                        <Crop src={isBag ? bagSrc : l.src} box={BOX[l.key]} className={`w-8 h-8 ${on ? "!border-accent/70" : ""}`} />
                      </span>
                      <span className="min-w-0">
                        <span className={`block truncate ${on ? "text-white" : "text-white/80"}`}>{l.name}</span>
                        {l.note && <span className="block text-[11px] text-white/55">{l.note}</span>}
                      </span>
                    </button>
                    {isBag && (
                      <button
                        type="button"
                        onClick={() => commit({ ...bag, visible: !bag.visible })}
                        aria-label={bag.visible ? "Hide the bag layer" : "Show the bag layer"}
                        className="grid place-items-center w-7 h-7 rounded-md text-white/60 hover:text-accent"
                      >
                        {bag.visible ? <BsEye /> : <BsEyeSlash />}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* canvas */}
          <div className="order-1 md:order-none md:col-start-1 md:row-start-1 md:row-span-2 relative bg-[#18181d] bg-[radial-gradient(rgba(255,255,255,0.06)_1.2px,transparent_1.2px)] [background-size:20px_20px] p-5 sm:p-8 flex flex-col items-center justify-center gap-3">
            <div ref={frame} className="relative w-full max-w-[380px] aspect-[4/5] overflow-hidden rounded-md shadow-[0_20px_50px_rgba(0,0,0,0.5)] select-none touch-none">
              <Image src={`${W1}/plate.jpg`} alt="" fill sizes={SIZES} className="object-cover" />

              {/* outline of a selected locked layer */}
              {(selected === "dog" || selected === "person") && (
                <div className="absolute inset-0 pointer-events-none">
                  <Image src={`${W1}/sel-${selected}.png`} alt="" fill sizes={SIZES} className="object-cover" />
                </div>
              )}

              {/* bag layer */}
              <div
                className={`absolute inset-0 pointer-events-none ${ease}`}
                style={{ transform: `translate(${bag.x}%, ${bag.y}%)`, opacity: bag.visible ? bag.opacity / 100 : 0 }}
              >
                <Image src={bagSrc} alt="" fill sizes={SIZES} className={`object-cover ${moved ? "drop-shadow-[0_16px_18px_rgba(0,0,0,0.55)]" : ""}`} />
              </div>

              {/* bag handle: drag target with selection frame */}
              <button
                type="button"
                aria-label="Bag layer. Drag, or use the arrow keys, to move it."
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
                onKeyDown={onKey}
                onFocus={() => setSelected("bag")}
                className={`absolute cursor-grab active:cursor-grabbing ${ease} ${bag.visible ? "" : "pointer-events-none"}`}
                style={{
                  left: `${BOX.bag.x}%`,
                  top: `${BOX.bag.y}%`,
                  width: `${BOX.bag.w}%`,
                  height: `${BOX.bag.h}%`,
                  transform: `translate(${(bag.x / BOX.bag.w) * 100}%, ${(bag.y / BOX.bag.h) * 100}%)`,
                }}
              >
                {showHandles && (
                  <span aria-hidden="true" className="absolute inset-0 border border-accent">
                    {["-left-1 -top-1", "-right-1 -top-1", "-left-1 -bottom-1", "-right-1 -bottom-1"].map((p) => (
                      <span key={p} className={`absolute ${p} w-2 h-2 bg-[#1c1c22] border border-accent`} />
                    ))}
                  </span>
                )}
              </button>
            </div>
            <p className={`text-xs text-white/55 transition-opacity duration-300 motion-reduce:transition-none ${moved ? "opacity-0" : "opacity-100"}`}>
              Drag the bag to move it.
            </p>
          </div>

          {/* inspector */}
          <div className="order-3 md:order-none md:col-start-2 md:row-start-2 border-t md:border-l border-white/10 p-4 flex flex-col gap-5 text-[13px]">
            {selected === "bag" ? (
              <>
                <div className="flex items-baseline justify-between">
                  <span className="font-semibold">Duffel bag</span>
                  <span className={`tabular-nums text-[12px] text-white/55 ${moved ? "" : "invisible"}`} aria-label={`Moved ${bag.x}% across, ${bag.y}% down`}>
                    {bag.x > 0 ? `+${bag.x}` : bag.x}, {bag.y > 0 ? `+${bag.y}` : bag.y}
                  </span>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="flex justify-between text-white/55">
                    Opacity <span className="tabular-nums text-white/85">{bag.opacity}%</span>
                  </span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={bag.opacity}
                    onChange={(e) => setBag({ ...bag, opacity: Number(e.target.value) })}
                    onPointerDown={() => setPast((p) => [...p.slice(-30), bag])}
                    className="accent-[#00ff99]"
                  />
                </label>
                <div className="flex flex-col gap-2">
                  <span className="flex justify-between text-white/55">
                    Colour <span className="text-white/85">{bag.green ? "Green canvas" : "Tan leather"}</span>
                  </span>
                  <div className="flex gap-2.5">
                    {[
                      { green: false, name: "Tan leather", swatch: "#9a5a2e" },
                      { green: true, name: "Green canvas", swatch: "#2f4a35" },
                    ].map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        aria-label={c.name}
                        title={c.name}
                        aria-pressed={bag.green === c.green}
                        onClick={() => bag.green !== c.green && commit({ ...bag, green: c.green })}
                        className={`w-7 h-7 rounded-full ring-offset-2 ring-offset-[#1c1c22] transition-shadow ${
                          bag.green === c.green ? "ring-2 ring-accent" : "ring-1 ring-white/15 hover:ring-white/40"
                        }`}
                        style={{ background: c.swatch }}
                      />
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                <span className="font-semibold">{LAYERS.find((l) => l.key === selected).name}</span>
                <p className="text-white/60 leading-relaxed">
                  {selected === "bg"
                    ? "The scene with the objects lifted out and the gaps filled, so anything above it can move freely."
                    : "Cut out on its own layer. In this demo, only the duffel bag can be edited."}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
      <p className="text-sm text-white/70">
        One photo, split so each object is its own layer. Move, hide or recolour the bag; nothing is left behind.
      </p>
    </div>
  );
}
