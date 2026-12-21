// "Board" vocabulary for the canvas case studies (work-2, work-3): floating cards on a dot grid, card
// tiles with a simple glyph on a soft tint, skeleton text bars, a swatch fan, a sticky note and multiplayer
// cursors with pill labels. The language of a design board loading in, redrawn in the site's own dark
// palette: charcoal cards, mint only for the thing that matters, lilac for a second person. No logos,
// fictional items only.
import { C, SWATCH } from "./kit";

// Neutral board glyphs on a 24 × 24 box. Each is a single filled path, so SVG and canvas (Path2D) can share them.
export const GLYPH = {
  photo: "M2 19.5 L8.5 10 L12.6 15.2 L15.6 11.6 L22 19.5 Z M14.5 6.5 a2.5 2.5 0 1 0 5 0 a2.5 2.5 0 1 0 -5 0 Z",
  chart: "M3 21 V13 H7.5 V21 Z M9.75 21 V7 H14.25 V21 Z M16.5 21 V3 H21 V21 Z",
  note: "M4 3.5 H20 V6 H4 Z M4 8.5 H20 V11 H4 Z M4 13.5 H20 V16 H4 Z M4 18.5 H13.5 V21 H4 Z",
  shape: "M7 2 L11.5 10 H2.5 Z M13 8 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 Z M2.5 12.5 H11.5 V21.5 H2.5 Z",
  star: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
  pin: "M12 2 C7.6 2 4.5 5.3 4.5 9.4 C4.5 14.8 12 22 12 22 C12 22 19.5 14.8 19.5 9.4 C19.5 5.3 16.4 2 12 2 Z",
  bolt: "M13.5 2 L4.5 13.5 H11 L9.5 22 L19.5 10 H13 Z",
};

// The fictional cards used across the canvas images: generic board content, no products.
export const PRODUCTS = {
  photo: { name: "Photo", color: SWATCH.sage, glyph: "photo" },
  chart: { name: "Chart", color: SWATCH.navy, glyph: "chart" },
  note: { name: "Notes", color: SWATCH.oat, glyph: "note" },
  shape: { name: "Shapes", color: SWATCH.terracotta, glyph: "shape" },
  star: { name: "Star", color: SWATCH.rose, glyph: "star" },
  pin: { name: "Pin", color: SWATCH.slate, glyph: "pin" },
  bolt: { name: "Bolt", color: SWATCH.sage, glyph: "bolt" },
};
export const PRODUCT_LIST = Object.values(PRODUCTS);

// Card surfaces: a touch lighter than the site's surface so they read as lifted off the board.
export const B = {
  card: "#26262e",
  cardLine: "rgba(255,255,255,0.09)",
  tile: "#2e2e37",
  skeleton: "rgba(255,255,255,0.14)",
  skeletonSoft: "rgba(255,255,255,0.08)",
  sticky: "#ffc46b",
};

// Shared defs: soft drop shadow for floating cards and a faint glow behind the cluster. `p` = unique id prefix.
export const BoardDefs = ({ p, glow = { cx: "55%", cy: "45%", r: "60%" } }) => (
  <defs>
    <filter id={`${p}-lift`} x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#000" floodOpacity="0.42" />
    </filter>
    <radialGradient id={`${p}-glow`} cx={glow.cx} cy={glow.cy} r={glow.r}>
      <stop offset="0" stopColor="#fff" stopOpacity="0.06" />
      <stop offset="0.6" stopColor="#fff" stopOpacity="0.015" />
      <stop offset="1" stopColor="#fff" stopOpacity="0" />
    </radialGradient>
    <pattern id={`${p}-dots`} width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="14" cy="14" r="1.3" fill="#fff" fillOpacity="0.08" />
    </pattern>
  </defs>
);

// Full-bleed board background: canvas colour, glow, dot grid.
export const BoardBg = ({ p, w, h, glow }) => (
  <>
    <BoardDefs p={p} glow={glow} />
    <rect width={w} height={h} fill={C.canvas} />
    <rect width={w} height={h} fill={`url(#${p}-glow)`} />
    <rect width={w} height={h} fill={`url(#${p}-dots)`} />
  </>
);

// Two skeleton bars standing in for a title and a subtitle.
export const Skeleton = ({ x, y, w, s = 1, rows = 2 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w * 0.72} height={5 * s} rx={2.5 * s} fill={B.skeleton} />
    {rows > 1 && <rect y={10 * s} width={w * 0.44} height={4 * s} rx={2 * s} fill={B.skeletonSoft} />}
  </g>
);

