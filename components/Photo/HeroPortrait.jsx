import Image from "next/image";

// Editorial portrait (home, layout A): 4:5 rounded rectangle, mint corner arc, signature on the photo edge.
// Interim source: the existing circular LinkedIn crop, scaled so its transparent corners stay outside the frame.
// Replace with the approved P01 master (4:5) when it exists; then drop the scale.
const HeroPortrait = () => {
  return (
    <figure className="relative w-[128px] sm:w-[160px] xl:w-[300px] shrink-0">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] xl:rounded-xl bg-[#232329] border border-white/10">
        <Image
          src="/assets/LinkedInPhotoCircle.png"
          alt="Julian Mazaira"
          fill
          priority
          sizes="(min-width: 1280px) 300px, (min-width: 640px) 160px, 128px"
          className="object-cover scale-[1.3]"
        />
      </div>

      {/* mint corner arc (static) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        className="absolute -right-3 -top-3 w-14 h-14 xl:-right-5 xl:-top-5 xl:w-28 xl:h-28"
        fill="none"
      >
        <path
          d="M 6 6 A 88 88 0 0 1 94 94"
          stroke="#00ff99"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="10 7"
        />
      </svg>

      {/* signature: beside the photo on phones, on its lower-left edge on desktop */}
      <div className="absolute bottom-2 left-[calc(100%+20px)] w-[150px] h-[36px] xl:left-auto xl:right-[calc(100%-56px)] xl:-bottom-4 xl:w-[190px] xl:h-[46px] xl:bg-primary xl:px-3">
        <Image src="/assets/white-signature.png" alt="" fill sizes="190px" className="object-contain" />
      </div>
    </figure>
  );
};

export default HeroPortrait;
