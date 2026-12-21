"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// Illustrated portrait (hero-2) for the resume header. A plain framed image: it balances the headline on wider
// screens and leads the page on phones, matching where the photo sits on the home page.
// The earlier desk illustration; the front-facing illustrated portrait (hero-2) is used on the home page.
// An 8 s ambient loop built from the still (coding on screen, drifting stars, rising steam) fades in once it plays; the still stays
// the base and is all that shows under prefers-reduced-motion, before hydration and if the video can't play.
const illustration = { src: "/assets/images/hero-2-interim.png" };
const loop = {
  mp4: "/assets/videos/resume-desk-loop.mp4",
  webm: "/assets/videos/resume-desk-loop.webm",
};

const ResumeCartoon = () => {
  const [motionOk, setMotionOk] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionOk(!query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <figure className="relative w-[210px] sm:w-[230px] md:w-[260px] lg:w-[300px] xl:w-[340px] aspect-square overflow-hidden rounded-xl xl:rounded-2xl bg-[#232329] border border-accent/25 shadow-[0_0_48px_-10px_rgba(0,255,153,0.35)]">
      <Image
        src={illustration.src}
        alt="Illustration of Julian at his desk, coding"
        fill
        priority
        sizes="(min-width: 1280px) 340px, (min-width: 1024px) 300px, (min-width: 768px) 260px, 230px"
        className="object-cover scale-[1.15]"
      />
      {motionOk && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={illustration.src}
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover scale-[1.15] motion-reduce:hidden pointer-events-none transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`}
        >
          <source src={loop.webm} type="video/webm" />
          <source src={loop.mp4} type="video/mp4" />
        </video>
      )}
    </figure>
  );
};

export default ResumeCartoon;