// A floating card: lifted, rounded, with a header (dot + skeleton bar, or a short title).
export const FloatCard = ({ p, x, y, w, h, title, dot = C.faint, stroke = B.cardLine, strokeWidth = 1.5, header = true, hs = 1, children, className }) => (
  <g transform={`translate(${x} ${y})`} className={className}>
    <rect width={w} height={h} rx={16 * hs} fill={B.card} stroke={stroke} strokeWidth={strokeWidth} filter={`url(#${p}-lift)`} />
    {header && (
      <g transform={`translate(${18 * hs} ${20 * hs})`}>
        <rect width={10 * hs} height={10 * hs} rx={2.5 * hs} fill={dot} />
        {title ? (
          <text x={20 * hs} y={9.5 * hs} fontSize={17 * hs} fill={C.dim}>{title}</text>
        ) : (
          <rect x={20 * hs} y={2 * hs} width={Math.min(140 * hs, w * 0.4)} height={6 * hs} rx={3 * hs} fill={B.skeleton} />
        )}
      </g>
    )}
    {children}
  </g>
);

// Glyph centred in a box.
export const Glyph = ({ name, x, y, size, color }) => (
  <path d={GLYPH[name]} fill={color} transform={`translate(${x} ${y}) scale(${size / 24})`} />
);

// Card tile: soft tint, glyph, skeleton caption. Optional name instead of the caption.
export const Tile = ({ x, y, w, h, product, name, hot, hotColor = C.mint, className }) => {
  const img = h * 0.62;
  const g = Math.min(w, img) * 0.58;
  return (
    <g transform={`translate(${x} ${y})`} className={className}>
      <rect width={w} height={h} rx={Math.max(4, w * 0.07)} fill={B.tile} stroke={hot ? hotColor : "rgba(255,255,255,0.10)"} strokeWidth={hot ? 3 : 1} />
      <rect x={w * 0.07} y={w * 0.07} width={w * 0.86} height={img - w * 0.07} rx={Math.max(3, w * 0.05)} fill={product.color} fillOpacity="0.3" />
      <Glyph name={product.glyph} x={(w - g) / 2} y={(img + w * 0.07 - g) / 2} size={g} color={product.color} />
      {name ? (
        <text x={w * 0.08} y={img + (h - img) * 0.62} fontSize={Math.max(10, h * 0.13)} fontWeight="700" fill={C.text}>{name}</text>
      ) : (
        <Skeleton x={w * 0.08} y={img + (h - img) * 0.28} w={w * 0.84} s={Math.max(0.6, w / 110)} />
      )}
    </g>
  );
};

// A fan of colour chips, pivoting from the bottom left.
export const SwatchFan = ({ x, y, s = 1, colors = [SWATCH.terracotta, SWATCH.oat, SWATCH.sage, SWATCH.navy], className }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} className={className}>
    {colors.map((c, i) => (
      <g key={c} transform={`rotate(${-18 + i * 12} 0 120)`} className="bi-fan" style={{ "--i": i }}>
        <rect x={i * 6} y="0" width="64" height="88" rx="8" fill={B.card} stroke={B.cardLine} />
        <rect x={i * 6 + 5} y="5" width="54" height="58" rx="5" fill={c} />
        <rect x={i * 6 + 8} y="70" width="30" height="5" rx="2.5" fill={B.skeleton} />
      </g>
    ))}
  </g>
);

// Sticky note with three handwritten-ish bars.
export const Sticky = ({ x, y, s = 1, rotate = -4, className }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`} className={className}>
    <rect width="120" height="112" rx="6" fill={B.sticky} fillOpacity="0.9" />
    <path d="M0 98 L22 112 L0 112 Z" fill="#000" fillOpacity="0.12" />
    {[30, 50, 70].map((yy, i) => (
      <rect key={yy} x="16" y={yy} width={[80, 64, 46][i]} height="6" rx="3" fill="#1c1c22" fillOpacity="0.35" />
    ))}
  </g>
);

// Multiplayer cursor: small pointer with a rounded pill label.
export const PillCursor = ({ x, y, color, name, s = 1, className }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} className={className}>
    <path d="M0 0 L0 22 L6 17 L10.5 27 L15 25 L10.5 15.5 L18 15.5 Z" fill={color} stroke={C.canvas} strokeWidth="2" strokeLinejoin="round" />
    {name ? (
      <g transform="translate(14 22)">
        <rect width={name.length * 11 + 24} height="26" rx="13" fill={color} />
        <text x="12" y="18" fontSize="15" fontWeight="700" fill={C.canvas}>{name}</text>
      </g>
    ) : (
      <rect x="14" y="22" width="34" height="14" rx="7" fill={color} />
    )}
  </g>
);
