import Image from "next/image";

// Illustrated portrait (hero-2) for the resume header. A plain framed image: it balances the headline on wider
// screens and leads the page on phones, matching where the photo sits on the home page.
// The earlier desk illustration; the front-facing illustrated portrait (hero-2) is used on the home page.
const illustration = { src: "/assets/images/hero-2-interim.png" };

const ResumeCartoon = () => (
  <figure className="relative w-[210px] sm:w-[230px] md:w-[260px] lg:w-[300px] xl:w-[340px] aspect-square overflow-hidden rounded-xl xl:rounded-2xl bg-[#232329] border border-accent/25 shadow-[0_0_48px_-10px_rgba(0,255,153,0.35)]">
    <Image
      src={illustration.src}
      alt="Illustration of Julian at his desk, coding"
      fill
      priority
      sizes="(min-width: 1280px) 340px, (min-width: 1024px) 300px, (min-width: 768px) 260px, 230px"
      className="object-cover scale-[1.15]"
    />
  </figure>
);

export default ResumeCartoon;
