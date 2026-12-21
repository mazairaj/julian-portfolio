// Case-study content for /work and /work/[slug].
// Every claim maps to an approved evidence ID (see portfolio-audit PLAN.md §7). Keep beta work (01) in general
// wording: no product or customer names, dates or results. No metrics exist for any VibeIQ item, so describe
// mechanisms, not results.
// Images for each case study live in content/images.js (IDs work-N and work-N-x).

export const caseStudies = [
  {
    slug: "ai-image-editing",
    num: "01",
    category: "AI product",
    title: "AI image editing for designers",
    oneLine:
      "Took an AI image-editing tool from two investigation tickets to a customer beta in about three months, as first engineer and tech lead on a new team.",
    company: "VibeIQ",
    role: "First engineer & tech lead",
    years: null, // beta: no dates
    stage: "Beta",
    stack: ["TypeScript", "Node.js", "Serverless", "LLM integration", "Prompt & tool-schema design"],
    tldr: [
      "A new designer-tools team needed an AI image-editing tool, starting from two investigation tickets.",
      "I was the first engineer and tech lead: I built the client app, a new image-analysis service and the multi-step editing workflows, and ran the model evaluation.",
      "It reached a customer beta in about three months. It's still in beta, so there are no usage numbers to share yet.",
    ],
    sections: [
      {
        heading: "Context",
        body: [
          "I joined a new designer-tools team as its first engineer and became its technical lead, working with product and the engineers who joined after me.",
        ],
      },
      {
        heading: "Constraints",
        list: [
          "About three months from investigation to a customer beta.",
          "Model cost and latency matter in an editing loop.",
          "Edits run as multi-step workflows, not one-shot generation.",
        ],
      },
      {
        heading: "What I built",
        list: [
          "The client application.",
          "A new image-analysis service built on an LLM platform.",
          "Multi-step editing workflows.",
          "The prompts, tool schemas and a shared vocabulary for the parts of an image the models work with.",
          "Tracing and product analytics, so we could see what the system and its users were doing.",
        ],
      },
      {
        heading: "Choosing models",
        body: [
          "I ran a structured comparison of two image-generation models across editing, masking, transparency, multi-object scenes, text and vector output, cost and latency. No single model won everywhere, so I recommended different models for different jobs. The team adopted that plan.",
          "The comparison hasn't been validated by human designers yet, so I don't publish scores.",
        ],
      },
      {
        heading: "Leading the team",
        list: [
          "Set the team's technical direction, working with product and the engineers who joined.",
          "Onboarded the team's first hire and reviewed their code.",
          "Presented the work to the frontend engineering group.",
          "Proposed a design-to-engineering handoff process and owned the decision.",
        ],
      },
      {
        heading: "What I learned",
        list: [
          "Smaller pull requests: I split long-running branches into pieces people could actually review.",
          "Under a deadline, when a change broke loading, reverting it first was the right call.",
        ],
      },
    ],
  },
  {
    slug: "canvas-sync",
    num: "02",
    category: "Real-time collaboration",
    title: "Keeping a shared canvas in sync",
    oneLine:
      "Wrote and shipped a redesign of how element order syncs, so every collaborator sees the same stacking, and built live \u201cfollow the presenter\u201d viewing.",
    company: "VibeIQ",
    role: "Feature and epic owner",
    years: "2025 \u2014 2026",
    stage: "Production",
    stack: ["Angular", "TypeScript", "RxJS / NgRx", "WebSockets", "Node.js"],
    tldr: [
      "On a real-time collaborative canvas, element order could drift between collaborators, and the old update approach didn't scale to large documents.",
      "I wrote and implemented a redesign: an order change carries only the affected elements and a target position, and the server serialises it with every other document action.",
      "It's in production. Order no longer drifts between collaborators, and large documents are no longer a problem.",
    ],
    sections: [
      {
        heading: "Context",
        body: [
          "The canvas is shared live by many people at once. Through 2025 and 2026 I owned several of its feature areas, as epic owner for some, from how content is organised and laid out to live presenting.",
        ],
      },
      {
        heading: "The ordering problem",
        body: [
          "Stacking order is shared state. When collaborators reordered elements, their views could end up disagreeing about what sits on top, and on big documents the old updates grew too large.",
          "In the redesign, an order change says only which elements moved and where they go. The server applies it in sequence with all other document actions, so every client converges on the same order. Because each update is now small, it holds up on large documents too.",
          "This is not a CRDT. It relies on the server ordering document actions.",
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
        list: [
          "Classified WebSocket errors and added exponential backoff, so tokens refresh only on real auth failures.",
          "Unified the message paths.",
          "Moved error reporting to a tracing platform across three apps.",
          "Found, filed and fixed a set of crash bugs.",
        ],
      },
      {
        heading: "Also on this canvas",
        body: [
          "Configurable layout presets, owned end to end: technical design, REST API, UI, end-to-end tests and the data migration.",
        ],
      },
    ],
  },
  {
    // Sources: VIBE-005, VIBE-011, VIBE-017 (candidate-confirmed 2026-12-20). No frame-time measurements exist.
    slug: "canvas-rendering",
    num: "03",
    category: "Rendering performance",
    title: "Faster redraws on a busy, shared canvas",
    oneLine:
      "Reworked how a shared canvas of about 100,000 elements draws: cached sections, viewport culling, zoom-based detail and batched updates, so each frame does only the work that changed.",
    company: "VibeIQ",
    role: "Engineer, shared canvas library",
    years: "2024 \u2014 2026",
    stage: "Production",
    stack: ["TypeScript", "Canvas", "Performance", "Real-time collaboration"],
    tldr: [
      "The boards reach about 100,000 elements and are edited live by several people, so the canvas redraws constantly: on every pan, every zoom and every collaborator's change.",
      "I made each frame do less. The board is split into cached sections and only changed sections redraw, only what's in view is drawn, detail follows the zoom level, and collaborator updates are batched per frame.",
      "It's in production. I didn't capture before-and-after frame times, so there are no numbers here.",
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
          "Elements outside the viewport are culled before drawing, so the cost of a frame follows what's on screen rather than the size of the board.",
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
          "Elements are drawn differently at different zoom levels: full detail up close, simpler forms when zoomed out.",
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
        body: [
          "Drawing less is half of it. The other half is making each thing the canvas does draw cost less.",
        ],
        list: [
          "The canvas element is only as big as the viewport, scaled for the screen's pixel density. The board is a virtual coordinate space behind it, so a bigger board doesn't mean a bigger canvas or more memory.",
          "Pan and zoom are one transform set once per frame. Elements keep their board coordinates and the canvas maps them to the screen, so nothing is repositioned element by element.",
          "Zoom is anchored at the cursor, so the point under it stays put, and it snaps to set steps, so cached sections can be reused instead of re-rendered at every in-between scale.",
          "Expensive pieces are rendered once and reused. Shadows used to be a blur per element, one of the costliest things a canvas can draw. Now one pre-rendered shadow is cut into nine pieces and stretched to fit any element: nine image draws, no blur.",
          "Draws are grouped by style, so the canvas switches fill, stroke and font settings fewer times per frame.",
        ],
      },
      {
        heading: "Where I'd take it next",
        list: [
          "Measure first: capture frame times before and after each change. I can describe the mechanisms, but I can't put numbers on them.",
          "Decode images off the main thread (createImageBitmap) so loading never competes with drawing.",
          "Render sections in a Web Worker with OffscreenCanvas.",
          "During a gesture, move a cached snapshot of the board and redraw once the gesture ends.",
        ],
      },
    ],
  },
  {
    // Sources: SMART-002/003, SMART-004/005/006 (candidate-confirmed 2026-12-20). No customer names, screenshots or metrics.
    slug: "task-automation",
    num: "04",
    category: "Workflow automation",
    title: "Automating manual work for security teams",
    oneLine:
      "Led the frontend for a programs module that turned manual project tracking into templates, assignments and reminders, and designed an AI feature that fills forms from uploaded documents.",
    company: "SmarterD",
    role: "Lead Frontend Engineer",
    years: "2020 \u2014 2024",
    stage: "Production",
    stack: ["Angular", "Dashboards", "AI integration", "Design systems"],
    tldr: [
      "SmarterD's customers ran much of their IT, security and compliance work by hand: building project plans, assigning work, following up, and copying information out of documents into the platform.",
      "I led the frontend for a programs module that automated the planning and follow-up, designed and led an AI feature that fills forms from uploaded documents, and built the review screen for AI-drafted compliance answers.",
      "All of it shipped in the commercial platform. I don't have usage numbers to share.",
    ],
    sections: [
      {
        heading: "Starting from the customer",
        body: [
          "As lead frontend engineer I worked directly with about ten customers. The job was to find the manual, repetitive parts of their security work and turn each one into something the platform did for them.",
        ],
      },
      {
        heading: "Programs, milestones and tasks",
        body: [
          "I built the programs module as frontend lead. A program breaks down into milestones, tasks and subtasks, with a Gantt view and dashboards that show what is to do, in progress, overdue and complete.",
        ],
        list: [
          "Task lists are generated from templates instead of being written out for every new program.",
          "Assignment, due dates and reminders are handled by the platform, so nobody has to chase status by hand.",
        ],
      },
      {
        heading: "From documents to forms",
        body: [
          "Customers kept re-typing details from documents such as vendor contracts. I designed and led a feature where the user picks a document and what they want from it, and an AI service extracts the values into a stepped form. The person reviews the suggested values instead of typing them.",
        ],
      },
      {
        heading: "Reviewing AI-drafted answers",
        body: [
          "For compliance work, AI drafts an answer to each security control from the customer's own policy documents. I built the review interface: choose which policies to draw from, read each draft, then edit or confirm it.",
        ],
      },
      {
        heading: "The design idea",
        body: [
          "In both AI features, the AI suggests and a person decides. The interface is built around checking, correcting and confirming the suggestion.",
        ],
      },
      {
        heading: "About the visuals",
        body: [
          "The platform belongs to SmarterD, so I don't show its screens here. The visuals on this page are illustrative, rebuilt in code with fictional data.",
        ],
      },
    ],
  },
  {
    slug: "security-platform",
    num: "05",
    category: "Enterprise SaaS",
    title: "Frontend for a seven-module security platform",
    oneLine:
      "Grew from junior developer to frontend lead on a B2B cybersecurity platform, managing a team of about ten and working directly with customers.",
    company: "SmarterD",
    role: "JR Frontend Developer \u2192 Lead Frontend Engineer",
    years: "2017 \u2014 2024",
    stage: "Production",
    stack: ["Angular", "Frontend architecture", "Design systems", "Enterprise SaaS"],
    tldr: [
      "SmarterD built a B2B SaaS cybersecurity platform covering risk, compliance, vulnerability management and operational automation.",
      "I started on dashboards and data-heavy interfaces, then led frontend architecture and development across all seven modules and managed the frontend engineers.",
      "I worked directly with about ten customers to turn manual security work into product features.",
    ],
    sections: [
      {
        heading: "2017 \u2014 2020: building the interfaces",
        body: [
          "As a junior frontend developer I built and optimized dashboards, task management and other data-intensive interfaces, working with the backend and design teams on performance and reliability.",
        ],
      },
      {
        heading: "2020 \u2014 2024: leading the frontend",
        list: [
          "Led architecture and development of the platform's seven modules.",
          "Managed frontend engineers on a team of about ten.",
          "Worked directly with about ten customers to automate manual security tasks, turning their requirements into features.",
          "Built reusable design systems and AI-assisted workflows into the product.",
        ],
      },
      {
        heading: "About the visuals",
        body: [
          "The platform belongs to SmarterD, so I don't show its screens here. The visuals on this page are illustrative, rebuilt in code with fictional data.",
        ],
      },
    ],
  },
];

export const moreEngineering = [
  {
    title: "Rich-text export plugin",
    text: "Designed and shipped an export plugin that keeps rich text intact when content moves to another tool, and contributed to the shared extension tooling behind it.",
    meta: "VibeIQ \u00b7 Production",
  },
  {
    title: "Micro-frontend embed",
    text: "Embedded a standalone app in the main product behind a feature flag with an iframe and a message bridge, prototyped a web-component alternative, and wrote the architecture notes.",
    meta: "VibeIQ \u00b7 Behind a flag",
  },
  {
    title: "Changelog standard for shared packages",
    text: "Introduced a standard changelog and upgrade-notes process for shared internal packages, and maintain the internal publishing guide.",
    meta: "VibeIQ",
  },
  {
    title: "This site",
    text: "Designed and built with Next.js, Tailwind CSS and Framer Motion.",
    meta: "Personal",
  },
];

export const getCaseStudy = (slug) => caseStudies.find((c) => c.slug === slug);
