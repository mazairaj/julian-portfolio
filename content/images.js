// Image manifest: one entry per planned image, keyed by a short ID used everywhere
// (code, IMAGES.md, the /image-plan board and file names in public/assets/images/).
//
// Fields
//   id        short ID, e.g. "hero-1", "work-2", "work-3-b"
//   title     what the image shows
//   page      where it appears (route)
//   slot      exact layout position on that page
//   ratio     CSS aspect ratio "w/h"; orientation follows from it
//   master    pixel size of the master to produce
//   display   rendered size range on the site (CSS px)
//   route     how it gets made: "photo" | "code" | "higgsfield" | "higgsfield+code" | "capture"
//   label     provenance label shown under the image ("" for real photos)
//   status    "planned" | "interim" | "done"
//   src       file in public/ once it exists (interim files count)
//   section   (case-study figures) heading of the section it follows
//   legacy    the old IMG-xx id from VISUALS-PLAN.md
//
// Truth rules (DESIGN.md §6): no synthetic image presented as employer software, no real customer
// names, no invented metrics, no text baked into generated images.

const COVER = { ratio: "16/10", master: "2400 × 1500", display: "340–1200 px wide" };

export const images = [
  // ---------- Home ----------
  {
    id: "hero-1",
    title: "Professional portrait",
    page: "/",
    slot: "Home hero, right column (desktop) / top-left beside the signature (phone)",
    ratio: "4/5",
    master: "1600 × 2000",
    display: "128–300 px wide",
    route: "photo",
    label: "",
    status: "interim",
    src: "/assets/LinkedInPhotoCircle.png",
    note: "Interim crop of the current circular photo. Target: one new daylight photo (R1), 4:5, face square-safe.",
    legacy: "IMG-01",
  },
  {
    id: "hero-2",
    title: "Illustrated portrait (toggle counterpart)",
    page: "/",
    slot: "Same frame as hero-1, shown by the Photo / Illustrated toggle",
    ratio: "4/5",
    master: "1600 × 2000",
    display: "128–300 px wide",
    route: "higgsfield",
    label: "Illustration",
    status: "interim",
    src: "/assets/images/hero-2-interim.png",
    note: "Interim: the existing desk cartoon (seen from behind). Option: a front-facing cartoon in the same style, made from hero-1 (needs credits and approval).",
    legacy: "IMG-02",
  },
  {
    id: "og-1",
    title: "Link preview",
    page: "(shared links)",
    slot: "Open Graph / Twitter card for every page",
    ratio: "1200/630",
    master: "1200 × 630",
    display: "social cards",
    route: "code",
    label: "",
    status: "planned",
    note: "Next.js opengraph-image: name, thesis line, mint accent; add hero-1 once approved.",
    legacy: "IMG-20",
  },

  // ---------- Case-study covers (Work cards, home cards, case-study header) ----------
  {
    id: "work-1",
    title: "AI image editing: cover",
    page: "/work/ai-image-editing",
    slot: "Flagship card on Home and Work; top of the case study",
    ...COVER,
    route: "higgsfield+code",
    label: "Concept image",
    status: "planned",
    note: "Fictional garment: a mask outline lifting one region, edited variants beside it. No product UI.",
    legacy: "IMG-10",
  },
  {
    id: "work-2",
    title: "Canvas sync: cover",
    page: "/work/canvas-sync",
    slot: "Card on Home and Work; top of the case study",
    ...COVER,
    route: "capture",
    label: "Interactive demo (built for this site)",
    status: "planned",
    note: "Still frame from the work-2-a demo: two fictional canvases converging on the same order.",
    legacy: "IMG-11",
  },
  {
    id: "work-3",
    title: "Canvas rendering: cover",
    page: "/work/canvas-rendering",
    slot: "Card on Home and Work; top of the case study",
    ...COVER,
    route: "code",
    label: "Illustrative: fictional data",
    status: "planned",
    note: "Technical illustration: board split into sections, dirty sections in mint, viewport outline, culled area dimmed.",
    legacy: "IMG-12",
  },
  {
    id: "work-4",
    title: "Workflow automation: cover",
    page: "/work/task-automation",
    slot: "Card on Work; top of the case study",
    ...COVER,
    route: "code",
    label: "Illustrative: fictional data",
    status: "planned",
    note: "Synthetic demo frame: document → suggested values → person confirms. Fictional names only.",
    legacy: "IMG-14",
  },
  {
    id: "work-5",
    title: "Security platform: cover",
    page: "/work/security-platform",
    slot: "Card on Work; top of the case study",
    ...COVER,
    route: "code",
    label: "Concept illustration",
    status: "planned",
    note: "Modular architecture: seven blocks in four areas, shared design-system layer underneath.",
    legacy: "IMG-13",
  },

  // ---------- Case-study figures ----------
  {
    id: "work-1-a", title: "Editing flow diagram", page: "/work/ai-image-editing", section: "What I built",
    slot: "After “What I built”", ratio: "16/9", master: "1920 × 1080 (SVG)", display: "up to 900 px wide",
    route: "code", label: "Concept illustration", status: "planned",
    note: "Steps a designer goes through. Needs Julian to confirm the real steps (P-09).", legacy: "IMG-30",
  },
  {
    id: "work-1-b", title: "Before / after edit slider", page: "/work/ai-image-editing", section: "What I built",
    slot: "After “What I built”, below work-1-a", ratio: "4/3", master: "2000 × 1500 (×2 images)", display: "up to 900 px wide",
    route: "higgsfield+code", label: "Illustrative: fictional product", status: "planned",
    note: "Fictional garment photo, before and after one edit, in a draggable comparison.", legacy: "IMG-31",
  },
  {
    id: "work-1-c", title: "Model-choice criteria", page: "/work/ai-image-editing", section: "Choosing models",
    slot: "After “Choosing models”", ratio: "16/9", master: "1920 × 1080 (HTML)", display: "up to 900 px wide",
    route: "code", label: "Concept illustration", status: "planned",
    note: "Criteria only (quality, speed, cost, control). No scores or model names.", legacy: "IMG-32",
  },
  {
    id: "work-2-a", title: "Order drift vs serialised order (interactive)", page: "/work/canvas-sync", section: "The ordering problem",
    slot: "After “The ordering problem”", ratio: "16/9", master: "interactive", display: "up to 900 px wide",
    route: "code", label: "Interactive demo (built for this site)", status: "planned",
    note: "Two clients, server log, Step/Play. Fictional cards.", legacy: "IMG-33",
  },
  {
    id: "work-2-b", title: "Order-change sequence", page: "/work/canvas-sync", section: "The ordering problem",
    slot: "After “The ordering problem”, below work-2-a", ratio: "16/9", master: "1920 × 1080 (SVG)", display: "up to 900 px wide",
    route: "code", label: "Concept illustration", status: "planned",
    note: "Client → server → clients sequence for one move.", legacy: "IMG-34",
  },
  {
    id: "work-2-c", title: "Presenter / follower states", page: "/work/canvas-sync", section: "Following the presenter",
    slot: "After “Following the presenter”", ratio: "16/9", master: "1920 × 1080 (SVG)", display: "up to 900 px wide",
    route: "code", label: "Concept illustration", status: "planned",
    note: "Start, stop, reconnect states. Needs Julian to confirm the states (P-09).", legacy: "IMG-35",
  },
  {
    id: "work-3-a", title: "100k-element board: sections, dirty regions, culling (interactive)", page: "/work/canvas-rendering", section: "Draw only what changed",
    slot: "After “Draw only what changed”", ratio: "16/9", master: "interactive", display: "up to 900 px wide",
    route: "code", label: "Interactive demo (built for this site)", status: "planned",
    note: "Pan a fictional board; toggle section, dirty and culling overlays.", legacy: "IMG-42",
  },
  {
    id: "work-3-b", title: "Zoom vs level of detail", page: "/work/canvas-rendering", section: "Detail that matches the zoom",
    slot: "After “Detail that matches the zoom”", ratio: "16/9", master: "1920 × 1080 (SVG)", display: "up to 900 px wide",
    route: "code", label: "Concept illustration", status: "planned",
    note: "Same element at three zoom levels: full, simplified, placeholder; image size per zoom.", legacy: "IMG-43",
  },
  {
    id: "work-3-c", title: "9-slice shadow explainer (interactive)", page: "/work/canvas-rendering", section: "Taking blur out of the frame",
    slot: "After “Taking blur out of the frame”", ratio: "4/3", master: "interactive", display: "up to 720 px wide",
    route: "code", label: "Interactive demo (built for this site)", status: "planned",
    note: "Resize a box; show the 3×3 slices. Conceptual steps, not measurements.", legacy: "IMG-36",
  },
  {
    id: "work-4-a", title: "Program flow: template → tasks → assign → remind", page: "/work/task-automation", section: "Programs, milestones and tasks",
    slot: "After “Programs, milestones and tasks”", ratio: "16/9", master: "1920 × 1080 (SVG)", display: "up to 900 px wide",
    route: "code", label: "Concept illustration", status: "planned",
    note: "Manual vs automated flow, fictional program names.", legacy: "IMG-40",
  },
  {
    id: "work-4-b", title: "Document-to-form review (interactive)", page: "/work/task-automation", section: "From documents to forms",
    slot: "After “From documents to forms”", ratio: "16/10", master: "interactive", display: "up to 900 px wide",
    route: "code", label: "Illustrative: fictional data", status: "planned",
    note: "Suggest → review → confirm with a fictional document. Never SmarterD screens or customer names.", legacy: "IMG-41",
  },
  {
    id: "work-5-a", title: "Module map", page: "/work/security-platform", section: "2020 — 2024: leading the frontend",
    slot: "After “2020 — 2024: leading the frontend”", ratio: "16/9", master: "1920 × 1080 (SVG)", display: "up to 900 px wide",
    route: "code", label: "Concept illustration", status: "planned",
    note: "Seven modules in four areas; module names only if Julian clears them.", legacy: "IMG-38",
  },
  {
    id: "work-5-b", title: "Fictional dashboard recreation", page: "/work/security-platform", section: "2017 — 2020: building the interfaces",
    slot: "After “2017 — 2020: building the interfaces”", ratio: "16/10", master: "2400 × 1500", display: "up to 900 px wide",
    route: "code", label: "Illustrative: fictional data", status: "planned",
    note: "Rebuilt in code with fictional data; not a SmarterD screenshot.", legacy: "IMG-39",
  },

  // ---------- About (future page) ----------
  {
    id: "about-1", title: "Rowing", page: "/about (planned)", slot: "About page, story strip", ratio: "4/3", master: "2000 × 1500",
    display: "up to 600 px wide", route: "photo", label: "", status: "planned", note: "Authentic photo from Julian.",
  },
  {
    id: "about-2", title: "Cycling", page: "/about (planned)", slot: "About page, story strip", ratio: "4/3", master: "2000 × 1500",
    display: "up to 600 px wide", route: "photo", label: "", status: "planned", note: "Authentic photo from Julian.",
  },
  {
    id: "about-3", title: "Guitar", page: "/about (planned)", slot: "About page, story strip", ratio: "4/3", master: "2000 × 1500",
    display: "up to 600 px wide", route: "photo", label: "", status: "planned", note: "Authentic photo from Julian.",
  },
];

export const getImage = (id) => images.find((img) => img.id === id);

// Figures for one case study, grouped by the section heading they follow.
export const figuresFor = (slug) =>
  images.filter((img) => img.page === `/work/${slug}` && img.section);

export const coverFor = (num) => getImage(`work-${Number(num)}`);

// Placeholders show in development and on Vercel preview builds only, never on julianbuilds.com.
export const SHOW_IMAGE_SLOTS =
  process.env.NODE_ENV === "development" ||
  process.env.VERCEL_ENV === "preview" ||
  process.env.NEXT_PUBLIC_SHOW_IMAGE_SLOTS === "1";
