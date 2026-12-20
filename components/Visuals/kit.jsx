// Shared visual language for every image on the site that is built in code.
//
// Two worlds, one stage:
//  - "Studio" (VibeIQ chapters): the site's own dark canvas, a faint dot grid like a design canvas, mint for
//    the thing that matters in the frame (the edit, the change, the viewport), lilac for a second person.
//  - "Enterprise" (SmarterD chapters): a fictional light-theme business app sitting on the dark stage, in a
//    calm product blue, so it reads as ordinary enterprise software and never as Julian's brand or SmarterD's.
// Rules: one idea per image, mint under ~10% of the frame, no logos, fictional names and data only.

export const C = {
  canvas: "#1c1c22",
  surface: "#232329",
  raised: "#2b2b33",
  line: "rgba(255,255,255,0.10)",
  lineStrong: "rgba(255,255,255,0.22)",
  text: "#ffffff",
  dim: "rgba(255,255,255,0.62)",
  faint: "rgba(255,255,255,0.38)",
  mint: "#00ff99",
  lilac: "#b9a8ff",
  amber: "#ffc46b",
};

// Garment and card colours used across the AI-editing and canvas images.
export const SWATCH = {
  sage: "#8fa98a",
  terracotta: "#c8693f",
  oat: "#d8ccb2",
  navy: "#4a5f8f",
  slate: "#7b8597",
  rose: "#c98f9a",
};

// Fictional product cards shared by the canvas images.
export const CARDS = {
  tote: { name: "Tote", color: SWATCH.sage },
  cap: { name: "Cap", color: SWATCH.navy },
  scarf: { name: "Scarf", color: SWATCH.oat },
  boot: { name: "Boot", color: SWATCH.terracotta },
};

// Fictional enterprise app palette (light theme).
export const E = {
  bg: "#f4f5f8",
  panel: "#ffffff",
  border: "#e2e5eb",
  text: "#1b2230",
  muted: "#5f6b7d",
  faint: "#98a2b3",
  brand: "#3561e6",
  brandSoft: "#e9eefc",
  ok: "#11875a",
  okSoft: "#e3f5ec",
  warn: "#b45309",
  warnSoft: "#fdf1dc",
  bad: "#c4321f",
  badSoft: "#fce8e4",
  sans: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
};

export const DotGrid = ({ id, size = 32, opacity = 0.07 }) => (
  <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
    <circle cx={size / 2} cy={size / 2} r="1.3" fill="#fff" fillOpacity={opacity} />
  </pattern>
);

// Full-bleed background for a studio SVG.
export const StudioBg = ({ id, w, h }) => (
  <>
    <defs>
      <DotGrid id={id} />
    </defs>
    <rect width={w} height={h} fill={C.canvas} />
    <rect width={w} height={h} fill={`url(#${id})`} />
  </>
);

// Responsive SVG wrapper. Decorative text inside is mirrored by `alt`.
export const Svg = ({ w, h, alt, children, className = "" }) => (
  <svg
    viewBox={`0 0 ${w} ${h}`}
    role="img"
    aria-label={alt}
    className={`block w-full h-auto rounded-lg ${className}`}
    style={{ fontFamily: "inherit" }}
  >
    {children}
  </svg>
);

// HTML stage that scales like an image: 1em = 1/units of its width (default 60: 16px at 960px wide).
export const Stage = ({ ratio, alt, children, className = "", style, units = 60 }) => (
  <div
    role={alt ? "img" : undefined}
    aria-label={alt}
    className={`relative w-full overflow-hidden rounded-lg ${className}`}
    style={{ aspectRatio: ratio, containerType: "inline-size", ...style }}
  >
    <div className="absolute inset-0" style={{ fontSize: `${100 / units}cqw`, lineHeight: 1.35 }}>
      {children}
    </div>
  </div>
);

