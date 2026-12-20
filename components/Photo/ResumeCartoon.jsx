import Image from "next/image";

import { getImage } from "@/content/images";

// Illustrated portrait (hero-2) for the resume header. A plain framed image: it balances the headline on wider
// screens and leads the page on phones, matching where the photo sits on the home page.
const illustration = getImage("hero-2");

const ResumeCartoon = () => (
  <figure className="relative w-[136px] sm:w-[160px] md:w-[220px] xl:w-[260px] aspect-square overflow-hidden rounded-[10px] xl:rounded-xl bg-[#232329] border border-white/10">
    <Image
      src={illustration.src}
      alt="Illustration of Julian at his desk, coding"
      fill
      sizes="(min-width: 1280px) 260px, (min-width: 768px) 220px, 160px"
      className="object-cover scale-[1.15]"
    />
  </figure>
);

export default ResumeCartoon;
