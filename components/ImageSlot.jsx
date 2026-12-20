import Image from "next/image";

import { getImage, SHOW_IMAGE_SLOTS } from "@/content/images";
import { VISUALS } from "@/components/Visuals";

const ROUTE_LABEL = {
  photo: "Real photo",
  code: "Built in code",
  higgsfield: "Higgsfield",
  "higgsfield+code": "Higgsfield + code",
  capture: "Demo capture",
};

const orientation = (ratio) => {
  const [w, h] = ratio.split("/").map(Number);
  return w === h ? "square" : w > h ? "landscape" : "portrait";
};

// Placeholder drawn at the slot's real aspect ratio, labelled with its manifest ID and spec.
export const SlotPlaceholder = ({ img, compact = false, className = "" }) => (
  <div
    className={`relative w-full overflow-hidden rounded-lg border border-dashed border-accent/40 bg-[repeating-linear-gradient(135deg,#26262c_0_10px,#232329_10px_20px)] ${className}`}
    style={{ aspectRatio: img.ratio }}
    role="img"
    aria-label={`Placeholder ${img.id}: ${img.title}`}
  >
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 p-3 text-center">
      <span className="font-semibold text-accent text-sm">{img.id}</span>
      {!compact && <span className="text-xs text-white/80 max-w-[40ch]">{img.title}</span>}
      <span className="text-[11px] text-white/60">
        {img.ratio.replace("/", ":")} {orientation(img.ratio)} · {img.master}
      </span>
      {!compact && <span className="text-[11px] text-white/40">{ROUTE_LABEL[img.route]}</span>}
    </div>
  </div>
);

// Renders the image once it exists; until then a labelled placeholder on preview builds, nothing in production.
const ImageSlot = ({ id, compact = false, className = "", sizes = "(min-width: 1280px) 900px, 100vw", caption = true }) => {
  const img = getImage(id);
  if (!img) return null;

  const Visual = VISUALS[id];
  if (Visual && img.status === "done") {
    return (
      <figure className={className}>
        <Visual alt={img.alt ?? img.title} compact={compact} />
        {caption && img.label && <figcaption className="mt-2 text-xs text-white/60">{img.label}</figcaption>}
      </figure>
    );
  }

  if (img.src && img.status === "done") {
    return (
      <figure className={className}>
        <div className="relative w-full overflow-hidden rounded-lg" style={{ aspectRatio: img.ratio }}>
          <Image src={img.src} alt={img.alt ?? img.title} fill sizes={sizes} className="object-cover" />
        </div>
        {caption && img.label && <figcaption className="mt-2 text-xs text-white/60">{img.label}</figcaption>}
      </figure>
    );
  }

  if (!SHOW_IMAGE_SLOTS) return null;
  return <SlotPlaceholder img={img} compact={compact} className={className} />;
};

export default ImageSlot;
