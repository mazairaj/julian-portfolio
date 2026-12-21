import Image from "next/image";

import { getImage } from "@/content/images";
import PortraitIllustration from "./PortraitIllustration";

// Editorial portrait (home, layout A): 4:5 rounded frame with the signature on its edge.
// A mint scan line sweeps left and right on its own; the photo turns into the illustrated portrait
// wherever the line has passed (the same idea as the before/after slider in the AI editing case study).
// Mint accent: a hairline frame offset behind the photo, and a soft glow under the frame that travels with the line.
// All motion is CSS (keyframes in globals.css, .portrait-*); it starts only once the illustration has loaded
// (PortraitIllustration sets data-ready on the figure). Reduced motion shows the photo, still.
// Sources come from the image manifest: hero-1 (photo, final) and hero-2 (illustrated portrait, final).
const photo = getImage("hero-1");
const illustration = getImage("hero-2");

const SIZES = "(min-width: 1280px) 400px, (min-width: 1024px) 340px, (min-width: 768px) 280px, 230px";

const HeroPortrait = () => (
  <figure className="hero-portrait relative w-[210px] sm:w-[230px] md:w-[280px] lg:w-[340px] xl:w-[400px] shrink-0 mb-4 md:mb-6">
    {/* mint accent: offset hairline frame + travelling glow, both behind the photo */}
    <div aria-hidden="true" className="absolute inset-0 translate-x-2.5 translate-y-2.5 md:translate-x-3.5 md:translate-y-3.5 xl:translate-x-5 xl:translate-y-5 rounded-xl xl:rounded-2xl border border-accent/45" />
    <div aria-hidden="true" className="portrait-line absolute inset-x-0 -bottom-6 h-16 md:-bottom-8 md:h-24 pointer-events-none">
      <div className="absolute left-0 bottom-0 h-full w-20 md:w-28 xl:w-32 -translate-x-1/2 rounded-full bg-accent/25 blur-2xl" />
    </div>

    <div className="relative aspect-[4/5] overflow-hidden rounded-xl xl:rounded-2xl bg-[#232329] border border-white/10">
      <Image
        src={photo.src}
        alt="Julian Mazaira. A scan line passes over the photo and turns it into an illustrated portrait."
        fill
        priority
        sizes={SIZES}
        className="object-cover object-top"
      />
      <div aria-hidden="true" className="portrait-reveal absolute inset-0">
        <PortraitIllustration src={illustration.src} sizes={SIZES} />
      </div>
      {/* the scan line: a 2px mint rule with a soft halo, moving in step with the reveal */}
      <div aria-hidden="true" className="portrait-line absolute inset-0 pointer-events-none">
        <div className="absolute inset-y-0 left-0 w-[2px] -translate-x-1/2 bg-accent shadow-[0_0_12px_2px_rgba(0,255,153,0.55)]" />
      </div>
    </div>

    {/* signature on the photo's lower-right corner, away from the text column */}
    <div className="absolute -right-3 -bottom-4 w-[140px] h-[34px] md:-right-4 md:-bottom-5 md:w-[170px] md:h-[42px] xl:w-[200px] xl:h-[48px] bg-primary px-3">
      <Image src="/assets/white-signature.png" alt="" fill sizes="190px" className="object-contain" />
    </div>
  </figure>
);

export default HeroPortrait;
