import Image from "next/image";

import { Panel } from "./Work1Figures";

// work-1-d: a multi-object scene, one of the kinds of job the model comparison covered. Several product images and
// one prompt go in; one campaign photo comes out. All images are generated and fictional.
const W1 = "/assets/images/work-1";
const PRODUCTS = [
  { key: "jacket", label: "Field jacket" },
  { key: "sweater", label: "Knit sweater" },
  { key: "chinos", label: "Chinos" },
  { key: "boots", label: "Boots" },
  { key: "duffel", label: "Duffel" },
];

const Arrow = () => (
  <span aria-hidden="true" className="grid place-items-center text-accent">
    <svg viewBox="0 0 24 24" className="w-6 h-6 rotate-90 md:rotate-0">
      <path d="M4 12h15m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

export default function Work1Scene({ alt }) {
  return (
    <Panel alt={alt}>
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.5fr)_auto_minmax(0,1fr)] items-center gap-4 md:gap-6">
        {/* inputs: product images, then the prompt */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <span className="text-xs text-white/60">5 product images</span>
            <ul className="grid grid-cols-5 gap-2">
              {PRODUCTS.map((p) => (
                <li key={p.key} className="relative aspect-square overflow-hidden rounded-md border border-white/10 bg-[#d9d5cf]">
                  <Image src={`${W1}/product-${p.key}.jpg`} alt="" fill sizes="(min-width: 768px) 96px, 18vw" className="object-cover" />
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs text-white/60">One prompt</span>
            <p className="rounded-lg border border-accent/50 bg-[#232329] p-4 text-sm leading-relaxed text-white">
              “Dress the model in these five pieces. He leans on a cream off-road car by an ivy-covered wall, with a
              black labrador beside him and the duffel at his feet. Late-afternoon light.”
            </p>
          </div>
        </div>

        <Arrow />

        {/* output */}
        <div className="flex flex-col gap-2">
          <span className="text-xs text-white/60">One campaign photo</span>
          <div className="relative aspect-[4/5] w-full max-w-[260px] overflow-hidden rounded-lg border border-white/10 bg-[#232329]">
            <Image src={`${W1}/photo.jpg`} alt="" fill sizes="(min-width: 768px) 260px, 70vw" className="object-cover" />
          </div>
        </div>
      </div>
    </Panel>
  );
}
