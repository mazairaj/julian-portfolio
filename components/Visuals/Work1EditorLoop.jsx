import Image from "next/image";

import { Crop, FictionBadge } from "./Work1Kit";

// work-1 on the home card: the layers editor from the case study, playing itself. A pointer selects the dog and
// removes it, selects the bag, picks green canvas, drags the bag, then presses Reset and everything comes back.
// Pure CSS animation (globals.css, "w1e-"), no client JS. Everything is placed in container units (cqw) so the
// pointer lands on the same spots at any width. Phones drop the side panel and the pointer and keep the photo with a
// colour pill over its top. The base is the photo with the bag and the dog removed (G9), so both can lift away.
// Generated, fictional images.
const W1 = "/assets/images/work-1";
const SIZES = "(min-width: 1280px) 300px, (min-width: 640px) 40vw, 90vw";

const BOX = {
  bag: { x: 60, y: 72.1, w: 27.8, h: 22.9 },
  dog: { x: 6, y: 58.6, w: 34.1, h: 32.5 },
  person: { x: 42.5, y: 17.4, w: 34.9, h: 73 },
  bg: { x: 0, y: 0, w: 100, h: 100 },
};

// Layer rows; `row` and `thumb` hold the animation classes for that row's highlight and thumbnail.
const LAYERS = [
  { key: "bag", name: "Duffel bag", row: "w1e-row-bag" },
  { key: "dog", name: "Dog", src: `${W1}/layer-dog.png`, row: "w1e-row-dog", thumb: "w1e-dog-dim" },
  { key: "person", name: "Model", src: `${W1}/layer-person.png` },
  { key: "bg", name: "Background", src: `${W1}/plate-no-dog.jpg`, note: "filled in" },
];

const Swatch = ({ color, ring, className = "relative" }) => (
  <span className={`block rounded-full ${className}`} style={{ background: color }}>
    <span className="absolute -inset-[0.5cqw] rounded-full ring-1 ring-white/15" />
    <span className={`${ring} absolute -inset-[0.5cqw] rounded-full ring-2 ring-accent`} />
  </span>
);

const Eye = ({ className }) => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
    <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z" />
    <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z" />
  </svg>
);

const EyeOff = ({ className }) => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
    <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z" />
    <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z" />
    <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z" />
  </svg>
);

