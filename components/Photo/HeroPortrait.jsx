"use client";

import { useState } from "react";
import Image from "next/image";

import { getImage } from "@/content/images";

// Editorial portrait (home, layout A): 4:5 rounded rectangle, mint corner arc, signature on the photo edge,
// and a Photo / Illustrated toggle that cross-fades to the illustrated portrait (hero-2).
// Sources come from the image manifest: hero-1 (photo) and hero-2 (illustration). Both are interim for now.
const photo = getImage("hero-1");
const illustration = getImage("hero-2");

const HeroPortrait = () => {
  const [view, setView] = useState("photo");
  const illustrated = view === "illustrated";

  return (
    <figure className="relative w-[128px] sm:w-[160px] xl:w-[300px] shrink-0 xl:mb-16">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] xl:rounded-xl bg-[#232329] border border-white/10">
        <Image
          src={photo.src}
          alt={illustrated ? "" : "Julian Mazaira"}
          aria-hidden={illustrated}
          fill
          priority
          sizes="(min-width: 1280px) 300px, (min-width: 640px) 160px, 128px"
          className={`object-cover scale-[1.3] transition-opacity duration-500 motion-reduce:transition-none ${illustrated ? "opacity-0" : "opacity-100"}`}
        />
        <Image
          src={illustration.src}
          alt={illustrated ? "Illustration of Julian at his desk, coding" : ""}
          aria-hidden={!illustrated}
          fill
          sizes="(min-width: 1280px) 300px, (min-width: 640px) 160px, 128px"
          className={`object-cover scale-[1.15] transition-opacity duration-500 motion-reduce:transition-none ${illustrated ? "opacity-100" : "opacity-0"}`}
        />
      </div>

      {/* mint corner arc (static) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        className="absolute -right-3 -top-3 w-14 h-14 xl:-right-5 xl:-top-5 xl:w-28 xl:h-28 pointer-events-none"
        fill="none"
      >
        <path d="M 6 6 A 88 88 0 0 1 94 94" stroke="#00ff99" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="10 7" />
      </svg>

      {/* signature: beside the photo on phones, on its lower-left edge on desktop */}
      <div className="absolute bottom-2 left-[calc(100%+20px)] w-[150px] h-[36px] xl:left-auto xl:right-[calc(100%-56px)] xl:-bottom-4 xl:w-[190px] xl:h-[46px] xl:bg-primary xl:px-3">
        <Image src="/assets/white-signature.png" alt="" fill sizes="190px" className="object-contain" />
      </div>

      {/* view toggle: beside the photo on phones, under it on desktop */}
      <div className="absolute top-1 left-[calc(100%+20px)] xl:top-[calc(100%+28px)] xl:left-auto xl:right-0">
      <div
        role="group"
        aria-label="Portrait style"
        className="inline-flex rounded-full border border-white/20 p-[3px] text-[11px] xl:text-xs"
      >
        {[
          ["photo", "Photo"],
          ["illustrated", "Illustrated"],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={view === value}
            onClick={() => setView(value)}
            className={`rounded-full px-3 min-h-[28px] transition-colors ${
              view === value ? "bg-accent text-primary font-semibold" : "text-white/80 hover:text-accent"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      </div>
    </figure>
  );
};

export default HeroPortrait;
