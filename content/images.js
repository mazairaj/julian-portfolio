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
    master: "880 × 1100",
    display: "128–300 px wide",
    route: "photo",
    label: "",
    status: "done",
    src: "/assets/images/hero-1.jpg",
    note: "Julian's portrait (2026-12-20), cropped to 4:5, metadata-free JPEG.",
    legacy: "IMG-01",
    alt: "Julian Mazaira",
  },
  {
    id: "hero-2",
    title: "Illustrated portrait (scan-line counterpart)",
    page: "/",
    slot: "Same frame as hero-1, revealed by the sweeping scan line",
    ratio: "4/5",
    master: "880 × 1100",
    display: "128–300 px wide",
    route: "higgsfield",
    label: "Illustration",
    status: "done",
    src: "/assets/images/hero-2.jpg",
    note: "Julian's illustrated portrait (2026-12-20), registered to hero-1 by face landmarks (macOS Vision; scale 1.025, eyes/nose/mouth within ~2 px) on the same 880 × 1100 canvas, metadata-free JPEG. The resume header keeps the earlier desk illustration (hero-2-interim.png).",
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
    status: "done",
    note: "app/opengraph-image.jsx (next/og). Text only; add hero-1 once the new portrait is in. Twitter card now summary_large_image.",
    legacy: "IMG-20",
    src: "/opengraph-image",
  },

  // ---------- Case-study covers (Work cards, home cards, case-study header) ----------
  {
    id: "work-1",
    title: "AI image editing: cover",
    page: "/work/ai-image-editing",
    slot: "Flagship card on Home and Work; top of the case study",
    ...COVER,
    route: "code",
    label: "Concept illustration",
    status: "done",
    alt: "Concept illustration, animated, over a generated, fictional photo of a woman with short silver hair leaning on a cream vintage utility truck, with a black labrador and a tan leather duffel. The person, the dog and the bag are outlined in turn as the objects found in the photo; the bag is picked, the prompt 'Make the bag deep green canvas' is written, and only the bag turns green.",
    note: "Built in code (CSS animation) over generated, fictional photos (Higgsfield batch 4, 2026-12-21, new cast): photo G1′ and its bag edit G2′, registered pixel-for-pixel; selection outlines from on-device masks. No product UI.",
    legacy: "IMG-10",
    src: "/assets/images/work-1/photo.jpg",
  },
  {
    id: "work-2",
    title: "Canvas sync: cover",
    page: "/work/canvas-sync",
    slot: "Card on Home and Work; top of the case study",
    ...COVER,
    route: "code",
    label: "Concept illustration",
    status: "done",
    note: "Built in code (SVG): Ana and Ben reorder at the same moment; one server sequence; both screens converge. Fictional cards and names.",
    legacy: "IMG-11",
    alt: "Concept illustration: Ana and Ben reorder cards at the same moment. Between their screens, the server's list of document actions puts both changes in one sequence: #42 Ana, Photo to front, then #43 Ben, Chart to front. Both screens send their change to the server and receive the same sequence back, and both show the same stack with Chart in front and Photo just behind it. Caption: the server puts both in one sequence, so both screens end up the same.",
  },
  {
    id: "work-3",
    title: "Canvas rendering: cover",
    page: "/work/canvas-rendering",
    slot: "Card on Home and Work; top of the case study",
    ...COVER,
    route: "code",
    label: "Concept illustration of a fictional board",
    status: "done",
    note: "Built in code (SVG): sections, dirty sections, viewport, culled area.",
    legacy: "IMG-12",
    alt: "Concept illustration: a huge board of small frames full of cards, split into an 8 by 5 grid of cached sections; a mint viewport outlines the drawn area, where cards show their images, everything outside it is dimmed as culled, and two sections near a collaborator's cursor are highlighted as re-rendered after an edit.",
  },
  {
    id: "work-4",
    title: "Workflow design: cover",
    page: "/work/task-automation",
    slot: "Card on Work; top of the case study",
    ...COVER,
    route: "code",
    label: "Illustration with fictional data, not a SmarterD screenshot",
    status: "done",
    note: "Built in code: the risk assessment and KPI screens behind two decision cards (a compliance draft and a ticket suggestion), each with Confirm in mint.",
    legacy: "IMG-14",
    alt: "Illustration of a fictional enterprise app: a vendor risk assessment and a program's KPIs and scheduled report sit in the background. In front, two cards show the software's drafts waiting for a person: an AI-drafted answer to a compliance control, drafted from the incident response plan, and an AI-suggested category and fix for a VPN ticket. Each card has Confirm, highlighted, and Edit or Change.",
  },
  {
    id: "work-5",
    title: "Security platform: cover",
    page: "/work/security-platform",
    slot: "Card on Work; top of the case study",
    ...COVER,
    route: "code",
    label: "Illustration with fictional data, not a SmarterD screenshot",
    status: "done",
    note: "Built in code: fictional task board behind a fictional risk dashboard.",
    legacy: "IMG-13",
    alt: "Illustration of a fictional enterprise security platform: a task board with to do, in progress and complete columns sits behind a risk overview dashboard with summary tiles, an open-findings trend and a table of top findings.",
  },

  // ---------- Case-study figures ----------
  {
    id: "work-1-a", title: "How an edit moves through the system", page: "/work/ai-image-editing", section: "What I built",
    slot: "After “What I built”", ratio: "16/9", master: "1920 × 1080 (SVG)", display: "up to 900 px wide",
    route: "code", label: "Concept illustration, simplified", status: "done",
    note: "Built from the case study's own components (client app, image-analysis service, taxonomy, multi-step workflows, tracing). No unconfirmed steps.", legacy: "IMG-30",
    alt: "Diagram in four steps: client app, image analysis that finds the editable parts, a multi-step editing workflow steered by prompts and tool schemas (highlighted), and review of variants, with tracing and analytics running alongside.",
  },
  {
    id: "work-1-b", title: "Before / after edit slider", page: "/work/ai-image-editing", section: "What I built",
    slot: "After “What I built”, below work-1-a", ratio: "1/1", master: "1200 × 1200 (×2 images)", display: "up to 520 px wide",
    route: "higgsfield+code", label: "Concept illustration with a generated, fictional photo", status: "done",
    note: "Interactive comparison built in code over the park scene A1 (autumn) and its winter edit C1 (batch 10c), a fictional man and his black dog; the winter edit was made from A1 alone, so the frames line up.", legacy: "IMG-31",
    src: "/assets/images/work-1/park-dog-winter.jpg",
    alt: "Before and after comparison of a generated, fictional photo: a smiling man in a brown henley kneels on a stone park path, petting a black dog, with a food cart, brick townhouses and people walking behind him. After the edit the same scene is in winter: snow on the path and grass, winter coats and hats on the people behind him, and he wears a cable-knit sweater and a green knit beanie. Every person and the dog stay in place.",
  },
  {
    id: "work-1-home",
    title: "AI image editing: home card",
    page: "/",
    slot: "Flagship card on Home",
    ...COVER,
    route: "higgsfield+code",
    label: "Concept illustration with a generated, fictional photo",
    status: "done",
    alt: "Concept illustration, animated: a small photo editor showing a generated, fictional photo of a woman with short silver hair leaning on a cream vintage utility truck, with a black labrador and a duffel bag. The photo is split into layers; a pointer selects the dog and removes it, selects the bag, turns it green canvas, drags it to a new spot, then presses Reset and the photo returns to how it started.",
    note: "Built in code (CSS animation) from the work-1-e layers editor, over generated, fictional photos (Higgsfield batch 4: G1′, with G3′ and G9′ for the base with the bag and dog removed, registered to G1′). Home only; the Work list and the case study keep the work-1 cover.",
    legacy: "",
    src: "/assets/images/work-1/photo.jpg",
  },
  {
    id: "work-1-d", title: "Chain steps on a board (interactive)", page: "/work/ai-image-editing", section: "Choosing models",
    slot: "After “Choosing models”", ratio: "16/10", master: "interactive", display: "up to 900 px wide",
    route: "higgsfield+code", label: "Interactive concept illustration with generated, fictional images", status: "done",
    note: "Rebuilt 2026-12-20 without the clothing set: the references are the scene's own subjects, prop, product and setting (crops of G1/G3 and still G8). Illustrates a multi-object scene, one of the kinds of job the comparison covered. Step-through: select, roles, prompt, generate, chain.", legacy: "",
    src: "/assets/images/work-1/photo.jpg",
    alt: "Interactive board: five reference images (model, dog, vehicle, duffel, setting) are selected and each given a role; one prompt turns them into a campaign photo card that records what it was made from; a second prompt on that photo makes a variant where only the bag is green. Back and Next step through it.",
  },
  {
    id: "work-1-e", title: "The photo split into layers (animated)", page: "/work/ai-image-editing", section: "Choosing models",
    slot: "After “Choosing models”", ratio: "16/10", master: "1000 × 1250 (layers)", display: "up to 900 px wide",
    route: "higgsfield+code", label: "Concept illustration with a generated, fictional photo", status: "done",
    note: "Masking and transparency, illustrated: the same self-playing layers editor as the home card (work-1-home), not interactive. Batch 4 layers over the clean plates G3′/G9′.", legacy: "",
    src: "/assets/images/work-1/plate-no-dog.jpg",
    alt: "Concept illustration, animated: a small photo editor showing a generated, fictional photo of a woman with short silver hair leaning on a cream vintage utility truck, with a black labrador and a duffel bag. The photo is split into layers; a pointer selects the dog and removes it, selects the bag, turns it green canvas, drags it to a new spot, then presses Reset and the photo returns to how it started.",
  },
  {
    id: "work-1-c", title: "What the model comparison looked at", page: "/work/ai-image-editing", section: "Choosing models",
    slot: "After “Choosing models”", ratio: "16/9", master: "1920 × 1080 (HTML)", display: "up to 900 px wide",
    route: "code", label: "Concept illustration", status: "done",
    note: "Criteria from the case study; scores deliberately withheld.", legacy: "IMG-32",
    alt: "Table of comparison criteria for two image models (editing, masking, transparency, multi-object scenes, text, vector output, cost, latency) with scores withheld, and the adopted recommendation: a model for each kind of job.",
  },
  {
    id: "work-2-a", title: "Two people reorder at once (interactive)", page: "/work/canvas-sync", section: "The ordering problem",
    slot: "After “The ordering problem”", ratio: "16/9", master: "interactive", display: "up to 900 px wide",
    route: "code", label: "Interactive demo built for this site, simplified", status: "done",
    note: "Step through the same concurrent reorder with and without a server sequence. Fictional cards.", legacy: "IMG-33",
    alt: "Interactive demo: Ana and Ben bring different cards to the front at the same moment. Without a shared sequence their orders end up different; with the server sequencing both changes, both screens converge.",
  },
  {
    id: "work-2-b", title: "One reorder, end to end", page: "/work/canvas-sync", section: "The ordering problem",
    slot: "After “The ordering problem”, below work-2-a", ratio: "16/9", master: "1920 × 1080 (SVG)", display: "up to 900 px wide",
    route: "code", label: "Concept illustration, simplified", status: "done",
    note: "Payload shape is illustrative, not the production schema.", legacy: "IMG-34",
    alt: "Sequence diagram: Ana's client sends only the moved element and its target to the server; the server appends it as action #42 after #40 and #41; it broadcasts #42 to Ana, Ben and Cara; every client applies #42 in order and converges.",
  },
  {
    id: "work-2-c", title: "One presenter, many followers", page: "/work/canvas-sync", section: "Following the presenter",
    slot: "After “Following the presenter”", ratio: "16/9", master: "1920 × 1080 (SVG)", display: "up to 900 px wide",
    route: "code", label: "Concept illustration", status: "done",
    note: "Presenter's viewport mirrored on followers' screens. No connection states shown.", legacy: "IMG-35",
    alt: "Concept illustration: Ana presents a board with her viewport outlined in mint; two follower screens labeled 'Following Ana' show exactly that region.",
  },
  {
    id: "work-2-d", title: "Keeping connections healthy", page: "/work/canvas-sync", section: "Keeping connections healthy",
    slot: "After \u201cKeeping connections healthy\u201d", ratio: "16/9", master: "code", display: "up to 900 px wide",
    route: "code", label: "Concept illustration, simplified", status: "done",
    note: "From VIBE-012. Backoff delays illustrative.",
    alt: "Diagram: a connection drops mid-session and the error is classified. An auth failure refreshes the token and then reconnects; a network or server error reconnects with exponential backoff (shown as 1, 2, 4 and 8 seconds, illustrative) without refreshing the token. Below: every message goes through one handler, and errors are reported to one tracing platform across three apps.",
  },
  {
    id: "work-3-a", title: "100,000-element board: sections, culling, zoom detail, batched edits (interactive)", page: "/work/canvas-rendering", section: "Draw only what changed",
    slot: "After “Draw only what changed”", ratio: "16/9", master: "interactive", display: "up to 900 px wide",
    route: "code", label: "Interactive demo built for this site, with a fictional board", status: "done",
    note: "Real canvas demo: 40 cached section bitmaps, viewport culling, zoom-based detail, edits batched per animation frame. Counts are computed live by the demo.", legacy: "IMG-42",
    alt: "Interactive demo of a 100,000-element board: an overview of 40 cached sections with a draggable viewport, a zoomable viewport that draws only visible elements with detail that follows the zoom, live counts of drawn and culled elements, and buttons that apply edits so only the touched sections re-render.",
  },
  {
    id: "work-3-b", title: "Detail that follows the zoom", page: "/work/canvas-rendering", section: "Detail that matches the zoom",
    slot: "After “Detail that matches the zoom”", ratio: "16/9", master: "1920 × 1080 (SVG)", display: "up to 900 px wide",
    route: "code", label: "Concept illustration", status: "done",
    note: "Same cards at three zoom levels; image sizes named, not measured.", legacy: "IMG-43",
    alt: "Three panels: zoomed out the cards are simple colored shapes with a small image; at mid zoom they are cards with text drawn as bars and a medium image; close up one card shows a full-size image and readable text.",
  },
  {
    id: "work-3-d", title: "Two layers: content and interaction", page: "/work/canvas-rendering", section: "Two layers",
    slot: "After \u201cTwo layers\u201d", ratio: "16/9", master: "code", display: "up to 900 px wide",
    route: "code", label: "Concept illustration of a fictional board", status: "done",
    note: "Exploded view of the two canvas layers.",
    alt: "Exploded view of two canvas layers. The bottom content layer holds every card, drawn from the cached sections, and stays untouched while someone drags. The top interaction layer holds the selection handles around a card being dragged, its previous position as a dashed outline, and Ana's and Ben's cursors; it redraws every frame.",
  },
  {
    id: "work-3-e", title: "Spreading the work across frames", page: "/work/canvas-rendering", section: "Spreading the work out",
    slot: "After \u201cSpreading the work out\u201d", ratio: "16/8", master: "code", display: "up to 900 px wide",
    route: "code", label: "Concept illustration, timing illustrative", status: "done",
    note: "Six animation frames; message times invented.",
    alt: "Timeline of six animation frames. Top row: updates from three collaborators arrive at random times. Second row: they are applied once per frame, for example 4 updates and 1 redraw, instead of one redraw per message. Third row: a large redraw is split into four parts across four frames. Bottom row: while panning the canvas draws at lower quality, and when the motion stops it draws at full quality.",
  },
  {
    id: "work-3-c", title: "Nine-slice shadow (interactive)", page: "/work/canvas-rendering", section: "Making every draw cheaper",
    slot: "After “Making every draw cheaper”", ratio: "4/3", master: "interactive", display: "up to 720 px wide",
    route: "code", label: "Interactive demo built for this site", status: "done",
    note: "Shadow blurred once, cut into nine pieces, stretched with sliders.", legacy: "IMG-36",
    alt: "Interactive demo: a card with a soft shadow on a light background; width and height sliders resize it, and an overlay shows the shadow's nine pieces: four corners that never stretch, four edges that stretch one way and a center that fills.",
  },
  {
    id: "work-4-a", title: "The same program, by hand and in the platform", page: "/work/task-automation", section: "Programs, KPIs and scheduled reports",
    slot: "After “Programs, KPIs and scheduled reports”", ratio: "16/9", master: "1920 × 1080 (SVG)", display: "up to 900 px wide",
    route: "code", label: "Concept illustration", status: "done",
    note: "Mechanism only, from the case study.", legacy: "IMG-40",
    alt: "Two rows. By hand: write the plan, assign work one by one, chase status, update the tracker. In the programs module: pick a template, milestones and tasks generated, owners and due dates assigned, reminders sent, and a dashboard of to do, in progress, overdue and complete.",
  },
  {
    id: "work-4-b", title: "Document to form: suggest, review, confirm (interactive)", page: "/work/task-automation", section: "From documents to forms",
    slot: "After “From documents to forms”", ratio: "16/10", master: "interactive", display: "up to 900 px wide",
    route: "code", label: "Interactive demo built for this site, with fictional data. Not a SmarterD screenshot", status: "done",
    note: "Fictional contract and companies. Hovering a value highlights its source passage; values must be accepted or edited before saving.", legacy: "IMG-41",
    alt: "Interactive demo: a fictional services contract on the left with highlighted passages, and on the right six suggested vendor-record values, each with Accept and Edit. Focusing a value highlights the passage it came from; saving unlocks once every value is confirmed.",
  },
  {
    id: "work-4-d", title: "Compliance review: one control at a time (interactive)", page: "/work/task-automation", section: "Compliance assessments",
    slot: "After \u201cCompliance assessments\u201d", ratio: "16/10", master: "interactive", display: "up to 900 px wide",
    route: "code", label: "Interactive demo built for this site, with fictional data. Not a SmarterD screenshot", status: "done",
    note: "Fictional policies, controls and answers. The reviewer has chosen 5 of 6 policies; each AI draft is confirmed or edited, then the next control opens; submit unlocks when all six are done.",
    alt: "Interactive demo: a compliance review with fictional data. The chosen source policies sit across the top, a list of six controls with their review status on the left, and the current control on the right with its question, the AI-drafted answer, the policy it was drafted from, and Confirm and Edit buttons. Confirming moves to the next control; Submit assessment unlocks when all six are done.",
  },
  {
    id: "work-4-f", title: "Program KPIs and a scheduled report", page: "/work/task-automation", section: "Programs, KPIs and scheduled reports",
    slot: "After \u201cPrograms, KPIs and scheduled reports\u201d", ratio: "16/10", master: "HTML, scales with width", display: "up to 900 px wide",
    route: "code", label: "Illustration with fictional data, not a SmarterD screenshot", status: "done",
    note: "Fictional program, KPIs, people and dates.",
    alt: "Illustration of a fictional enterprise app: the program 'Vendor risk review FY25' with four KPI tiles, each with a target and an on-track or off-track label (18 of 24 vendors assessed, 92% of tasks on time, 5 open high and critical risks against a target of 3 or fewer, 11 days to close a finding), a scheduled weekly status report sent every Monday at 8:00 to four people with a small report preview, and a list of the last three sends.",
  },
  {
    id: "work-4-c", title: "Risk assessment: questionnaire to register", page: "/work/task-automation", section: "Risk assessments",
    slot: "After \u201cRisk assessments\u201d", ratio: "16/10", master: "HTML, scales with width", display: "up to 900 px wide",
    route: "code", label: "Illustration with fictional data, not a SmarterD screenshot", status: "done",
    note: "Fictional vendor, questions, risks and owners. Score = likelihood × impact.",
    alt: "Illustration of a fictional enterprise app: a vendor risk assessment for Northbeam Logistics. On the left, a questionnaire with 22 of 24 answered and answers marked yes, no or partly. On the right, the risk register with a five-by-five likelihood and impact grid and four risks, each with likelihood, impact, a score and an owner: MFA not enforced for vendor admins (16, critical), customer data outside approved regions (12, high), incident response plan not tested (9, high) and subprocessor list out of date (4, low).",
  },
  {
    id: "work-4-e", title: "Suggested ticket fixes: confirm or change (interactive)", page: "/work/task-automation", section: "Suggested ticket fixes",
    slot: "After \u201cSuggested ticket fixes\u201d", ratio: "16/10", master: "interactive", display: "up to 900 px wide",
    route: "code", label: "Interactive demo built for this site, with fictional data. Not a SmarterD screenshot", status: "done",
    note: "Fictional tickets and fixes. Each AI suggestion is confirmed or changed, then the next ticket opens.",
    alt: "Interactive demo: a service desk with three fictional new tickets on the left and the open ticket on the right, showing its message, an AI-suggested category and fix, and Confirm and Change buttons. Change lets you pick another category and rewrite the fix before confirming; confirming opens the next ticket.",
  },
  {
    id: "work-4-g", title: "The AI suggests, a person decides", page: "/work/task-automation", section: "The AI suggests, a person decides",
    slot: "After \u201cThe AI suggests, a person decides\u201d", ratio: "16/9", master: "HTML, scales with width", display: "up to 900 px wide",
    route: "code", label: "Concept illustration", status: "done",
    note: "Pattern from the case study, across three workflows.",
    alt: "Diagram with three rows. Vendor contract: the software extracts the terms into a stepped form, a person accepts or edits each value, and the vendor record is saved. Compliance control: the software drafts an answer from the chosen policies, a reviewer confirms or edits each answer, and the assessment is submitted. Service ticket: the software suggests a category or a fix, a person confirms or changes it, and the ticket is updated. The person-decides column is highlighted.",
  },
  {
    id: "work-5-a", title: "Seven modules, four areas, one shared foundation", page: "/work/security-platform", section: "Leading product and frontend, 2020\u20132024",
    slot: "After “Leading product and frontend, 2020–2024”", ratio: "16/9", master: "1920 × 1080 (SVG)", display: "up to 900 px wide",
    route: "code", label: "Concept illustration", status: "done",
    note: "Areas from the case study; module names withheld.", legacy: "IMG-38",
    alt: "Diagram: customer requirements at the top; four areas (risk, compliance, vulnerability management, operational automation) holding seven modules; a shared design system underneath with reusable components, shared patterns, dashboards and AI-assisted workflows.",
  },
  {
    id: "work-5-b", title: "One component library across the modules", page: "/work/security-platform", section: "Leading product and frontend, 2020\u20132024",
    slot: "After \u201cLeading product and frontend, 2020\u20132024\u201d", ratio: "16/10", master: "HTML, scales with width", display: "up to 900 px wide",
    route: "code", label: "Illustration with fictional components, not SmarterD's library", status: "done",
    note: "Replaces the duplicate risk dashboard. Same three parts (button, status label, table row) in three modules, before and after the redesign. Styles invented.", legacy: "IMG-39",
    alt: "Before and after. Before: three module cards (risk, compliance, programs) each draw the same button, status label and table row in a different style, with different colours, corners, sizes and capitals. After: the same three cards use one shared button, one status label and one table row.",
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
