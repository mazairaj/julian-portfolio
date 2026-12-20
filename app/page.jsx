import { Button } from "../components/ui/button"
import Link from "next/link";
import { FiDownload }  from 'react-icons/fi'
import Socials from "../components/Socials/Socials";
import Photo from "../components/Photo/Photo";
import Signature  from "../components/Photo/Signature";
import Typewriter from "@/components/Typewriter/Typewriter";
import { BsArrowUpRight } from "react-icons/bs";
import { caseStudies } from "@/content/work";

const featured = caseStudies.slice(0, 3);

const Home = () => {
  return (
    <section className="h-full">
      <div className="container mx-auto h-full">
        <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-24">
          <div className="text-center xl:text-left order-2 xl:order-none">
            <span className="text-xl">
              {/* Software Developer */}
              <Typewriter
                words={['Software Developer', 'Builder', 'Product Lead', 'UI/UX Engineer']}
                typingSpeed={100}
                deletingSpeed={50}
                delayBetweenWords={1500}
                delayBeforeDelete={1000}

              />
            </span>
            <h1 className="h1 mb-6">
              {`Hello I'm`} <br /> 
              <span className="text-accent">Julian Mazaira</span>
            </h1>
            <p className="max-w-[520px] mb-4 text-white/80 leading-relaxed">
              I design and build complex, interactive software, from real-time
              collaborative canvases to AI-powered creative tools.
            </p>
            <p className="max-w-[520px] mb-9 text-sm text-white/60 leading-relaxed">
              <span className="text-accent">Now:</span> Senior Software Engineer at VibeIQ,
              tech lead on a new designer-tools team building AI-assisted image editing.
            </p>
            <div className="flex flex-col xl:flex-row items-center gap-8">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Button asChild size="lg" className="flex items-center gap-2">
                  <Link href="/work">
                    <span>View work</span>
                    <BsArrowUpRight aria-hidden="true" className="text-lg" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="flex items-center gap-2">
                  <a href="/assets/resume/JulianBuilds_Resume.pdf" download="Resume_Julian_Mazaira.pdf">
                    <span>Download CV</span>
                    <FiDownload aria-hidden="true" className="text-xl" />
                  </a>
                </Button>
              </div>
              <div className="mb-8 xl:mb-0">
                <Socials 
                  containerStyles="flex gap-6" 
                  iconStyles="w-9 h-9 border border-accent rounded-full flex justify-center items-center text-accent text-base hover:bg-accent hover:text-primary hover:transition-all duration-500" 
                />
              </div>
            </div>
            <Signature />
          </div>
          <div className="order-1 xl:order-none mb-8 xl:mb-0">
            <Photo />
          </div>
        </div>
        <section aria-labelledby="selected-work" className="flex flex-col gap-6 pb-16 xl:pb-24">
          <div className="flex items-end justify-between gap-4">
            <h2 id="selected-work" className="text-2xl font-bold">Selected work</h2>
            <Link href="/work" className="flex items-center gap-2 text-sm text-white/60 hover:text-accent transition-colors">
              All work <BsArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featured.map((cs) => (
              <li key={cs.slug}>
                <Link
                  href={`/work/${cs.slug}`}
                  className="group h-full flex flex-col gap-4 bg-[#232329] rounded-xl p-6 xl:p-8 border border-transparent hover:border-accent/40 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <span aria-hidden="true" className="text-5xl leading-none font-extrabold text-transparent text-outline group-hover:text-outline-hover transition-all">
                      {cs.num}
                    </span>
                    <BsArrowUpRight aria-hidden="true" className="text-xl text-white/60 group-hover:text-accent transition-colors" />
                  </div>
                  <span className="text-xs uppercase tracking-widest text-white/60">{cs.category} · {cs.stage}</span>
                  <h3 className="text-xl font-bold leading-snug group-hover:text-accent transition-colors">{cs.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
};

export default Home;
