import { C, SWATCH, StudioBg, Svg, Chip, rng, Sweater, SweaterDefs } from "./kit";
import { B, BoardBg, GLYPH, PillCursor, Sticky } from "./board";
import BuildIn from "./BuildIn";

// ---------- work-3 cover: a huge board, split into cached sections; only what's in view is drawn ----------
const COLS = 8;
const ROWS = 5;
const X0 = 80;
const Y0 = 90;
const SW = 180; // section size in the 1600 × 1000 frame
const SH = 164;

// Each section holds 2–3 frames (moodboards) that tile it without overlapping. Tiles inside a frame are a
// pattern fill, so thousands of cards cost a handful of nodes.
const clusters = (() => {
  const r = rng(11);
  const out = [];
  const pad = 9;
  const gap = 8;
  for (let row = 0; row < ROWS; row++)
    for (let col = 0; col < COLS; col++) {
      const n = 2 + Math.floor(r() * 2);
      const across = r() < 0.5; // side by side, or stacked
      const weights = Array.from({ length: n }, () => 0.7 + r() * 0.8);
      const sum = weights.reduce((a, b) => a + b, 0);
      const span = (across ? SW : SH) - 2 * pad - (n - 1) * gap;
      let at = pad;
      weights.forEach((wt) => {
        const len = Math.floor((span * wt) / sum);
        const cross = (across ? SH : SW) - 2 * pad;
        const shrink = Math.floor(r() * cross * 0.25); // ragged, like real boards
        const x = X0 + col * SW + (across ? at : pad);
        const y = Y0 + row * SH + (across ? pad : at);
        out.push({ x, y, w: across ? len : cross - shrink, h: across ? cross - shrink : len, p: Math.floor(r() * 4) });
        at += len + gap;
      });
    }
  return out;
})();

const VIEW = { x: X0 + 2 * SW + 70, y: Y0 + SH + 50, w: 3 * SW - 20, h: 2 * SH + 10 };
const DIRTY = [
  [3, 1],
  [4, 2],
];

const KINDS = [
  { color: SWATCH.sage, glyph: "bag" },
  { color: SWATCH.navy, glyph: "cap" },
  { color: SWATCH.oat, glyph: "scarf" },
  { color: SWATCH.terracotta, glyph: "boot" },
];

