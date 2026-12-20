// Case-study content for /work and /work/[slug].
// Every claim maps to an approved evidence ID (see portfolio-audit PLAN.md §7). Keep beta work (01) in general
// wording: no product or customer names, dates or results. No metrics exist for any VibeIQ item, so describe
// mechanisms, not results.
// `visuals` lists planned image slots (PLAN.md §6). They are not rendered until the asset exists.

export const caseStudies = [
  {
    slug: "ai-image-editing",
    num: "01",
    category: "AI product",
    title: "AI image editing for product designers",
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
          "VibeIQ makes a real-time collaborative, data-intensive product-development platform for enterprise apparel and retail brands. I joined a new designer-tools team as its first engineer and became its technical lead, working with product and the engineers who joined after me.",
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
          "A new image-analysis service on a managed LLM platform.",
          "Multi-step editing workflows.",
          "The prompts, tool schemas and a product-part taxonomy the models work with.",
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
          "Onboarded the team's first hire and review their code.",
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
    visuals: [
      { id: "IMG-10", purpose: "Card and hero visual" },
      { id: "IMG-30", purpose: "Editing flow diagram (code)" },
      { id: "IMG-31", purpose: "Before/after edit demo with fictional product image" },
      { id: "IMG-32", purpose: "Model-choice matrix: criteria only, no scores" },
    ],
  },
  {
    slug: "canvas-sync",
    num: "02",
    category: "Real-time collaboration",
    title: "Keeping a shared canvas in sync",
    oneLine:
      "Redesigned how element order is updated so collaborators stop seeing different stacking, and built live \u201cfollow the presenter\u201d viewing.",
    company: "VibeIQ",
    role: "Feature and epic owner",
    years: "2025 \u2014 2026",
    stage: "Production",
    stack: ["Angular", "TypeScript", "RxJS / NgRx", "WebSockets", "Node.js"],
    tldr: [
      "On a real-time collaborative canvas, element order could drift between collaborators, and large documents ran into a database item-size limit.",
      "I wrote and implemented a redesign: an order change carries only the affected elements and a target position, and the server serialises it with every other document action.",
      "It's in production. Order no longer drifts between collaborators, and the item-size limit is worked around.",
    ],
    sections: [
      {
        heading: "Context",
        body: [
          "VibeIQ's canvas is shared live by many people at once. Through 2025 and 2026 I owned several of its feature areas, as epic owner for some: data grouping and sorting, layout sync and copy, presentation mode, live viewport sharing and navigation settings.",
        ],
      },
      {
        heading: "The ordering problem",
        body: [
          "Stacking order is shared state. When collaborators reordered elements, their views could end up disagreeing about what sits on top, and big documents hit a size limit in the database.",
          "In the redesign, an order change says only which elements moved and where they go. The server applies it in sequence with all other document actions, so every client converges on the same order. The new shape of the update also worked around the item-size limit.",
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
    visuals: [
      { id: "IMG-11", purpose: "Card and hero visual" },
      { id: "IMG-33", purpose: "Interactive demo: two clients, order drift vs server-serialised order (fictional data)" },
      { id: "IMG-34", purpose: "Sequence diagram of an order change" },
      { id: "IMG-35", purpose: "Presenter / follower state diagram" },
    ],
  },
  {
    // Sources: VIBE-005, VIBE-011, VIBE-017 (candidate-confirmed 2026-12-20). No frame-time measurements exist.
    slug: "canvas-rendering",
    num: "03",
    category: "Rendering performance",
    title: "Faster redraws on a busy, shared canvas",
    oneLine:
      "Reworked how a collaborative canvas with about 100,000 elements draws itself: cached sections, viewport culling, zoom-based detail and batched updates, so each frame only does the work that changed.",
    company: "VibeIQ",
    role: "Engineer, shared canvas library",
    years: "2024 \u2014 2026",
    stage: "Production",
    stack: ["TypeScript", "Canvas", "Performance", "Real-time collaboration"],
    tldr: [
      "VibeIQ's boards reach about 100,000 elements and are edited live by several people, so the canvas redraws constantly: on every pan, every zoom and every collaborator's change.",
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
        heading: "Taking blur out of the frame",
        body: [
          "Element shadows used a blur per element, one of the more expensive things a canvas can draw. I replaced it with one pre-rendered shadow, cached and cut into nine pieces: four corners that never stretch, four edges that stretch along one axis, and a centre that fills. A shadow for any size of element is now nine image draws, with no blur at draw time.",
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
    visuals: [
      { id: "IMG-12", purpose: "Card visual" },
      { id: "IMG-42", purpose: "Interactive demo: pan a fictional 100k-element board with section, dirty-region and culling overlays" },
      { id: "IMG-36", purpose: "Interactive 9-slice explainer: resize a box and watch the slices stretch" },
      { id: "IMG-43", purpose: "Diagram: zoom levels vs level of detail (element, image, text)" },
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
          "The platform belongs to SmarterD, so I don't show its screens here. Any visuals on this page will be illustrative, with fictional data.",
        ],
      },
    ],
    visuals: [
      { id: "IMG-14", purpose: "Card visual" },
      { id: "IMG-40", purpose: "Manual vs automated program flow: template \u2192 tasks \u2192 assign \u2192 remind (diagram, fictional)" },
      { id: "IMG-41", purpose: "Fictional document-to-form review demo (suggest \u2192 review \u2192 confirm), labeled illustrative" },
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
          "The platform belongs to SmarterD, so I don't show its screens here. Any visuals on this page will be illustrative, with fictional data.",
        ],
      },
    ],
    visuals: [
      { id: "IMG-13", purpose: "Card visual" },
      { id: "IMG-38", purpose: "Abstract module-map diagram" },
      { id: "IMG-39", purpose: "Fictional dashboard recreation, labeled illustrative" },
    ],
  },
];

export const moreEngineering = [
  {
    title: "Rich-text export to a third-party whiteboard",
    text: "Designed and shipped an export plugin that keeps rich text intact, and contributed to an extensions SDK, a CLI and shared types, with a validation app that exercises every SDK command.",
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
