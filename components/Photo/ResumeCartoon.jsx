import Image from "next/image";

import { getImage } from "@/content/images";

// Illustrated portrait (hero-2) for the resume header. A plain framed image: it balances the headline on wider
// screens and leads the page on phones, matching where the photo sits on the home page.
const illustration = getImage("hero-2");

const ResumeCartoon = () => (
  <figure className="relative w-[210px] sm:w-[230px] md:w-[260px] lg:w-[300px] xl:w-[340px] aspect-square overflow-hidden rounded-xl xl:rounded-2xl bg-[#232329] border border-white/10">
    <Image
      src={illustration.src}
      alt="Illustration of Julian at his desk, coding"
      fill
      sizes="(min-width: 1280px) 340px, (min-width: 1024px) 300px, (min-width: 768px) 260px, 230px"
      className="object-cover scale-[1.15]"
    />
  </figure>
);

export default ResumeCartoon;