export function Work3Cover({ alt }) {
  const inView = (c) => c.x < VIEW.x + VIEW.w && c.x + c.w > VIEW.x && c.y < VIEW.y + VIEW.h && c.y + c.h > VIEW.y;
  const col = (c) => Math.floor((c.x - X0) / SW);
  // each cluster is a small frame: a lifted card with a header bar, filled with product tiles
  const frame = (c, i, pat) => (
    <g key={i} className="bi-fill" style={{ "--i": col(c) }}>
      <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="5" fill={B.card} stroke={B.cardLine} />
      <rect x={c.x + 6} y={c.y + 6} width="5" height="5" rx="1.2" fill={C.faint} />
      <rect x={c.x + 15} y={c.y + 7} width={Math.min(40, c.w * 0.4)} height="3" rx="1.5" fill={B.skeleton} />
      <rect x={c.x + 4} y={c.y + 15} width={c.w - 8} height={c.h - 19} fill={`url(#w3c-${pat}${c.p})`} />
    </g>
  );
  return (
    <BuildIn>
      <Svg w={1600} h={1000} alt={alt}>
        <BoardBg p="w3c" w={1600} h={1000} />
        <defs>
          {KINDS.map((k, i) => (
            <g key={i}>
              {/* far: tiles as plain coloured blocks */}
              <pattern id={`w3c-s${i}`} width="9" height="11" patternUnits="userSpaceOnUse">
                <rect x="1" y="1" width="7" height="9" rx="1" fill={k.color} />
              </pattern>
              {/* in the viewport: drawn as real product tiles */}
              <pattern id={`w3c-d${i}`} width="18" height="22" patternUnits="userSpaceOnUse">
                <rect x="1" y="1" width="16" height="20" rx="2.5" fill={B.tile} />
                <rect x="2.5" y="2.5" width="13" height="11" rx="1.5" fill={k.color} fillOpacity="0.22" />
                <path d={GLYPH[k.glyph]} fill={k.color} transform="translate(4.5 3.5) scale(0.375)" />
                <rect x="3" y="16" width="9" height="2" rx="1" fill={B.skeleton} />
              </pattern>
            </g>
          ))}
          <clipPath id="w3c-view">
            <rect x={VIEW.x} y={VIEW.y} width={VIEW.w} height={VIEW.h} />
          </clipPath>
        </defs>

        <g className="bi">
          <rect x={X0} y={Y0} width={COLS * SW} height={ROWS * SH} rx="14" fill={C.surface} stroke={B.cardLine} strokeWidth="1.5" filter="url(#w3c-lift)" />
        </g>
        {clusters.map((c, i) => frame(c, i, "s"))}
        <g clipPath="url(#w3c-view)">{clusters.map((c, i) => (inView(c) ? frame(c, `v${i}`, "d") : null))}</g>

        <g className="bi" style={{ "--i": 5 }}>
          {/* culled: everything outside the viewport is dimmed */}
          <path
            fillRule="evenodd"
            fill={C.canvas}
            fillOpacity="0.66"
            d={`M${X0} ${Y0} h${COLS * SW} v${ROWS * SH} h${-COLS * SW} Z M${VIEW.x} ${VIEW.y} v${VIEW.h} h${VIEW.w} v${-VIEW.h} Z`}
          />
          {/* section grid */}
          {Array.from({ length: COLS - 1 }, (_, i) => (
            <path key={`c${i}`} d={`M${X0 + (i + 1) * SW} ${Y0} V ${Y0 + ROWS * SH}`} stroke="#fff" strokeOpacity="0.2" strokeDasharray="5 7" />
          ))}
          {Array.from({ length: ROWS - 1 }, (_, i) => (
            <path key={`r${i}`} d={`M${X0} ${Y0 + (i + 1) * SH} H ${X0 + COLS * SW}`} stroke="#fff" strokeOpacity="0.2" strokeDasharray="5 7" />
          ))}
        </g>

        <g className="bi" style={{ "--i": 7 }}>
          {/* dirty sections: the only ones re-rendered this frame */}
          {DIRTY.map(([c, r]) => (
            <rect key={`${c}-${r}`} x={X0 + c * SW + 2} y={Y0 + r * SH + 2} width={SW - 4} height={SH - 4} fill={C.mint} fillOpacity="0.16" stroke={C.mint} strokeWidth="3" />
          ))}
          {/* viewport */}
          <rect x={VIEW.x} y={VIEW.y} width={VIEW.w} height={VIEW.h} fill="none" stroke={C.mint} strokeWidth="4" rx="4" />
          <Chip x={VIEW.x} y={VIEW.y - 48} text="viewport: drawn" color={C.canvas} bg={C.mint} border={C.mint} size={22} />
        </g>
        <Sticky x={X0 + COLS * SW - 118} y={Y0 - 52} s={0.95} rotate={5} className="bi-cur" />
        <PillCursor x={X0 + 4 * SW + 70} y={Y0 + 2 * SH + 60} color={C.lilac} name="Ben" s={1.4} className="bi-cur" />

        {/* legend */}
        <g transform={`translate(${X0} ${Y0 + ROWS * SH + 44})`} fontSize="22">
          <rect width="22" height="22" rx="4" fill={C.surface} stroke="#fff" strokeOpacity="0.35" strokeDasharray="4 4" />
          <text x="34" y="18" fill={C.dim}>cached section</text>
          <rect x="270" width="22" height="22" rx="4" fill={C.mint} fillOpacity="0.2" stroke={C.mint} strokeWidth="2" />
          <text x="304" y="18" fill={C.dim}>re-rendered after an edit</text>
          <rect x="680" width="22" height="22" rx="4" fill={C.canvas} stroke={C.lineStrong} />
          <text x="714" y="18" fill={C.dim}>culled: outside the view, not drawn</text>
        </g>
      </Svg>
    </BuildIn>
  );
}