// ---------- Sweater: a fictional knit crewneck used by the AI-editing images ----------
// Local coordinates: 500 × 440. Sleeves are separate shapes so one region can be edited.
export const SWEATER = {
  body: "M190 40 C215 70 285 70 310 40 L372 62 Q384 70 386 84 L384 410 Q250 426 116 410 L114 84 Q116 70 128 62 Z",
  sleeveR: "M372 62 L430 92 Q452 104 460 130 L496 330 Q498 340 488 344 L446 356 Q438 357 435 348 L392 196 L384 190 Q382 130 372 62 Z",
  sleeveL: "M128 62 L70 92 Q48 104 40 130 L4 330 Q2 340 12 344 L54 356 Q62 357 65 348 L108 196 L116 190 Q118 130 128 62 Z",
  neck: "M190 40 C215 70 285 70 310 40 L296 35 C276 57 224 57 204 35 Z",
  neckBack: "M204 35 C224 57 276 57 296 35 C272 27 228 27 204 35 Z",
  hem: "M114 384 L386 384 L384 410 Q250 426 116 410 Z",
  cuffR: "M446 356 L488 344 Q498 340 496 330 L491 306 L440 320 Z",
  cuffL: "M54 356 L12 344 Q2 340 4 330 L9 306 L60 320 Z",
  bboxL: [2, 62, 128, 357],
};

export const SweaterDefs = ({ p }) => (
  <defs>
    <pattern id={`${p}-rib`} width="9" height="12" patternUnits="userSpaceOnUse">
      <path d="M4.5 0 V12" stroke="#000" strokeOpacity="0.16" strokeWidth="2" />
      <path d="M1 0 V12" stroke="#fff" strokeOpacity="0.07" strokeWidth="1" />
    </pattern>
    <linearGradient id={`${p}-shade`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
      <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
      <stop offset="1" stopColor="#000" stopOpacity="0.28" />
    </linearGradient>
  </defs>
);

const Knit = ({ d, fill, p }) => (
  <>
    <path d={d} fill={fill} />
    <path d={d} fill={`url(#${p}-rib)`} />
    <path d={d} fill={`url(#${p}-shade)`} />
  </>
);

// Draw a sweater. `p` is a unique id prefix (SweaterDefs must be rendered once with the same prefix).
export const Sweater = ({ p, body, sleeveL = body, sleeveR = body, transform }) => (
  <g transform={transform}>
    <ellipse cx="250" cy="430" rx="210" ry="12" fill="#000" opacity="0.28" />
    <Knit d={SWEATER.sleeveL} fill={sleeveL} p={p} />
    <Knit d={SWEATER.sleeveR} fill={sleeveR} p={p} />
    <Knit d={SWEATER.body} fill={body} p={p} />
    <path d={SWEATER.neckBack} fill={body} />
    <path d={SWEATER.neckBack} fill="#000" opacity="0.45" />
    <path d={SWEATER.neck} fill="#000" opacity="0.2" />
    <path d={SWEATER.hem} fill="#000" opacity="0.16" />
    <path d={SWEATER.cuffL} fill="#000" opacity="0.18" />
    <path d={SWEATER.cuffR} fill="#000" opacity="0.18" />
  </g>
);

// Mouse pointer with a name tag.
export const Cursor = ({ x, y, color, name, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M0 0 L0 30 L8 23 L14 37 L20 34 L14 21 L25 21 Z" fill={color} stroke={C.canvas} strokeWidth="2.5" strokeLinejoin="round" />
    {name && (
      <g transform="translate(20 36)">
        <rect width={name.length * 13 + 22} height="30" rx="8" fill={color} />
        <text x="11" y="20.5" fontSize="18" fontWeight="700" fill={C.canvas}>{name}</text>
      </g>
    )}
  </g>
);

// Small rounded label chip for studio SVGs.
export const Chip = ({ x, y, text, color = C.dim, border = C.lineStrong, bg = C.surface, size = 20, dot }) => {
  const w = text.length * size * 0.6 + (dot ? 46 : 28);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={size * 1.8} rx={size * 0.9} fill={bg} stroke={border} strokeWidth="1.5" />
      {dot && <circle cx={size * 0.95} cy={size * 0.9} r={size * 0.28} fill={dot} />}
      <text x={dot ? size * 1.6 : 14} y={size * 1.22} fontSize={size} fill={color}>{text}</text>
    </g>
  );
};

// Deterministic pseudo-random numbers, so server and client renders match.
export const rng = (seed) => {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};
