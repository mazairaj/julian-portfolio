"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BsArrowUpRight } from "react-icons/bs";

import { caseStudies, moreEngineering } from "@/content/work";

const Work = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 0.6, duration: 0.3, ease: "easeIn" } }}
      className="min-h-[80vh] py-12 xl:pt-0"
    >
      <div className="container mx-auto flex flex-col gap-16">
        <header className="flex flex-col gap-4 max-w-[720px]">
          <h1 className="text-4xl xl:text-5xl font-bold">Selected work</h1>
          <p className="text-white/60">
            Projects where I owned the design decisions and the engineering behind them.
            VibeIQ work first, then the platform I led at SmarterD.
          </p>
        </header>

        <ul className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {caseStudies.map((cs, i) => (
            <li key={cs.slug} className={caseStudies.length % 2 === 1 && i === caseStudies.length - 1 ? "xl:col-span-2" : undefined}>
              <Link
                href={`/work/${cs.slug}`}
                className="group h-full flex flex-col gap-5 bg-[#232329] rounded-xl p-8 xl:p-10 border border-transparent hover:border-accent/40 focus-visible:border-accent transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <span aria-hidden="true" className="text-6xl xl:text-7xl leading-none font-extrabold text-transparent text-outline group-hover:text-outline-hover transition-all">
                    {cs.num}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-accent bg-accent/10 rounded-full px-3 py-1">
                    {cs.stage}
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-widest text-white/60">
                    {cs.category} · {cs.company}
                    {cs.years ? ` · ${cs.years}` : ""}
                  </span>
                  <h2 className="text-2xl xl:text-[28px] font-bold leading-tight group-hover:text-accent transition-colors">
                    {cs.title}
                  </h2>
                </div>
                <p className="text-white/60 leading-relaxed">{cs.oneLine}</p>
                <ul className="flex flex-wrap gap-2 mt-auto" aria-label="Technologies">
                  {cs.stack.slice(0, 4).map((s) => (
                    <li key={s} className="text-xs text-accent bg-accent/10 rounded-full px-3 py-1">{s}</li>
                  ))}
                </ul>
                <span className="flex items-center gap-2 text-sm text-white group-hover:text-accent transition-colors">
                  Read case study <BsArrowUpRight aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <section aria-labelledby="more-engineering" className="flex flex-col gap-6">
          <h2 id="more-engineering" className="text-2xl font-bold">More engineering</h2>
          <ul className="flex flex-col">
            {moreEngineering.map((item) => (
              <li
                key={item.title}
                className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-2 md:gap-8 py-5 border-t border-white/10"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg">{item.title}</h3>
                  <span className="text-xs uppercase tracking-widest text-white/60">{item.meta}</span>
                </div>
                <p className="text-white/60 leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </motion.section>
  );
};

export default Work;
