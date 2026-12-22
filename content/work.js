// Case-study content for /work and /work/[slug].
// Every claim maps to an approved evidence ID (see portfolio-audit PLAN.md §7). Keep beta work (01) in general
// wording: no product or customer names, dates or results. No metrics exist for any VibeIQ item, so describe
// mechanisms, not results.
// Voice (D-23, 2026-12-21): product-first engineer with a creative take on product design and workflow interfaces.
// Employers are named on the Resume only (case studies keep `company` for linking, not display). Nothing that
// reveals employer internals. Each fact is said once per page; Result slots state outcomes, not caveats.
// `group` places each case study on /work by kind of work.
// Images for each case study live in content/images.js (IDs work-N and work-N-x).

export const caseStudies = [
  {
    slug: "ai-image-editing",
    num: "01",
    group: "ai",
    category: "AI tools",
    title: "AI image editing for brand designers",
    oneLine:
      "Brand designers are particular about their images. I partnered with the PM on what to build, led the technical implementation and optimized the image processing behind every edit.",
    company: "VibeIQ",
    role: "First engineer & tech lead",
    years: null, // beta: no dates
    stage: "Beta",
    stack: ["TypeScript", "Node.js", "Serverless", "LLM integration", "Prompt & tool-schema design"],
    tldr: [
      "An AI editing tool for brand designers has to fit how they already work and change only what they ask for.",
      "I worked with the PM to understand how brand designers edit their images, then led the technical implementation. I built the client app and the image analysis, wrote the prompts for each editing workflow and optimized the image processing.",
      "Shipped to beta an elegant user interface for editing images and helping designers create the products they love.",
    ],
    sections: [
      {
        heading: "The brief",
        list: [
          "Reach a customer beta about three months after the first investigation.",
          "Keep model cost and latency in check, because editing is a loop. People try an edit, look at it and try again.",
          "Treat edits as multi-step workflows, not one-shot generation.",
        ],
      },
      {
        heading: "What I built",
        list: [
          "The client application where designers make their edits.",
          "A new image-analysis service, built on a managed LLM platform.",
          "Multi-step editing workflows.",
          "The prompts and tool schemas, and a shared vocabulary for the parts of an image the models work with.",
          "Tracing and product analytics, so we could see what the system and its users were doing.",
        ],
      },
      {
        heading: "Choosing models",
        body: [
          "I compared image-generation models on the jobs designers actually do, and on cost and latency. Neither won everywhere, so I recommended a model for each kind of job, and the team adopted the plan.",
        ],
      },
      {
        heading: "Working with the team",
        list: [
          "Partnered with the PM on product direction, and set the technical direction with the engineers who joined after me.",
          "Onboarded the team's first hire and reviewed their code.",
          "Presented the work to the frontend engineering group.",
          "Ran system-design interviews and helped shape a senior frontend exercise.",
          "Proposed a design-to-engineering handoff process and owned the decision on it.",
        ],
      },
      {
        heading: "What I learned",
        list: [
          "Keep work reviewable. I split long-running branches into pull requests people could actually review.",
          "Protect the deadline. When a change broke loading, reverting it first was the right call.",
        ],
      },
    ],
  },
  {
    slug: "canvas-sync",
    num: "02",
    group: "canvas",
    category: "Real-time collaboration",
    title: "Keeping a live canvas consistent",
    oneLine:
      "Redesigned how stacking order syncs, so everyone editing a canvas sees the same thing, and built live \u201cfollow the presenter\u201d viewing.",
    company: "VibeIQ",
    role: "Feature and epic owner",
    years: "2025\u20132026",
    stage: "Production",
    stack: ["Angular", "TypeScript", "RxJS / NgRx", "WebSockets", "Node.js"],
    tldr: [
      "On a canvas many people edit at once, collaborators' screens could disagree about which element sits on top, and on big documents the old updates could exceed the database's size limit for a single item.",
      "I led the root-cause investigation, then designed and built a new approach. An order change carries only the elements that moved and where they go, and the server sequences it with every other document action.",
      "In production. Every collaborator converges on the same order, and reorders stay small, even on large documents.",
    ],
    sections: [
      {
        heading: "Context",
        body: [
          "Through 2025 and 2026 I owned several feature areas of the canvas and was epic owner for some of them. They included data grouping and sorting, layout sync and copy, and live presenting. On this canvas many people select, drag, reorder and present at the same time, and each action has to land the same way on every screen. I was also in charge of performance metrics and testing for the collaboration experience.",
        ],
      },
      {
        heading: "The ordering problem",
        body: [
          "Stacking order is shared state. Collaborators' views could drift apart through a mix of dropped messages, complicated operations and data that had fallen out of sync. Each update also carried more than the change itself, and on large documents it could exceed the database's size limit for a single item.",
          "In the redesign, an order change says only which elements moved and where they go. The server applies it in sequence with every other document action, so every client converges on the same order. Because each update is small, it works on large documents too.",
          "It doesn't need a CRDT, because the server already sequences document actions and ordering uses that sequence.",
        ],
      },
      {
        heading: "Following the presenter",
        body: [
          "Presentation mode lets one person lead while everyone else follows their viewport live over WebSockets. I built the viewport sharing and the presentation and navigation settings around it.",
        ],
      },
      {
        heading: "Keeping connections healthy",
        body: [
          "A dropped connection means missed updates, so connection handling is part of keeping every screen consistent.",
        ],
        list: [
          "Classified WebSocket errors and added exponential backoff, so tokens refresh only on real auth failures.",
          "Unified the separate message-handling paths into one.",
          "Moved error reporting to a tracing platform across three apps.",
          "Found, filed and fixed a set of crash bugs.",
        ],
      },
      {
        heading: "Also on this canvas",
        body: [
          "Configurable layout presets, owned end to end, from the technical design, REST API and UI to end-to-end tests and the data migration.",
        ],
      },
    ],
  },
  {
    // Sources: VIBE-005, VIBE-011, VIBE-017 (candidate-confirmed 2026-12-20). No frame-time measurements exist.
    slug: "canvas-rendering",
    num: "03",
    group: "canvas",
    category: "Rendering performance",
    title: "A canvas that redraws only what changed",
    oneLine:
      "On boards of about 100,000 elements, each frame does only the work that changed, using cached sections, viewport culling, zoom-based detail and batched updates.",
    company: "VibeIQ",
    role: "Engineer, canvas rendering and performance",
    years: "2024\u20132026",
    stage: "Production",
    stack: ["TypeScript", "Canvas", "Performance", "Real-time collaboration"],
    tldr: [
      "Boards reach about 100,000 elements and several people edit them live, so the canvas redraws constantly, on every pan, every zoom and every collaborator's change.",
      "I made each frame do less. The board is split into cached sections and only changed sections redraw, only what's in view is drawn, detail follows the zoom level, and collaborator updates are batched per frame.",
      "In production. The cost of a frame now follows what's on screen and what changed, not the size of the board.",
    ],
    sections: [
      {
        heading: "Why redraws matter here",
        body: [
          "A collaborative board is never still. People pan and zoom, and other people's edits arrive over the network, so the canvas redraws far more often than a single-user editor would. With around 100,000 elements, anything the draw loop does for every element is paid again on every one of those frames.",
        ],
      },
      {
        heading: "Draw only what changed",
        body: [
          "I split the canvas into sections and cached each one as an offscreen bitmap. A frame mostly copies those bitmaps. When a collaborator edits something, only the sections it touches are marked dirty and re-rendered; the rest of the board is reused as is.",
        ],
      },
      {
        heading: "Draw only what's visible",
        body: [
          "Elements outside the viewport are culled before drawing.",
        ],
      },
      {
        heading: "Two layers",
        body: [
          "Static content and interaction live on separate layers. Selection handles, dragging and collaborators' cursors draw on a light layer on top, so moving something doesn't force the whole board to redraw underneath it.",
        ],
      },
      {
        heading: "Detail that matches the zoom",
        list: [
          "Elements are drawn differently at different zoom levels, with full detail up close and simpler forms when zoomed out.",
          "Images are preloaded, and each zoom level uses an image size that suits it, so a zoomed-out board isn't decoding full-resolution files.",
          "Text that's too small to read is simplified instead of laid out glyph by glyph.",
        ],
      },
      {
        heading: "Spreading the work out",
        list: [
          "Updates from collaborators are batched and applied once per animation frame, not one redraw per message.",
          "Large redraws render progressively across several frames, so the interface keeps responding.",
          "While panning or zooming, the canvas draws at lower quality, then sharpens to full quality when the motion stops.",
        ],
      },
      {
        heading: "Making every draw cheaper",
        list: [
          "The canvas element is only as big as the viewport, scaled for the screen's pixel density. The board is a virtual coordinate space behind it, so a bigger board doesn't mean a bigger canvas element.",
          "Pan and zoom are one transform set once per frame. Elements keep their board coordinates and the canvas maps them to the screen, so nothing is repositioned element by element.",
          "Zoom is anchored at the cursor, so the point under it stays put, and it snaps to set steps, so cached sections can be reused instead of re-rendered at every in-between scale.",
          "Expensive pieces are rendered once and reused. Shadows used to be a blur per element, one of the costliest things a canvas can draw. Now one pre-rendered shadow is cut into nine pieces and stretched to fit any element. That is nine image draws and no blur.",
          "Draws are grouped by style, so the canvas switches fill, stroke and font settings fewer times per frame.",
        ],
      },
      {
        heading: "Where I'd take it next",
        list: [
          "Measure first. Capture frame times before and after each change, so the next round of work has numbers behind it.",
          "Decode images off the main thread (createImageBitmap) so loading never competes with drawing.",
          "Render sections in a Web Worker with OffscreenCanvas.",
          "During a gesture, move a cached snapshot of the board and redraw once the gesture ends.",
        ],
      },
    ],
  },
  {
    // Sources: SMART-002/003, SMART-004/005/006 (candidate-confirmed 2026-12-20); design role, risk, tickets, KPIs (Julian in chat 2026-12-22, pending experience bank). No customer names, screenshots or metrics.
    slug: "task-automation",
    num: "04",
    group: "workflow",
    category: "Workflow design",
    title: "Designing the workflows of a security platform",
    oneLine:
      "I designed the flows and led the frontend for the risk, compliance, contract, program and ticket workflows of a B2B security platform, working directly with about ten customers.",
    company: "SmarterD",
    role: "Lead Frontend Engineer",
    years: "2020\u20132024",
    stage: "Production",
    stack: ["Angular", "Workflow design", "Dashboards", "AI integration", "Design systems"],
    tldr: [
      "Customers of a B2B security platform ran much of their risk, compliance and IT work by hand. They built project plans, chased task owners, scored risks and copied details out of documents into the platform.",
      "I designed the flows for five of those workflows and led the frontend that built them. They cover programs with KPI reports, risk assessments, compliance assessments, contract extraction and ticket fixes.",
      "All five shipped in the commercial platform. In the three that use AI, the software drafts and a person confirms.",
    ],
    sections: [
      {
        heading: "Starting from the customer",
        body: [
          "I worked directly with about ten customers to find the manual, repetitive parts of their security work. For each one I designed the flow, then led the frontend that built it. I kept each solution general enough for other customers to use, so it became part of the product instead of a one-off build.",
        ],
      },
      {
        heading: "Programs, KPIs and scheduled reports",
        body: [
          "A program breaks down into milestones, tasks and subtasks, shown in a Gantt view and in dashboards for what is to do, in progress, overdue and complete. KPIs are tracked against each program, and reports are generated and sent on a schedule.",
        ],
        list: [
          "Task lists come from templates, so a new program starts with its work already laid out.",
          "The platform assigns work, sets due dates and sends reminders, so nobody chases status by hand.",
          "Scheduled reports go out without anyone putting them together.",
        ],
      },
      {
        heading: "Risk assessments",
        body: [
          "A risk assessment starts as a questionnaire. The answers feed a risk register, where each risk is scored by likelihood and impact. I designed the flow from questionnaire to register and led the frontend that built it.",
        ],
      },
      {
        heading: "Compliance assessments",
        body: [
          "AI drafts an answer to each security control from the customer's own policy documents. I designed the review flow and built its interface, and others built the AI side. The reviewer picks which policies the AI may draw from, then goes through the controls one at a time and edits or confirms each draft.",
        ],
      },
      {
        heading: "From documents to forms",
        body: [
          "Customers kept re-typing details from documents such as vendor contracts. I designed and led a feature where the user picks a document and what they need from it, and an AI service extracts the values into a stepped form. The person checks the suggested values one step at a time instead of typing them.",
        ],
      },
      {
        heading: "Suggested ticket fixes",
        body: [
          "When a ticket comes in, AI suggests a category or a fix. I designed the flow and led the frontend. A person reads the suggestion, then confirms it or changes it.",
        ],
      },
      {
        heading: "The AI suggests, a person decides",
        body: [
          "Contracts, compliance answers and tickets follow the same pattern. The software drafts the repetitive part, and the interface is built around checking, correcting and confirming that draft.",
        ],
      },
    ],
    note: "The platform belongs to SmarterD, so its screens aren't shown here. The visuals are illustrative, rebuilt in code with fictional data.",
  },
  {
    slug: "security-platform",
    num: "05",
    group: "workflow",
    category: "Product & frontend leadership",
    title: "From dashboards to product direction",
    oneLine:
      "Seven years on a B2B security platform. I went from junior developer to leading its frontend and its core product direction.",
    company: "SmarterD",
    role: "JR Frontend Developer \u2192 Lead Frontend Engineer",
    years: "2017\u20132024",
    stage: "Production",
    stack: ["Angular", "Frontend architecture", "Design systems", "Enterprise SaaS"],
    tldr: [
      "A B2B SaaS cybersecurity platform across seven modules, covering risk, compliance, vulnerability management and operational automation.",
      "I started on dashboards and data-heavy interfaces, then led frontend architecture across all seven modules and the frontend engineers who built them. I also designed the flows for the risk, compliance, contract, program and ticket workflows.",
      "Promoted from junior developer to Lead Frontend Engineer, responsible for the frontend of the whole platform.",
    ],
    sections: [
      {
        heading: "Building the interfaces, 2017\u20132020",
        body: [
          "As a junior frontend developer I built and optimized dashboards, task management and other data-intensive interfaces, working with the backend and design teams on performance and reliability.",
        ],
      },
      {
        heading: "Leading product and frontend, 2020\u20132024",
        list: [
          "Led the platform's core product direction, mostly by simplifying complicated security and compliance workflows.",
          "Designed the flows for the risk, compliance, contract, program and ticket workflows, and led the frontend that built them.",
          "Led architecture and development of the seven modules, and the frontend engineers on a team of about ten.",
          "Worked directly with customers to turn their requirements into features.",
          "Redesigned the component library for consistency across the modules, and took the lead on building it.",
          "Added AI to three workflows, with a person confirming each suggestion.",
        ],
      },
    ],
    note: "The platform belongs to SmarterD, so its screens aren't shown here. The visuals are illustrative, rebuilt in code with fictional data.",
  },
];

export const moreEngineering = [
  {
    title: "Rich-text export plugin",
    text: "Designed and shipped a plugin that keeps rich text intact when content moves to another whiteboard tool.",
    meta: "Production",
  },
  {
    title: "This site",
    text: "Designed and built in Next.js. Every diagram and demo in the case studies is code, not a screenshot.",
    meta: "Personal",
  },
];

export const getCaseStudy = (slug) => caseStudies.find((c) => c.slug === slug);
