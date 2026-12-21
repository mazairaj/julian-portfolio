import Link from "next/link";
import { BsArrowUpRight } from "react-icons/bs";

import { caseStudies, moreEngineering } from "@/content/work";
import ImageSlot from "@/components/ImageSlot";

// Work index as a story in two chapters: VibeIQ (now) and SmarterD (where I led the frontend).
// The first VibeIQ case study is the flagship. Cover images slot into the cards once they exist.

const chapters = [
  {
    id: "vibeiq",
    company: "VibeIQ",
    years: "2024 — now",
    intro: "Feature and epic owner on a real-time collaborative canvas, then first engineer and tech lead on a new AI team.",
  },
  {
    id: "smarterd",
    company: "SmarterD",
    years: "2017 — 2024",
    intro: "Grew from junior developer to leading the frontend team on a seven-module security platform, working directly with customers.",
  },
];

const Badge = ({ stage }) => (
  <span
    className={`shrink-0 text-[11px] uppercase tracking-[0.08em] px-2 py-px rounded-full border ${
      stage === "Production" ? "border-accent/50 text-accent" : "border-white/35 text-white/80"
    }`}
  >
    {stage}
  </span>
);

const Card = ({ cs, flagship = false }) => (
  <Link
    href={`/work/${cs.slug}`}
    className={`group h-full grid gap-6 bg-[#232329] rounded-xl border border-white/10 hover:border-accent/40 transition-colors ${
      flagship ? "p-6 xl:p-10 xl:grid-cols-[1fr_260px] xl:gap-12" : "p-6 xl:p-8"
    }`}
  >
    <ImageSlot
      id={`work-${Number(cs.num)}`}
      compact={!flagship}
      caption={false}
      className={flagship ? "xl:col-span-2" : ""}
      sizes={flagship ? "(min-width: 1280px) 1100px, 100vw" : "(min-width: 1280px) 540px, 100vw"}
    />
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <span className="eyebrow">
          {cs.category}
          {cs.years ? ` · ${cs.years}` : ""}
        </span>
        <Badge stage={cs.stage} />
      </div>
      <h3 className={`font-bold leading-snug group-hover:text-accent transition-colors ${flagship ? "text-2xl xl:text-[32px] xl:leading-[1.2]" : "text-xl xl:text-[22px]"}`}>
        {cs.title}
      </h3>
      <p className="text-sm xl:text-[15px] text-white/80 leading-relaxed max-w-[64ch]">{cs.oneLine}</p>
      <ul className="flex flex-wrap gap-2 mt-1" aria-label="Technologies">
        {cs.stack.slice(0, flagship ? 4 : 3).map((s) => (
          <li key={s} className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-white/80">{s}</li>
        ))}
      </ul>
      <span className="mt-auto pt-3 flex items-center gap-2 text-sm text-white/60 group-hover:text-accent transition-colors">
        Read case study <BsArrowUpRight aria-hidden="true" />
      </span>
    </div>
    {flagship && (
      <dl className="hidden xl:flex flex-col gap-5 border-l border-white/10 pl-8 self-stretch">
        <span aria-hidden="true" className="chapter-num text-[88px] group-hover:[-webkit-text-stroke-color:#00ff99] transition-all">{cs.num}</span>
        <div>
          <dt className="eyebrow">Role</dt>
          <dd className="text-sm text-white/80 mt-1">{cs.role}</dd>
        </div>
        <div>
          <dt className="eyebrow">Company</dt>
          <dd className="text-sm text-white/80 mt-1">{cs.company}</dd>
        </div>
      </dl>
    )}
  </Link>
);

export default function Work() {
  return (
    <div className="container mx-auto pb-16 xl:pb-24">
      <header className="flex flex-col gap-4 pt-4 pb-10 xl:pt-6 xl:pb-14 max-w-[760px]">
        <p className="eyebrow">Work</p>
        <h1 className="text-[28px] leading-[1.2] xl:text-[44px] xl:leading-[1.12] font-semibold text-balance">
          On every project here, I shaped <span className="text-accent">what we built</span>, made the technical
          decisions and shipped the result.
        </h1>
        <p className="text-white/80 leading-relaxed">
          Five case studies: three from VibeIQ, where I own canvas features and lead a new AI team, and two from
          SmarterD, where I led the frontend team.
        </p>
      </header>

      {chapters.map((ch) => {
        const items = caseStudies.filter((cs) => cs.company === ch.company);
        return (
          <section key={ch.id} aria-labelledby={ch.id} className="py-10 xl:py-14 border-t border-white/10">
            <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-3 mb-6 xl:mb-8">
              <div className="flex items-baseline gap-3">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-accent translate-y-[-3px]" />
                <h2 id={ch.id} className="text-xl xl:text-2xl font-semibold">
                  {ch.company} <span className="text-white/60 font-normal text-base">· {ch.years}</span>
                </h2>
              </div>
              <p className="text-sm text-white/60 max-w-[52ch] xl:text-right">{ch.intro}</p>
            </div>
            <ul className="grid grid-cols-1 xl:grid-cols-2 gap-5 xl:gap-6">
              {items.map((cs, i) => {
                const flagship = ch.id === "vibeiq" && i === 0;
                return (
                  <li key={cs.slug} className={flagship ? "xl:col-span-2" : undefined}>
                    <Card cs={cs} flagship={flagship} />
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      <section aria-labelledby="more-engineering" className="py-10 xl:py-14 border-t border-white/10">
        <div className="flex items-baseline gap-3 mb-6">
          <span aria-hidden="true" className="w-2 h-2 rounded-full bg-white/40 translate-y-[-3px]" />
          <h2 id="more-engineering" className="text-xl xl:text-2xl font-semibold">More engineering</h2>
        </div>
        <ul className="flex flex-col">
          {moreEngineering.map((item) => (
            <li
              key={item.title}
              className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-2 md:gap-8 py-5 border-t border-white/10 first:border-t-0"
            >
              <div className="flex flex-col gap-1">
                <h3 className="text-lg">{item.title}</h3>
                <span className="eyebrow">{item.meta}</span>
              </div>
              <p className="text-white/60 leading-relaxed">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
