"use client"
import Image from "next/image";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "../../components/ui/tabs"

import { motion } from "framer-motion"

const about = {
  title: "About me",
  description: 
  "I'm a software engineer who cares how things feel to use. I've spent eight-plus years on the frontend of complex products, most recently real-time collaborative canvases and AI-assisted image editing at VibeIQ. I like owning a feature from the first design conversation to production, and I use AI coding agents to move faster on delivery, refactoring and investigation.",
  info: [
    {
      fieldName: "Name",
      fieldValue: "Julian Mazaira"
    },
    {
      fieldName: "Experience",
      fieldValue: "8+ years"
    },
    {
      fieldName: "Email",
      fieldValue: "julian.mazaira@gmail.com",
      href: "mailto:julian.mazaira@gmail.com"
    },
    {
      fieldName: "Location",
      fieldValue: "Miami, FL"
    },
  ],
}

const experience = {
  icon: '/assets/resume/badge.svg',
  title: "My experience",
  description:
  "At VibeIQ I've owned features on a real-time collaborative canvas and now lead engineering on a new designer-tools team building AI-assisted image editing. Before that, I led frontend architecture and a team of about ten engineers at SmarterD, on a seven-module B2B cybersecurity platform.",
  items: [
    {
      company: "VibeIQ",
      position: "Senior Software Engineer",
      duration: "2024 — Present",
      summary: "Feature owner on a real-time collaborative canvas: layout presets from technical design to data migration, ordering correctness between collaborators, presentation mode and live viewport sharing. Now first engineer and tech lead on a new designer-tools team building AI-assisted image editing.",
      tags: ["TypeScript", "Angular", "RxJS / NgRx", "Canvas", "WebSockets", "Node.js", "Serverless", "LLM integration"]
    },
    {
      company: "SmarterD",
      position: "Lead Frontend Engineer",
      duration: "2020 — 2024",
      summary: "Led frontend architecture for a seven-module B2B cybersecurity platform and managed a frontend team of about ten. Worked directly with customers to turn manual security work into product features and reusable design systems.",
      tags: ["Angular", "TypeScript", "Design systems", "Enterprise SaaS"]
    },
    {
      company: "SmarterD",
      position: "JR Frontend Developer",
      duration: "2017 — 2020",
      summary: "Built dashboards, task management and data-heavy interfaces with the backend and design teams.",
      tags: ["Angular", "TypeScript", "Dashboards"]
    }
  ]
}

const skills = {
  title: "My skills",
  description:
  "I work mostly in TypeScript and Angular in production, with React and Next.js alongside (this site is built with them). I also build backend services in Node.js, integrate LLMs into products, and design in Figma.",
  groups: [
    {
      name: "In production",
      items: ["TypeScript", "Angular (signals, NgRx / RxJS)", "Canvas & image processing", "WebSockets & real-time collaboration", "Node.js & serverless", "REST APIs", "NoSQL", "Cypress & end-to-end testing"]
    },
    {
      name: "AI engineering",
      items: ["LLM integration", "Prompt & tool-schema design", "Model evaluation", "Agent-assisted development (Claude Code, Codex, Git worktrees)"]
    },
    {
      name: "Also work with",
      items: ["React", "Next.js", "Tailwind CSS", "Python", "AWS", "Figma", "Design systems"]
    },
  ]
}
const education = {
  icon: '/assets/resume/cap.svg',
  title: "My education",
  description: 
  "I studied Mechanical Engineering & Applied Mechanics at the University of Pennsylvania, where I also rowed varsity. Since then I've kept learning on the job, most recently in AI-assisted product engineering.",
  items: [
    {
      institution: "University of Pennsylvania",
      degree: "B.S. Mechanical Engineering & Applied Mechanics",
      duration: "2012 — 2016",
      summary: "Varsity Rowing."
    }
  ]
}
const Rows = ({ items }) => (
  <ol className="flex flex-col w-full max-w-[760px]">
    {items.map((item, index) => (
      <li
        key={index}
        className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-2 md:gap-6 py-6 border-t border-white/10 first:border-t-0 first:pt-0 text-left"
      >
        <span className="text-accent text-sm pt-1 whitespace-nowrap">{item.duration}</span>
        <div className="flex flex-col gap-3">
          <h3 className="text-xl leading-snug">
            {item.position || item.degree}
            <span className="text-white/60"> · {item.company || item.institution}</span>
          </h3>
          {item.summary && <p className="text-white/60 leading-relaxed">{item.summary}</p>}
          {item.tags && (
            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
              {item.tags.map((tag) => (
                <li key={tag} className="text-xs text-accent bg-accent/10 rounded-full px-3 py-1">{tag}</li>
              ))}
            </ul>
          )}
        </div>
      </li>
    ))}
  </ol>
);

