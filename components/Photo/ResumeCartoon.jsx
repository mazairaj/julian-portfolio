import Image from "next/image";

import { getImage } from "@/content/images";

// Illustrated portrait (hero-2) for the resume header, as a still: the same artwork the home page reveals with the
// scan line, so both pages show one consistent likeness. A plain framed image: it balances the headline on wider
// screens and leads the page on phones, matching where the photo sits on the home page.
const illustration = getImage("hero-2");

const ResumeCartoon = () => (
  <figure className="relative w-[210px] sm:w-[230px] md:w-[260px] lg:w-[300px] xl:w-[340px] aspect-[4/5] overflow-hidden rounded-xl xl:rounded-2xl bg-[#232329] border border-white/10">
    <Image
      src={illustration.src}
      alt="Illustrated portrait of Julian Mazaira"
      fill
      sizes="(min-width: 1280px) 340px, (min-width: 1024px) 300px, (min-width: 768px) 260px, 230px"
      className="object-cover object-top"
    />
  </figure>
);

export default ResumeCartoon;
