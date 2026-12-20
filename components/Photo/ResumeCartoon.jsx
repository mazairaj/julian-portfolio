import Image from "next/image";

import { getImage } from "@/content/images";

// Illustrated portrait (hero-2) for the resume header, in the same visual language as the home portrait:
// a mint hairline frame offset behind it, and a slow mint scan line that sweeps down the frame like a screen refresh,
// with the illustration floating gently. CSS only (.cartoon-* in globals.css); still under reduced motion.
const illustration = getImage("hero-2");

const ResumeCartoon = ({ className = "" }) => (
  <figure className={`relative w-[200px] xl:w-[240px] cartoon-float ${className}`}>
    <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-xl border border-accent/45" />
    <div className="relative aspect-square overflow-hidden rounded-xl bg-[#232329] border border-white/10">
      <Image
        src={illustration.src}
        alt="Illustration of Julian at his desk, coding"
        fill
        sizes="240px"
        className="object-cover scale-[1.15]"
      />
      <div aria-hidden="true" className="cartoon-scan absolute inset-0 pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-[2px] -translate-y-1/2 bg-accent shadow-[0_0_14px_3px_rgba(0,255,153,0.5)]" />
        <div className="absolute inset-x-0 bottom-full h-16 bg-gradient-to-t from-accent/15 to-transparent" />
      </div>
    </div>
  </figure>
);

export default ResumeCartoon;