const Resume = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 0.6, duration: 0.3, ease: "easeIn" },
      }}
      className="min-h-[80px] flex items-center justify-center py-12 xl:pt-0"
    >
      <div className="container mx-auto">
        <h1 className="sr-only">Resume</h1>
        <Tabs
          defaultValue="experience"
          className="flex flex-col xl:flex-row gap-[60px]"
        >
          <TabsList className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-6 relative">
            <Image 
              src="/assets/logos/jb_transparent_green.png"
              alt=""
              height="250"
              width="250"
              className="self-center xl:order-last" // Tailwind classes for align-self center and order
              style={{ objectFit: 'contain' }} // Using inline style for objectFit
            />
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="about">About me</TabsTrigger>
            {/* Download Button */}
            <a 
              aria-label="Download resume (PDF)"
              href="/assets/resume/JulianBuilds_Resume.pdf"
              download="Resume_Julian_Mazaira.pdf"
              className="mt-6 xl:w-full flex justify-center inline-flex items-center w-full bg-[#27272c] justify-center whitespace-nowrap text-accent border border-accent rounded-lg p-3 text-base font-medium ring-offset-white transition-all disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-accent data-[state=active]:text-primary data-[state=active]:font-bold data-[state=active]:shadow-sm"
            >
              <span className="w-full text-center">Download Resume</span>
            </a>
          </TabsList>
          <div className="min-h-[70px] w-full">
            <TabsContent value="experience" className="w-full">
              <div className="flex flex-col gap-[30px] text-center items-center xl:items-start xl:text-left">
                <h3 className="text-4xl font-bold">{experience.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">
                  {experience.description}
                </p>
                <Rows items={experience.items} />
              </div>
            </TabsContent>
            <TabsContent value="education" className="w-full">
              <div className="flex flex-col gap-[30px] text-center items-center xl:items-start xl:text-left">
                <h3 className="text-4xl font-bold">{education.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">
                  {education.description}
                </p>
                <Rows items={education.items} />
              </div>
            </TabsContent>
            <TabsContent value="skills" className="w-full h-full">
              <div className="flex flex-col gap-[30px]">
                <div className="flex flex-col gap-[30px] text-center xl:text-left">
                  <h3 className="text-4xl font-bold">{skills.title}</h3>
                  <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">
                    {skills.description}
                  </p>
                </div>
                <div className="flex flex-col gap-8 text-left max-w-[760px]">
                  {skills.groups.map((group) => (
                    <div key={group.name} className="flex flex-col gap-3">
                      <h4 className="text-sm uppercase tracking-widest text-white/60">{group.name}</h4>
                      <ul className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <li key={item} className="bg-[#232329] rounded-lg px-4 py-2 hover:text-accent transition-colors">{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
            <TabsContent value="about" className="w-full text-center xl:text-left">
              <div className="flex flex-col gap-[30px]">
                <h3 className="text-4xl font-bold">{about.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">
                  {about.description}
                </p>
                <ul className="grid grid-cols-1 xl:grid-cols-2 gap-x-10 gap-y-6 max-w-[760px]">
                  {about.info.map((item, index) => {
                    return (
                      <li
                        key={index}
                        className="flex flex-col items-center xl:items-start gap-1"
                      >
                        <span className="text-sm text-white/60">{item.fieldName}</span>
                        {item.href ? (
                          <a href={item.href} className="text-xl hover:text-accent transition-colors underline-offset-4 hover:underline">{item.fieldValue}</a>
                        ) : (
                          <span className="text-xl">{item.fieldValue}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </motion.div>
  );
};

export default Resume