import Link from "next/link";
import { FiDownload } from "react-icons/fi";
import { BsArrowUpRight } from "react-icons/bs";

import CareerArc from "@/components/Story/CareerArc";
import ResumeCartoon from "@/components/Photo/ResumeCartoon";
import { getCaseStudy } from "@/content/work";

// Resume as one story in chapters (2026-12 redesign). Facts are unchanged from the approved resume data;
// each role now links to the case studies that came out of it.

const arc = [
  { org: "UPenn", label: "B.S. Mechanical Engineering · varsity rowing", from: 2012, to: 2016, kind: "study" },
  { org: "SmarterD", label: "JR Frontend Developer", from: 2017, to: 2020 },
  { org: "SmarterD", label: "Lead Frontend Engineer", from: 2020, to: 2024 },
  { org: "VibeIQ", label: "Senior Software Engineer", from: 2024, to: null, current: true },
];

const experience = [
  {
    company: "VibeIQ",
    position: "Senior Software Engineer",
    duration: "2024–now",
    summary:
      "Owned live-canvas features end to end, from technical design to data migration, including consistent ordering between collaborators, live presenting and how large boards redraw. Now lead engineer on a new AI image-editing module, partnering with the PM on direction.",
    tags: ["TypeScript", "Angular", "RxJS / NgRx", "Canvas", "WebSockets", "Node.js", "Serverless", "LLM integration"],
    caseStudies: ["ai-image-editing", "canvas-sync", "canvas-rendering"],
  },
  {
    company: "SmarterD",
    position: "Lead Frontend Engineer",
    duration: "2020–2024",
    summary:
      "Led the core product direction and frontend architecture of a seven-module B2B cybersecurity platform, and its frontend engineers, on a team of about ten. Worked directly with customers to turn manual security work into product features, and redesigned the component library for consistency.",
    tags: ["Angular", "TypeScript", "Design systems", "Enterprise SaaS"],
    caseStudies: ["task-automation", "security-platform"],
  },
  {
    company: "SmarterD",
    position: "JR Frontend Developer",
    duration: "2017–2020",
    summary: "Built dashboards, task management and data-heavy interfaces with the backend and design teams.",
    tags: ["Angular", "TypeScript", "Dashboards"],
    caseStudies: ["security-platform"],
  },
];

const capabilities = [
  {
    name: "Product & interface design",
    text: "Working out what a feature should do and how it should feel, then designing the interface and the handoff to engineering.",
    items: ["Figma", "Design systems", "Workflow & form design", "Prototyping in code"],
  },
  {
    name: "Real-time collaborative interfaces",
    text: "Shared canvases where several people edit at once, and the rendering and sync work that keeps them fast and consistent.",
    items: ["TypeScript", "Angular (signals, NgRx / RxJS)", "Canvas & image processing", "WebSockets & real-time collaboration"],
  },
  {
    name: "AI product engineering",
    text: "Putting models inside real product workflows, then checking whether they are good enough to ship.",
    items: ["LLM integration", "Prompt & tool-schema design", "Model evaluation", "Agent-assisted development (Claude Code, Codex, Git worktrees)"],
  },
  {
    name: "Frontend architecture & design systems",
    text: "Structuring large interfaces so teams can build on them, from components to the design decisions behind them.",
    items: ["React", "Next.js", "Tailwind CSS", "Figma", "Design systems"],
  },
  {
    name: "Full-stack delivery",
    text: "The services, data and tests a feature needs to reach production.",
    items: ["Node.js & serverless", "REST APIs", "NoSQL", "Python", "AWS", "Cypress & end-to-end testing"],
  },
];

const ChapterHeading = ({ num, id, children }) => (
  <div className="flex items-baseline gap-4 xl:col-span-3">
    <span aria-hidden="true" className="chapter-num text-4xl xl:text-5xl">{num}</span>
    <h2 id={id} className="text-xl xl:text-2xl font-semibold">{children}</h2>
  </div>
);

const Chapter = ({ num, id, title, children }) => (
  <section aria-labelledby={id} className="grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-10 py-12 xl:py-16 border-t border-white/10">
    <ChapterHeading num={num} id={id}>{title}</ChapterHeading>
    <div className="xl:col-span-9 flex flex-col gap-8">{children}</div>
  </section>
);

const Chip = ({ children }) => (
  <li className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-white/80">{children}</li>
);

