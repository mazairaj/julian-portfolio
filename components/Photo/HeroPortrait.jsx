import Image from "next/image";

import { getImage } from "@/content/images";

// Editorial portrait (home, layout A): 4:5 rounded frame with the signature on its edge.
// A mint scan line sweeps left and right on its own; the photo turns into the illustrated portrait
// wherever the line has passed (the same idea as the before/after slider in the AI editing case study).
// Mint accent: a hairline frame offset behind the photo, and a soft glow under the frame that travels with the line.
// All motion is CSS (keyframes in globals.css, .portrait-*), so it needs no client JS; reduced motion shows the photo, still.
// Sources come from the image manifest: hero-1 (photo, final) and hero-2 (illustration, interim).
const photo = getImage("hero-1");
const illustration = getImage("hero-2");

const SIZES = "(min-width: 1280px) 300px, (min-width: 768px) 240px, 148px";

const HeroPortrait = () => (
  <figure className="relative w-[136px] sm:w-[148px] md:w-[240px] xl:w-[300px] shrink-0 mb-1.5 md:mb-8 xl:mb-10">
    {/* mint accent: offset hairline frame + travelling glow, both behind the photo */}
    <div aria-hidden="true" className="absolute inset-0 translate-x-1.5 translate-y-1.5 md:translate-x-3 md:translate-y-3 xl:translate-x-4 xl:translate-y-4 rounded-[10px] xl:rounded-xl border border-accent/45" />
    <div aria-hidden="true" className="portrait-line hidden md:block absolute inset-x-0 -bottom-7 h-20 xl:-bottom-8 xl:h-24 pointer-events-none">
      <div className="absolute left-0 bottom-0 h-full w-16 xl:w-28 -translate-x-1/2 rounded-full bg-accent/30 blur-2xl" />
    </div>

    <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] xl:rounded-xl bg-[#232329] border border-white/10">
      <Image
        src={photo.src}
        alt="Julian Mazaira. A scan line passes over the photo and turns it into an illustrated portrait."
        fill
        priority
        sizes={SIZES}
        className="object-cover object-top"
      />
      <div aria-hidden="true" className="portrait-reveal absolute inset-0">
        <Image src={illustration.src} alt="" fill sizes={SIZES} className="object-cover scale-[1.15]" />
      </div>
      {/* the scan line: a 2px mint rule with a soft halo, moving in step with the reveal */}
      <div aria-hidden="true" className="portrait-line absolute inset-0 pointer-events-none">
        <div className="absolute inset-y-0 left-0 w-[2px] -translate-x-1/2 bg-accent shadow-[0_0_12px_2px_rgba(0,255,153,0.55)]" />
      </div>
    </div>

    {/* signature: beside the photo on phones, on its lower-left edge from tablet up */}
    <div className="absolute bottom-0 left-[calc(100%+20px)] w-[124px] sm:w-[140px] h-[30px] sm:h-[34px] md:left-auto md:right-[calc(100%-48px)] md:-bottom-4 md:w-[170px] md:h-[42px] md:bg-primary md:px-3 xl:right-[calc(100%-56px)] xl:w-[190px] xl:h-[46px]">
      <Image src="/assets/white-signature.png" alt="" fill sizes="190px" className="object-contain" />
    </div>
  </figure>
);

export default HeroPortrait;
