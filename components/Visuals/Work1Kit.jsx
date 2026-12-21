import Image from "next/image";

// Shared by the work-1 demos. Crops a full 4:5 frame (photo or full-frame layer) to one object's box, centred in a
// square, so a layer thumbnail or a board reference card shows just that object. box is in % of the frame.
// Visible "generated" label over the work-1 photo on the Home and Work cards (audit I-02).
export const FictionBadge = ({ className = "" }) => (
  <span
    aria-hidden="true"
    className={`absolute z-10 rounded-full bg-[#1c1c22]/80 text-white/85 leading-none whitespace-nowrap pointer-events-none ${className}`}
  >
    Generated, fictional photo
  </span>
);

export const Crop = ({ src, box, pad = 0.9, className = "", checker = true }) => {
  const k = (100 / Math.max(box.w / 100, (box.h / 100) * 1.25)) * pad;
  const bw = (box.w / 100) * k;
  const bh = (box.h / 100) * 1.25 * k;
  return (
    <span
      className={`relative block shrink-0 overflow-hidden rounded-md border border-white/10 ${
        checker ? "bg-[repeating-conic-gradient(#2c2c33_0_25%,#232329_0_50%)] [background-size:8px_8px]" : "bg-[#232329]"
      } ${className}`}
    >
      <span
        className="absolute block"
        style={{
          width: `${k}%`,
          height: `${1.25 * k}%`,
          left: `${(100 - bw) / 2 - (box.x / 100) * k}%`,
          top: `${(100 - bh) / 2 - (box.y / 100) * 1.25 * k}%`,
        }}
      >
        <Image src={src} alt="" fill sizes="160px" className="object-cover" />
      </span>
    </span>
  );
};
