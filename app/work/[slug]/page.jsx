import Link from "next/link";
import { notFound } from "next/navigation";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

import { caseStudies, getCaseStudy } from "@/content/work";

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

const Section = ({ section }) => (
  <section className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-3 lg:gap-10 py-8 border-t border-white/10">
    <h2 className="text-lg text-accent">{section.heading}</h2>
    <div className="flex flex-col gap-4 text-white/80 leading-relaxed max-w-[680px]">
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
  </section>
);

const TLDR_LABELS = ["Problem", "What I did", "Result"];

export default function CaseStudy({ params }) {
  const cs = getCaseStudy(params.slug);
  if (!cs) notFound();
  const index = caseStudies.indexOf(cs);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <article className="py-12 xl:pt-0">
      <div className="container mx-auto flex flex-col gap-12">
        <Link href="/work" className="flex items-center gap-2 text-sm text-white/60 hover:text-accent transition-colors w-max">
          <BsArrowLeft aria-hidden="true" /> All work
        </Link>

        <header className="grid grid-cols-1 xl:grid-cols-[1fr_auto] gap-10 items-end">
          <div className="flex flex-col gap-6 max-w-[820px]">
            <span className="text-xs uppercase tracking-widest text-white/60">
              {cs.category} · {cs.company}
            </span>
            <h1 className="text-4xl xl:text-[56px] font-bold leading-[1.1]">{cs.title}</h1>
            <dl className="flex flex-wrap gap-x-10 gap-y-4 text-sm">
              <div>
                <dt className="text-white/60">Role</dt>
                <dd>{cs.role}</dd>
              </div>
              {cs.years && (
                <div>
                  <dt className="text-white/60">When</dt>
                  <dd>{cs.years}</dd>
                </div>
              )}
              <div>
                <dt className="text-white/60">Stage</dt>
                <dd className="text-accent">{cs.stage}</dd>
              </div>
            </dl>
            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
              {cs.stack.map((s) => (
                <li key={s} className="text-xs text-accent bg-accent/10 rounded-full px-3 py-1">{s}</li>
              ))}
            </ul>
          </div>
          <span aria-hidden="true" className="hidden xl:block text-[200px] leading-none font-extrabold text-transparent text-outline">
            {cs.num}
          </span>
        </header>

        <section aria-labelledby="tldr" className="bg-[#232329] rounded-xl p-8 xl:p-10">
          <h2 id="tldr" className="text-sm uppercase tracking-widest text-accent mb-5">In short</h2>
          <ol className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {cs.tldr.map((line, i) => (
              <li key={i} className="flex flex-col gap-2">
                <span className="text-xs uppercase tracking-widest text-white/60">{TLDR_LABELS[i]}</span>
                <p className="text-white/80 leading-relaxed">{line}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Visual slots from PLAN.md §6 (cs.visuals) render here once the assets exist. */}

        <div className="flex flex-col">
          {cs.sections.map((section) => (
            <Section key={section.heading} section={section} />
          ))}
        </div>

        <Link
          href={`/work/${next.slug}`}
          className="group flex items-center justify-between gap-6 bg-[#232329] rounded-xl p-8 xl:p-10 border border-transparent hover:border-accent/40 transition-colors"
        >
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-white/60">Next case study</span>
            <span className="text-2xl font-bold group-hover:text-accent transition-colors">{next.title}</span>
          </div>
          <BsArrowRight aria-hidden="true" className="text-3xl text-accent shrink-0" />
        </Link>
      </div>
    </article>
  );
}