const Label = ({ children, className = "" }) => <span className={`absolute text-[1.3cqw] text-white/55 ${className}`}>{children}</span>;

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
        <Image src={`${W1}/plate-no-dog.jpg`} alt="" fill sizes={SIZES} className="object-cover" />
        <div className="w1e-dog absolute inset-0">
          <Image src={`${W1}/layer-dog.png`} alt="" fill sizes={SIZES} className="object-cover" />
        </div>
        <div className="w1e-dog-sel absolute inset-0">
          <Image src={`${W1}/sel-dog.png`} alt="" fill sizes={SIZES} className="object-cover" />
        </div>
        <div className="w1e-bag absolute inset-0">
          <Image src={`${W1}/layer-bag.png`} alt="" fill sizes={SIZES} className="object-cover" />
          <div className="w1e-green absolute inset-0">
            <Image src={`${W1}/layer-bag-green.png`} alt="" fill sizes={SIZES} className="object-cover" />
          </div>
          <span
            className="w1e-bag-sel absolute border border-accent"
            style={{ left: `${BOX.bag.x}%`, top: `${BOX.bag.y}%`, width: `${BOX.bag.w}%`, height: `${BOX.bag.h}%` }}
          >
            {["-left-[0.5cqw] -top-[0.5cqw]", "-right-[0.5cqw] -top-[0.5cqw]", "-left-[0.5cqw] -bottom-[0.5cqw]", "-right-[0.5cqw] -bottom-[0.5cqw]"].map((p) => (
              <span key={p} className={`absolute ${p} w-[1.6cqw] h-[1.6cqw] sm:w-[0.9cqw] sm:h-[0.9cqw] bg-[#1c1c22] border border-accent`} />
            ))}
          </span>
        </div>
        <FictionBadge className="right-[3cqw] top-[4.6cqw] px-[2.2cqw] py-[1.1cqw] text-[2.6cqw] sm:right-auto sm:top-auto sm:left-[0.8cqw] sm:bottom-[0.8cqw] sm:px-[0.8cqw] sm:py-[0.4cqw] sm:text-[1.05cqw]" />
      </div>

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
        <Label className="top-[2.2cqw] left-[2.2cqw] !text-white/45">Layers</Label>
        {LAYERS.map((l, i) => (
          <div
            key={l.key}
            className="absolute left-[1.4cqw] right-[1.4cqw] h-[4.8cqw] flex items-center gap-[1.2cqw] rounded-[0.8cqw] px-[0.8cqw]"
            style={{ top: `${5 + i * 5.4}cqw` }}
          >
            {l.row && <span className={`${l.row} absolute inset-0 rounded-[0.8cqw] bg-white/[0.07]`} />}
            {l.key === "bag" ? (
              <span className="relative block w-[3.4cqw] h-[3.4cqw] shrink-0">
                <Crop src={`${W1}/layer-bag.png`} box={BOX.bag} className="w-full h-full" />
                <span className="w1e-green absolute inset-0">
                  <Crop src={`${W1}/layer-bag-green.png`} box={BOX.bag} className="w-full h-full" />
                </span>
              </span>
            ) : (
              <span className={`relative ${l.thumb ?? ""}`}>
                <Crop src={l.src} box={BOX[l.key]} className="w-[3.4cqw] h-[3.4cqw]" />
              </span>
            )}
            <span className={`relative flex flex-col ${l.thumb ?? ""}`}>
              <span className="text-[1.45cqw] text-white/85">{l.name}</span>
              {l.note && <span className="text-[1.1cqw] text-white/45">{l.note}</span>}
            </span>
            {(l.key === "bag" || l.key === "dog") && (
              <span className="relative ml-auto w-[1.7cqw] h-[1.7cqw]">
                <Eye className={`absolute inset-0 fill-white/60 ${l.key === "dog" ? "w1e-eye-on" : ""}`} />
                {l.key === "dog" && <EyeOff className="w1e-eye-off absolute inset-0 fill-white/60" />}
              </span>
            )}
          </div>
        ))}

        <div className="absolute left-0 right-0 top-[27.5cqw] border-t border-white/10" />

        {/* inspector: nothing selected */}
        <div className="w1e-p-none absolute inset-x-0 top-[27.5cqw] bottom-0">
          <span className="absolute top-[3cqw] left-[2.2cqw] right-[2.2cqw] text-[1.3cqw] text-white/45 leading-snug">Select a layer to edit it.</span>
        </div>

        {/* inspector: dog */}
        <div className="w1e-p-dog absolute inset-x-0 top-[27.5cqw] bottom-0">
          <span className="absolute top-[2.5cqw] left-[2.2cqw] text-[1.45cqw] font-semibold">Dog</span>
          <span className="absolute top-[5.4cqw] left-[2.2cqw] right-[2.2cqw] text-[1.25cqw] text-white/55 leading-snug">
            Cut out on its own layer.
          </span>
          <span className="absolute top-[8.8cqw] left-[2.2cqw] w-[12cqw] h-[3cqw] grid place-items-center rounded-[0.6cqw] border border-white/15 text-[1.3cqw] text-white/85">
            Remove
          </span>
        </div>

        {/* inspector: bag */}
        <div className="w1e-p-bag absolute inset-x-0 top-[27.5cqw] bottom-0">
          <span className="absolute top-[2.5cqw] left-[2.2cqw] text-[1.45cqw] font-semibold">Duffel bag</span>
          <span className="w1e-readout absolute top-[2.7cqw] right-[2.2cqw] text-[1.25cqw] tabular-nums text-white/45">−21, −6</span>
          <Label className="top-[7.1cqw] left-[2.2cqw]">Opacity</Label>
          <span className="absolute top-[7.1cqw] right-[2.2cqw] text-[1.3cqw] text-white/85">100%</span>
          <span className="absolute top-[10.9cqw] left-[2.2cqw] right-[2.2cqw] h-[0.6cqw] rounded-full bg-accent" />
          <span className="absolute top-[10.2cqw] right-[2cqw] w-[2cqw] h-[2cqw] rounded-full bg-accent" />
          <Label className="top-[14.7cqw] left-[2.2cqw]">Color</Label>
          <span className="absolute top-[14.7cqw] right-[2.2cqw] text-[1.3cqw] text-white/85">
            <span className="w1e-label-tan absolute right-0 whitespace-nowrap">Tan leather</span>
            <span className="w1e-label-green whitespace-nowrap">Green canvas</span>
          </span>
          <Swatch color="#9a5a2e" ring="w1e-ring-tan" className="absolute top-[18cqw] left-[2cqw] w-[3.4cqw] h-[3.4cqw]" />
          <Swatch color="#2f4a35" ring="w1e-ring-green" className="absolute top-[18cqw] left-[6.6cqw] w-[3.4cqw] h-[3.4cqw]" />
        </div>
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
