// "Board" vocabulary for the canvas case studies (work-2, work-3): floating cards on a dot grid, product
// tiles with a garment glyph on a soft tint, skeleton text bars, a swatch fan, a sticky note and multiplayer
// cursors with pill labels. The language of a design board loading in, redrawn in the site's own dark
// palette: charcoal cards, mint only for the thing that matters, lilac for a second person. No logos,
// fictional items only.
import { C, SWATCH } from "./kit";

// Garment glyphs on a 24 × 24 box. Each is a single filled path, so SVG and canvas (Path2D) can share them.
export const GLYPH = {
  tee: "M8 3 L4.5 4.6 L1.8 8.6 L5 11 L6.4 9.6 V21 H17.6 V9.6 L19 11 L22.2 8.6 L19.5 4.6 L16 3 C15 5.2 9 5.2 8 3 Z",
  pants: "M6 3 H18 L19.6 21 H14 L12 10.5 L10 21 H4.4 Z",
  dress: "M9.2 2.5 H14.8 L14 7.4 L19 21 H5 L10 7.4 Z",
  boot: "M6.5 3 H12.5 V12 C15.5 13 19.8 13.8 21 16.4 V20.5 H6.5 Z",
  bag: "M4.6 8.6 H19.4 L20.4 21 H3.6 Z M8.4 8.6 V6.6 A3.6 3.6 0 0 1 15.6 6.6 V8.6 H14 V6.6 A2 2 0 0 0 10 6.6 V8.6 Z",
  cap: "M3.5 16 C3.5 9.6 7.4 6 12 6 C16.6 6 20.5 9.6 20.5 16 Z M12 16 H22.5 V18 H12 Z",
  scarf: "M5 4 H19 V8.5 H14 L15.4 21 H10.8 L10 8.5 H5 Z",
};

// The fictional product cards used across the canvas images.
export const PRODUCTS = {
  tote: { name: "Tote", color: SWATCH.sage, glyph: "bag" },
  cap: { name: "Cap", color: SWATCH.navy, glyph: "cap" },
  scarf: { name: "Scarf", color: SWATCH.oat, glyph: "scarf" },
  boot: { name: "Boot", color: SWATCH.terracotta, glyph: "boot" },
  tee: { name: "Tee", color: SWATCH.rose, glyph: "tee" },
  jeans: { name: "Jeans", color: SWATCH.slate, glyph: "pants" },
  dress: { name: "Dress", color: SWATCH.sage, glyph: "dress" },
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

// Garment glyph centred in a box.
export const Glyph = ({ name, x, y, size, color }) => (
  <path d={GLYPH[name]} fill={color} transform={`translate(${x} ${y}) scale(${size / 24})`} />
);

// Product tile: soft tint, garment glyph, skeleton caption. Optional name instead of the caption.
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
