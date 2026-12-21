import Link from "next/link";
import { notFound } from "next/navigation";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

import { caseStudies, getCaseStudy } from "@/content/work";
import { figuresFor } from "@/content/images";
import ImageSlot from "@/components/ImageSlot";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export function generateMetadata({ params }) {
  const cs = getCaseStudy(params.slug);
  if (!cs) return {};
  return {
    title: { absolute: `${cs.title} | Julian Builds` },
    description: cs.oneLine,
    openGraph: { title: `${cs.title} | Julian Builds`, description: cs.oneLine, url: `/work/${cs.slug}` },
  };
}

const slugify = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// One chapter of the story: outlined chapter number + heading on the left, prose on the right.
const Section = ({ section, n, figures = [] }) => (
  <section
    id={slugify(section.heading)}
    aria-labelledby={`${slugify(section.heading)}-h`}
    className="scroll-mt-28 grid grid-cols-1 md:grid-cols-[64px_1fr] gap-2 md:gap-6 py-10 border-t border-white/10"
  >
    <span aria-hidden="true" className="chapter-num text-3xl md:text-4xl">{String(n).padStart(2, "0")}</span>
    <div className="flex flex-col gap-4 min-w-0">
      <div className="flex flex-col gap-4 max-w-[68ch]">
        <h2 id={`${slugify(section.heading)}-h`} className="text-xl xl:text-2xl font-semibold leading-snug">
          {section.heading}
        </h2>
        <div className="flex flex-col gap-4 text-white/80 leading-relaxed">
          {section.body?.map((p, i) => <p key={i}>{p}</p>)}
          {section.list && (
            <ul className="flex flex-col gap-2">
              {section.list.map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[10px] w-[6px] h-[6px] shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {/* figures take the whole chapter column; text keeps its reading measure */}
      {figures.map((f) => (
        <ImageSlot key={f.id} id={f.id} className="mt-4" />
      ))}
    </div>
  </section>
);

const TLDR_LABELS = ["Problem", "What I did", "Result"];

export default function CaseStudy({ params }) {
  const cs = getCaseStudy(params.slug);
  if (!cs) notFound();
  const index = caseStudies.indexOf(cs);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const figures = figuresFor(cs.slug);

  return (
    <article className="pb-16 xl:pb-24">
      <div className="container mx-auto">
        <Link href="/work" className="inline-flex items-center gap-2 min-h-[32px] text-sm text-white/60 hover:text-accent transition-colors">
          <BsArrowLeft aria-hidden="true" /> All work
        </Link>

        {/* title block */}
        <header className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 items-end pt-6 pb-8 xl:pb-10">
          <div className="xl:col-span-9 flex flex-col gap-5">
            <p className="eyebrow">
              Case study {cs.num} · {cs.category} · {cs.company}
            </p>
            <h1 className="text-[30px] leading-[1.15] xl:text-[52px] xl:leading-[1.08] font-semibold max-w-[20ch]">{cs.title}</h1>
            <p className="text-white/80 leading-relaxed max-w-[64ch] xl:text-lg">{cs.oneLine}</p>
          </div>
          <span aria-hidden="true" className="hidden xl:block xl:col-span-3 justify-self-end chapter-num text-[180px]">
            {cs.num}
          </span>
        </header>

        {/* facts strip */}
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-white/10 text-sm">
          <div className="flex flex-col gap-1">
            <dt className="eyebrow">Role</dt>
            <dd className="text-white/90">{cs.role}</dd>
          </div>
          {cs.years && (
            <div className="flex flex-col gap-1">
              <dt className="eyebrow">When</dt>
              <dd className="text-white/90">{cs.years}</dd>
            </div>
          )}
          <div className="flex flex-col gap-1">
            <dt className="eyebrow">Stage</dt>
            <dd className="text-accent">{cs.stage}</dd>
          </div>
          <div className="flex flex-col gap-1 col-span-2 md:col-span-1">
            <dt className="eyebrow">Stack</dt>
            <dd className="text-white/90">{cs.stack.slice(0, 3).join(", ")}</dd>
          </div>
        </dl>

        {/* in short */}
        <section aria-labelledby="tldr" className="py-8 xl:py-10">
          <h2 id="tldr" className="sr-only">In short</h2>
          <ol className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8">
            {cs.tldr.map((line, i) => (
              <li key={i} className="flex flex-col gap-3 pt-4 border-t-2 border-accent/70">
                <span className="eyebrow text-accent">{TLDR_LABELS[i]}</span>
                <p className="text-white/90 leading-relaxed">{line}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* the cover follows the summary, so role, contribution and outcome are read in the first screen */}
        <ImageSlot id={`work-${Number(cs.num)}`} className="mb-6 xl:mb-10" sizes="(min-width: 1280px) 1200px, 100vw" />

        {/* story with a sticky chapter index on wide screens */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
          <nav aria-label="Chapters" className="hidden xl:block xl:col-span-3">
            <ol className="sticky top-28 flex flex-col gap-1 pt-10 text-sm">
              {cs.sections.map((section, i) => (
                <li key={section.heading}>
                  <a
                    href={`#${slugify(section.heading)}`}
                    className="flex gap-3 py-1 text-white/60 hover:text-accent transition-colors"
                  >
                    <span className="tabular-nums text-white/50">{String(i + 1).padStart(2, "0")}</span>
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="xl:col-span-9 flex flex-col">
            {cs.sections.map((section, i) => (
              <Section
                key={section.heading}
                section={section}
                n={i + 1}
                figures={figures.filter((f) => f.section === section.heading)}
              />
            ))}
            {/* a provenance footnote, not a chapter: kept out of the chapter index */}
            {cs.note && (
              <p className="mt-10 pt-6 border-t border-white/10 text-sm text-white/60 leading-relaxed max-w-[68ch]">
                {cs.note}
              </p>
            )}
          </div>
        </div>

        <Link
          href={`/work/${next.slug}`}
          className="group mt-10 flex items-center justify-between gap-6 bg-[#232329] rounded-xl p-6 xl:p-10 border border-white/10 hover:border-accent/40 transition-colors"
        >
          <div className="flex items-center gap-6">
            <span aria-hidden="true" className="hidden md:block chapter-num text-6xl group-hover:[-webkit-text-stroke-color:#00ff99]">{next.num}</span>
            <div className="flex flex-col gap-2">
              <span className="eyebrow">Next case study</span>
              <span className="text-xl xl:text-2xl font-bold group-hover:text-accent transition-colors">{next.title}</span>
            </div>
          </div>
          <BsArrowRight aria-hidden="true" className="text-3xl text-accent shrink-0" />
        </Link>
      </div>
    </article>
  );
}