// ---------- work-3-b: the same card at three zoom levels ----------
const LEVELS = [
  { name: "Zoomed out", detail: "Simplified shapes", image: "small image" },
  { name: "Mid zoom", detail: "Cards, text as bars", image: "medium image" },
  { name: "Close up", detail: "Full detail and text", image: "full-size image" },
];

const MiniCard = ({ x, y, s, level, color, p }) => {
  if (level === 0) return <rect x={x} y={y} width={22 * s} height={28 * s} rx={1} fill={color} />;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect width="22" height="28" rx="2" fill={C.raised} />
      {level === 2 ? (
        <>
          <rect x="1.6" y="1.6" width="18.8" height="15" rx="1.5" fill="#e9e5dd" />
          <Sweater p={p} body={color} transform="translate(3.2 3) scale(0.031)" />
          <text x="2" y="22.5" fontSize="3.4" fill={C.text} fontWeight="700">Knit crew</text>
          <text x="2" y="26.2" fontSize="2.8" fill={C.dim}>Sage · v3</text>
        </>
      ) : (
        <>
          <rect x="2" y="2" width="18" height="15" rx="1.5" fill={color} />
          <rect x="2" y="20" width="13" height="2.4" rx="1.2" fill="#fff" fillOpacity="0.25" />
          <rect x="2" y="24" width="8" height="2" rx="1" fill="#fff" fillOpacity="0.15" />
        </>
      )}
    </g>
  );
};

export function Work3Zoom({ alt }) {
  const colors = [SWATCH.sage, SWATCH.navy, SWATCH.oat, SWATCH.terracotta, SWATCH.rose];
  const panel = { w: 216, h: 236 };
  const grid = [
    { s: 1.2, cols: 7, rows: 6, gap: 4 },
    { s: 3, cols: 3, rows: 2, gap: 8 },
    { s: 7.4, cols: 1, rows: 1, gap: 0 },
  ];
  return (
    <Svg w={720} h={380} alt={alt}>
      <StudioBg id="w3z-dots" w={720} h={380} />
      <SweaterDefs p="w3z" />
      {LEVELS.map((l, i) => {
        const px = 18 + i * 234;
        const g = grid[i];
        const cw = 22 * g.s + g.gap;
        const ch = 28 * g.s + g.gap;
        const ox = px + (panel.w - (g.cols * cw - g.gap)) / 2;
        const oy = 66 + (panel.h - (g.rows * ch - g.gap)) / 2;
        const cards = [];
        for (let r = 0; r < g.rows; r++)
          for (let c = 0; c < g.cols; c++)
            cards.push(<MiniCard key={`${r}-${c}`} x={ox + c * cw} y={oy + r * ch} s={g.s} level={i} color={colors[(r * g.cols + c) % colors.length]} p="w3z" />);
        return (
          <g key={l.name}>
            <text x={px} y="30" fontSize="17" fill={i === 2 ? C.mint : C.text} fontWeight="700">{l.name}</text>
            <text x={px} y="52" fontSize="14" fill={C.dim}>{l.detail}</text>
            <rect x={px} y="66" width={panel.w} height={panel.h} rx="12" fill={C.surface} stroke={i === 2 ? C.mint : C.line} strokeWidth="1.5" />
            {cards}
            <Chip x={px} y={318} text={l.image} size={14} color={C.dim} dot={i === 2 ? C.mint : C.faint} />
            {i < 2 && <path d={`M${px + panel.w + 4} 184 h 10 m-5 -5 l5 5 l-5 5`} fill="none" stroke={C.faint} strokeWidth="2" />}
          </g>
        );
      })}
    </Svg>
  );
}
