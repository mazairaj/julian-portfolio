import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { images, SHOW_IMAGE_SLOTS } from "@/content/images";
import { SlotPlaceholder } from "@/components/ImageSlot";
import { VISUALS } from "@/components/Visuals";

// Image plan board: every planned image with its ID, spec and where it goes.
// Exists in development and on Vercel preview builds only; julianbuilds.com returns 404.
export const metadata = {
  title: "Image plan",
  robots: { index: false, follow: false },
};

const GROUPS = [
  { name: "Home", test: (i) => i.page === "/" || i.id.startsWith("og-") },
  { name: "Case-study covers", test: (i) => /^work-\d$/.test(i.id) },
  { name: "AI image editing (work-1)", test: (i) => i.id.startsWith("work-1-") },
  { name: "Canvas sync (work-2)", test: (i) => i.id.startsWith("work-2-") },
  { name: "Canvas rendering (work-3)", test: (i) => i.id.startsWith("work-3-") },
  { name: "Workflow automation (work-4)", test: (i) => i.id.startsWith("work-4-") },
  { name: "Security platform (work-5)", test: (i) => i.id.startsWith("work-5-") },
  { name: "About (planned page)", test: (i) => i.id.startsWith("about-") },
];

const STATUS = {
  planned: "border-white/30 text-white/70",
  interim: "border-amber-300/60 text-amber-200",
  done: "border-accent/60 text-accent",
};

const Row = ({ k, v }) => (
  <div className="grid grid-cols-[84px_1fr] gap-2">
    <dt className="text-white/40">{k}</dt>
    <dd className="text-white/80">{v}</dd>
  </div>
);

export default function ImagePlan() {
  if (!SHOW_IMAGE_SLOTS) notFound();
  const counts = images.reduce((acc, i) => ({ ...acc, [i.route]: (acc[i.route] ?? 0) + 1 }), {});

  return (
    <div className="container mx-auto pb-24">
      <header className="flex flex-col gap-4 pt-4 pb-10 max-w-[820px]">
        <p className="eyebrow">Preview only · not on julianbuilds.com</p>
        <h1 className="text-[28px] xl:text-[44px] leading-[1.15] font-semibold">Image plan</h1>
        <p className="text-white/80 leading-relaxed">
          Every image the site will use, by ID. Each card shows the slot at its real aspect ratio, the master size to
          produce, how it gets made and the label it will carry. The same placeholders appear in place on the pages of
          this preview.
        </p>
        <p className="text-sm text-white/60">
          {images.length} images: {counts.code ?? 0} built in code, {counts.photo ?? 0} real photos,{" "}
          {(counts.higgsfield ?? 0) + (counts["higgsfield+code"] ?? 0)} Higgsfield, {counts.capture ?? 0} demo capture.
        </p>
      </header>

      {GROUPS.map((g) => {
        const items = images.filter(g.test);
        if (!items.length) return null;
        return (
          <section key={g.name} aria-labelledby={g.name} className="py-10 border-t border-white/10">
            <h2 id={g.name} className="text-xl font-semibold mb-6">{g.name}</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {items.map((img) => (
                <li key={img.id} className="flex flex-col gap-4 bg-[#232329] rounded-xl p-5 border border-white/10">
                  {VISUALS[img.id] && img.status === "done" ? (
                    <div className="relative">
                      {(() => { const V = VISUALS[img.id]; return <V alt={img.alt ?? img.title} compact />; })()}
                      <span className="absolute left-2 top-2 text-[11px] font-semibold bg-primary/90 text-accent px-2 py-0.5 rounded">{img.id}</span>
                    </div>
                  ) : img.src ? (
                    <div className="relative w-full overflow-hidden rounded-lg bg-[#1c1c22]" style={{ aspectRatio: img.ratio }}>
                      <Image src={img.src} alt={img.title} fill sizes="400px" className="object-cover" />
                      <span className="absolute left-2 top-2 text-[11px] font-semibold bg-primary/90 text-accent px-2 py-0.5 rounded">{img.id}</span>
                    </div>
                  ) : (
                    <SlotPlaceholder img={img} />
                  )}
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-semibold leading-snug">{img.title}</h3>
                    <span className={`shrink-0 text-[10px] uppercase tracking-[0.08em] px-2 py-px rounded-full border ${STATUS[img.status]}`}>
                      {img.status}
                    </span>
                  </div>
                  <dl className="flex flex-col gap-1 text-xs">
                    <Row k="Where" v={img.page.startsWith("/") && !img.page.includes("(") ? <Link className="underline hover:text-accent" href={img.page}>{img.page}</Link> : img.page} />
                    <Row k="Slot" v={img.slot} />
                    <Row k="Size" v={`${img.master} · ${img.ratio.replace("/", ":")} · shown ${img.display}`} />
                    <Row k="Made by" v={img.route} />
                    {img.label && <Row k="Label" v={img.label} />}
                    {img.legacy && <Row k="Old ID" v={img.legacy} />}
                  </dl>
                  <p className="text-xs text-white/60 leading-relaxed">{img.note}</p>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