export default function Resume() {
  return (
    <div className="container mx-auto pb-16 xl:pb-24">
      {/* intro */}
      <header className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center pt-6 pb-12 md:pt-10 md:pb-16 xl:pt-12 xl:pb-20">
        <div className="order-2 md:order-1 md:col-span-7 flex flex-col items-center md:items-start gap-4 text-center md:text-left">
          <p className="eyebrow">Resume</p>
          <h1 className="text-[28px] leading-[1.2] xl:text-[44px] xl:leading-[1.12] font-semibold max-w-[24ch]">
            From mechanical engineering to <span className="text-accent">product engineering</span>.
          </h1>
          <p className="text-white/80 leading-relaxed max-w-[62ch]">
            Nine years building complex products, with more ownership at each step. I started as a junior developer on
            a security platform and became its frontend lead. Then I owned live-canvas features, and now I lead the
            engineering on a new AI image-editing module.
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-3 mt-2">
            <a
            href="/assets/resume/JulianBuilds_Resume.pdf"
            download="Resume_Julian_Mazaira.pdf"
            className="inline-flex items-center gap-2 h-[44px] px-6 rounded-full bg-accent text-primary text-sm font-semibold uppercase tracking-[0.06em] hover:bg-accent-hover transition-colors"
          >
            Download resume <FiDownload aria-hidden="true" />
          </a>
          <a
            href="mailto:julian.mazaira@gmail.com"
            className="inline-flex items-center min-h-[44px] text-sm text-white/80 underline decoration-white/30 underline-offset-4 hover:text-accent hover:decoration-accent transition-colors"
          >
            julian.mazaira@gmail.com
          </a>
          </div>
        </div>
        <div className="order-1 md:order-2 md:col-span-5 justify-self-center md:justify-self-end">
          <ResumeCartoon />
        </div>
      </header>

      <div className="pb-12 xl:pb-16">
        <CareerArc stages={arc} />
      </div>

      <Chapter num="01" id="experience" title="Experience">
        <ol className="flex flex-col">
          {experience.map((item) => (
            <li
              key={item.position + item.duration}
              className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-2 md:gap-8 py-8 first:pt-0 border-t border-white/10 first:border-t-0"
            >
              <span className="text-accent text-sm pt-1 whitespace-nowrap">{item.duration}</span>
              <div className="flex flex-col gap-3">
                <h3 className="text-xl leading-snug">
                  {item.position}
                  <span className="text-white/60"> · {item.company}</span>
                </h3>
                <p className="text-white/80 leading-relaxed max-w-[68ch]">{item.summary}</p>
                <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                  {item.tags.map((t) => <Chip key={t}>{t}</Chip>)}
                </ul>
                <div className="flex flex-col gap-2 pt-2">
                  <span className="eyebrow">Case studies</span>
                  <ul className="flex flex-col gap-1">
                    {item.caseStudies.map((slug) => {
                      const cs = getCaseStudy(slug);
                      return (
                        <li key={slug}>
                          <Link
                            href={`/work/${slug}`}
                            className="group inline-flex items-center gap-3 min-h-[32px] text-sm text-white/80 hover:text-accent transition-colors"
                          >
                            <span aria-hidden="true" className="chapter-num text-lg group-hover:[-webkit-text-stroke-color:#00ff99]">{cs.num}</span>
                            {cs.title}
                            <BsArrowUpRight aria-hidden="true" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Chapter>

      <Chapter num="02" id="capabilities" title="Capabilities">
        <p className="text-white/80 leading-relaxed max-w-[68ch]">
          I work mostly in TypeScript and Angular in production, with React and Next.js alongside (this site is built
          with them). I also build backend services in Node.js, integrate LLMs into products, and design in Figma.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {capabilities.map((c) => (
            <li key={c.name} className="flex flex-col gap-3 bg-[#232329] rounded-xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold">{c.name}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{c.text}</p>
              <ul className="flex flex-wrap gap-2 mt-auto pt-1" aria-label={`${c.name} tools`}>
                {c.items.map((i) => <Chip key={i}>{i}</Chip>)}
              </ul>
            </li>
          ))}
        </ul>
      </Chapter>

      <Chapter num="03" id="education" title="Education">
        <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-2 md:gap-8">
          <span className="text-accent text-sm pt-1 whitespace-nowrap">2012–2016</span>
          <div className="flex flex-col gap-2">
            <h3 className="text-xl leading-snug">
              B.S. Mechanical Engineering &amp; Applied Mechanics
              <span className="text-white/60"> · University of Pennsylvania</span>
            </h3>
            <p className="text-white/80 leading-relaxed max-w-[68ch]">
              Varsity rowing.
            </p>
          </div>
        </div>
      </Chapter>

      <Chapter num="04" id="about" title="About me">
        <p className="text-white/80 leading-relaxed max-w-[68ch]">
          I&apos;m happiest working on both what we build and how we build it. I argue for what I think users need,
          then lead the technical work to ship it.
        </p>
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-[760px]">
          <div className="flex flex-col gap-1">
            <dt className="eyebrow">Experience</dt>
            <dd className="text-lg">9 years</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="eyebrow">Location</dt>
            <dd className="text-lg">New York &amp; Miami</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="eyebrow">Email</dt>
            <dd className="text-lg">
              <a href="mailto:julian.mazaira@gmail.com" className="hover:text-accent transition-colors break-all">
                julian.mazaira@gmail.com
              </a>
            </dd>
          </div>
        </dl>
      </Chapter>
    </div>
  );
}
