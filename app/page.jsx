import { Button } from "../components/ui/button"
import Link from "next/link";
import { FiDownload } from 'react-icons/fi'
import Socials from "../components/Socials/Socials";
import HeroPortrait from "../components/Photo/HeroPortrait";
import Typewriter from "@/components/Typewriter/Typewriter";
import { BsArrowUpRight } from "react-icons/bs";
import { caseStudies } from "@/content/work";
import ImageSlot from "@/components/ImageSlot";

// Home, layout A "Editorial split" (DECISIONS.md D-10): pitch as the H1, name + typewriter as the eyebrow,
// 4:5 portrait with corner arc and signature, then one flagship case study and two secondary ones.
const [flagship, ...secondary] = caseStudies.slice(0, 3);
// Home-only visuals: the AI image editing card shows the layers editor playing itself instead of the shared cover.
const HOME_COVER = { "01": "work-1-home" };

const Badge = ({ stage }) => (
  <span
    className={`shrink-0 text-[11px] uppercase tracking-[0.08em] px-2 py-px rounded-full border ${
      stage === "Production" ? "border-accent/50 text-accent" : "border-white/35 text-white/80"
    }`}
  >
    {stage}
  </span>
);

const CardMeta = ({ cs }) => (
  <div className="flex items-center justify-between gap-3">
    <span className="text-xs uppercase tracking-[0.08em] text-white/60">
      {cs.category}
    </span>
    <Badge stage={cs.stage} />
  </div>
);

const Home = () => {
  return (
    <section className="h-full overflow-x-clip">
      <div className="container mx-auto h-full">
        {/* hero */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-10 xl:gap-12 items-center pt-6 pb-12 md:pt-10 md:pb-16 xl:pt-12 xl:pb-20">
          <div className="order-1 md:order-none md:col-span-5 md:col-start-8 justify-self-center md:justify-self-end">
            <HeroPortrait />
          </div>

          <div className="order-2 md:order-first md:col-span-7 md:row-start-1 text-center md:text-left">
            <p className="text-xs uppercase tracking-[0.08em] text-white/60">
              Julian Mazaira <span aria-hidden="true">·</span>{" "}
              <span className="text-accent">
                <Typewriter
                  words={['Tech Lead', 'Product Engineer', 'Design Engineer', 'Builder']}
                  typingSpeed={100}
                  deletingSpeed={50}
                  delayBetweenWords={1500}
                  delayBeforeDelete={1000}
                />
              </span>
            </p>
            <h1 className="text-[23px] leading-[1.3] md:text-[26px] lg:text-[30px] xl:text-[34px] xl:leading-[1.22] font-semibold mt-2.5 mb-3 xl:mt-4 xl:mb-6 max-w-[32ch] mx-auto md:mx-0 text-balance">
              I understand the problem, shape the solution and lead the{" "}
              <span className="text-accent">technical decisions</span> through to{" "}
              <span className="text-accent">production</span>.
            </h1>
            <p className="max-w-[60ch] mx-auto md:mx-0 mb-6 xl:mb-8 text-[13px] xl:text-sm text-white/60 leading-relaxed">
              Product engineer, nine years in. I&apos;ve worked with customers and product managers on what to
              build. Most of my work makes a{" "}
              <span className="text-accent">complicated workflow simple</span>, from live canvases that many
              people edit at once to AI tools for editing and automation.
              <span className="block mt-2">
                <span className="text-accent">Now</span> a Senior Software Engineer. I lead the engineering on a
                new AI image-editing module.
              </span>
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-3">
              <Button asChild className="flex items-center gap-2 text-sm uppercase tracking-[0.06em]">
                <Link href="/work">
                  <span>View work</span>
                  <BsArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
              <a
                href="/assets/resume/JulianBuilds_Resume.pdf"
                download="Resume_Julian_Mazaira.pdf"
                className="inline-flex items-center gap-2 min-h-[44px] text-sm text-white/80 underline decoration-white/30 underline-offset-4 hover:text-accent hover:decoration-accent transition-colors"
              >
                Download resume <FiDownload aria-hidden="true" />
              </a>
              <Socials
                containerStyles="flex gap-2"
                iconStyles="w-10 h-10 flex justify-center items-center rounded-full text-white/60 text-lg hover:text-accent transition-colors"
              />
            </div>
          </div>
        </div>

        {/* selected work */}
        <section aria-labelledby="selected-work" className="flex flex-col gap-4 xl:gap-5 pb-16 xl:pb-24">
          <div className="flex items-end justify-between gap-4">
            <h2 id="selected-work" className="text-xl xl:text-2xl font-bold">Selected work</h2>
            <Link href="/work" className="flex items-center gap-2 min-h-[32px] text-xs uppercase tracking-[0.08em] text-white/60 hover:text-accent transition-colors">
              All work <BsArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 xl:gap-6">
            <Link
              href={`/work/${flagship.slug}`}
              className="group xl:col-span-8 flex flex-col gap-3 bg-[#232329] rounded-xl p-6 xl:p-8 border border-white/10 hover:border-accent/40 transition-colors"
            >
              <ImageSlot id={HOME_COVER[flagship.num] ?? `work-${Number(flagship.num)}`} caption={false} className="mb-2" sizes="(min-width: 1280px) 760px, 100vw" />
              <CardMeta cs={flagship} />
              <h3 className="text-xl xl:text-[26px] font-bold leading-snug group-hover:text-accent transition-colors">
                {flagship.title}
              </h3>
              <p className="text-sm text-white/80 leading-relaxed max-w-[62ch]">{flagship.oneLine}</p>
              <ul className="flex flex-wrap gap-2 mt-1" aria-label="Stack">
                {flagship.stack.slice(0, 3).map((t) => (
                  <li key={t} className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-white/80">{t}</li>
                ))}
              </ul>
              <span className="mt-auto pt-3 flex items-center gap-2 text-sm text-white/60 group-hover:text-accent transition-colors">
                Read case study <BsArrowUpRight aria-hidden="true" />
              </span>
            </Link>
            <div className="xl:col-span-4 grid grid-cols-1 gap-5 xl:gap-6">
              {secondary.map((cs) => (
                <Link
                  key={cs.slug}
                  href={`/work/${cs.slug}`}
                  className="group flex flex-col gap-3 bg-[#232329] rounded-xl p-6 border border-white/10 hover:border-accent/40 transition-colors"
                >
                  <ImageSlot id={`work-${Number(cs.num)}`} compact caption={false} sizes="(min-width: 1280px) 360px, 100vw" />
                  <CardMeta cs={cs} />
                  <h3 className="text-lg font-bold leading-snug group-hover:text-accent transition-colors">{cs.title}</h3>
                  <span className="mt-auto flex items-center gap-2 text-sm text-white/60 group-hover:text-accent transition-colors">
                    Read case study <BsArrowUpRight aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
};

export default Home;
