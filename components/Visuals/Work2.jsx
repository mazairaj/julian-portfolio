import { C, CARDS, StudioBg, Svg, Cursor, Chip } from "./kit";
import { Panel } from "./Work1Figures";


// A stack of overlapping cards drawn bottom → top.
const Stack = ({ x, y, order, s = 1, highlight }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {order.map((id, i) => {
      const c = CARDS[id];
      const cx = i * 46;
      const cy = i * 40;
      const hot = id === highlight;
      return (
        <g key={id} transform={`translate(${cx} ${cy})`}>
          <rect width="230" height="170" rx="16" fill={C.raised} stroke={hot ? C.mint : C.lineStrong} strokeWidth={hot ? 4 : 1.5} />
          <text x="18" y="31" fontSize="22" fill={C.text} fontWeight="700">{c.name}</text>
          <rect x="16" y="44" width="198" height="108" rx="10" fill={c.color} />
        </g>
      );
    })}
  </g>
);

const LOG = [
  { n: 40, t: "edit text" },
  { n: 41, t: "resize" },
  { n: 42, t: "Tote → front", hot: true },
  { n: 43, t: "add image" },
];

// ---------- work-2 cover ----------
export function Work2Cover({ alt }) {
  const order = ["cap", "scarf", "boot", "tote"];
  return (
    <Svg w={1600} h={1000} alt={alt}>
      <StudioBg id="w2c-dots" w={1600} h={1000} />
      {[
        { x: 90, who: "Ana", color: C.mint },
        { x: 1030, who: "Ben", color: C.lilac },
      ].map(({ x, who, color }) => (
        <g key={who}>
          <rect x={x} y="140" width="480" height="600" rx="24" fill={C.surface} stroke={C.line} strokeWidth="2" />
          <circle cx={x + 40} cy="186" r="16" fill={color} />
          <text x={x + 68} y="194" fontSize="24" fill={C.dim}>{who}&apos;s screen</text>
          <Stack x={x + 60} y={250} order={order} s={0.92} highlight={who === "Ana" ? "tote" : undefined} />
          <Chip x={x + 40} y={672} text="same order" color={C.mint} border="rgba(0,255,153,0.45)" size={20} dot={C.mint} />
        </g>
      ))}
      <Cursor x={420} y={500} color={C.mint} name="Ana" />
      <Cursor x={1330} y={600} color={C.lilac} name="Ben" />

      {/* server sequence */}
      <g transform="translate(640 170)">
        <text x="0" y="0" fontSize="22" fill={C.faint}>Document actions</text>
        {LOG.map((e, i) => (
          <g key={e.n} transform={`translate(0 ${30 + i * 88})`}>
            <rect width="320" height="68" rx="14" fill={e.hot ? "rgba(0,255,153,0.10)" : C.surface} stroke={e.hot ? C.mint : C.line} strokeWidth={e.hot ? 3 : 1.5} />
            <text x="22" y="43" fontSize="24" fill={e.hot ? C.mint : C.faint} fontWeight="700">#{e.n}</text>
            <text x="92" y="43" fontSize="24" fill={e.hot ? C.text : C.dim}>{e.t}</text>
          </g>
        ))}
      </g>
      {/* arrows: Ana → server → everyone */}
      <defs>
        <marker id="w2c-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={C.mint} />
        </marker>
      </defs>
      <path d="M560 420 C600 420 600 410 636 405" fill="none" stroke={C.mint} strokeWidth="3" markerEnd="url(#w2c-arrow)" />
      <path d="M962 405 C1000 405 1000 420 1026 420" fill="none" stroke={C.mint} strokeWidth="3" markerEnd="url(#w2c-arrow)" />
      <text x="800" y="860" fontSize="26" fill={C.dim} textAnchor="middle">One sequence on the server.</text>
      <text x="800" y="900" fontSize="26" fill={C.text} textAnchor="middle">Every screen ends up the same.</text>
    </Svg>
  );
}

// ---------- work-2-b: one reorder, end to end ----------
const LANES = ["Ana's client", "Server", "Ben's client", "Cara's client"];
const SEQ = [
  { from: 0, to: 1, label: "{ ids: [tote], to: front }", note: "Only the moved element and its target" },
  { self: 1, label: "append #42 after #41", note: "In line with every other document action" },
  { from: 1, to: [0, 2, 3], label: "#42 Tote → front", note: "Broadcast to every client" },
  { self: "all", label: "apply #42 in order", note: "Every client converges" },
];

export function Work2Sequence({ alt }) {
  const laneX = (i) => 90 + i * 180;
  const arrow = (x1, x2, y, key) => (
    <path key={key} d={`M${x1} ${y} H ${x2 > x1 ? x2 - 5 : x2 + 5}`} stroke={C.mint} strokeWidth="2.5" markerEnd="url(#w2b-arrow)" />
  );
  return (
    <Panel alt={alt} className="!p-0 overflow-hidden">
      {/* md+: swimlane sequence diagram */}
      <svg viewBox="0 0 720 560" className="hidden md:block w-full h-auto" aria-hidden="true">
        <defs>
          <marker id="w2b-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill={C.mint} />
          </marker>
        </defs>
        {LANES.map((l, i) => (
          <g key={l}>
            <rect x={laneX(i) - 80} y="24" width="160" height="44" rx="10" fill={i === 1 ? "rgba(0,255,153,0.08)" : C.surface} stroke={i === 1 ? C.mint : C.lineStrong} strokeWidth="1.5" />
            <text x={laneX(i)} y="52" textAnchor="middle" fontSize="16" fill={i === 1 ? C.mint : C.text}>{l}</text>
            <path d={`M${laneX(i)} 68 V 540`} stroke={C.lineStrong} strokeDasharray="4 7" />
          </g>
        ))}

        {/* 1: Ana → server, small payload */}
        <rect x={laneX(0) + 6} y="94" width="232" height="30" rx="6" fill={C.canvas} stroke={C.line} />
        <text x={laneX(0) + 16} y="115" fontSize="16" fill={C.text}>{SEQ[0].label}</text>
        {arrow(laneX(0), laneX(1), 140, "a1")}
        <text x={laneX(0) + 10} y="166" fontSize="15" fill={C.dim}>{SEQ[0].note}</text>

        {/* 2: server appends to the one sequence */}
        <rect x={laneX(1) - 7} y="196" width="14" height="80" rx="4" fill={C.mint} />
        {["#40 edit text", "#41 resize"].map((t, i) => (
          <text key={t} x={laneX(1) - 18} y={218 + i * 24} fontSize="15" fill={C.faint} textAnchor="end">{t}</text>
        ))}
        <text x={laneX(1) - 18} y="266" fontSize="15" fill={C.mint} textAnchor="end" fontWeight="700">#42 reorder</text>
        <text x={laneX(1) + 20} y="226" fontSize="16" fill={C.text}>{SEQ[1].label}</text>
        <text x={laneX(1) + 20} y="250" fontSize="15" fill={C.dim}>{SEQ[1].note}</text>

        {/* 3: broadcast to every client */}
        <text x={laneX(1) + 20} y="318" fontSize="16" fill={C.text}>{SEQ[2].label}</text>
        {arrow(laneX(1), laneX(0), 340, "b0")}
        {arrow(laneX(1), laneX(2), 340, "b2")}
        <path d={`M${laneX(1)} 340 V 368`} stroke={C.mint} strokeWidth="2.5" />
        {arrow(laneX(1), laneX(3), 368, "b3")}
        <text x={laneX(1) + 20} y="396" fontSize="15" fill={C.dim}>{SEQ[2].note}</text>

        {/* 4: every client applies #42 in order */}
        {[0, 2, 3].map((t) => (
          <g key={t}>
            <rect x={laneX(t) - 70} y="430" width="140" height="44" rx="10" fill={C.surface} stroke={C.mint} strokeWidth="1.5" />
            <text x={laneX(t)} y="458" textAnchor="middle" fontSize="15" fill={C.text}>apply #42 ✓</text>
          </g>
        ))}
        <text x={laneX(1)} y="512" textAnchor="middle" fontSize="15" fill={C.dim}>{SEQ[3].note}</text>
      </svg>

      {/* phones: the same sequence as a list */}
      <ol className="md:hidden flex flex-col gap-4 p-5">
        {SEQ.map((s, i) => (
          <li key={i} className="flex gap-3">
            <span className="grid place-items-center w-7 h-7 shrink-0 rounded-full border border-accent text-accent text-xs">{i + 1}</span>
            <span className="flex flex-col gap-1">
              <span className="text-xs text-white/60">
                {s.self === "all" ? "Every client" : s.self !== undefined ? LANES[s.self] : `${LANES[s.from]} → ${Array.isArray(s.to) ? "all clients" : LANES[s.to]}`}
              </span>
              <code className="text-sm text-white">{s.label}</code>
              <span className="text-sm text-white/70">{s.note}</span>
            </span>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

// ---------- work-2-c: one presenter, many followers ----------
const Board = ({ x, y, w, h, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} rx="14" fill={C.surface} stroke={C.line} strokeWidth="1.5" />
    {children}
  </g>
);

// A few fictional cards in a grid, drawn at any scale.
const Cards = ({ ox = 0, oy = 0, s = 1, cols = 5, rows = 3 }) => {
  const colors = Object.values(CARDS).map((c) => c.color);
  const out = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      out.push(
        <g key={`${r}-${c}`} transform={`translate(${ox + c * 92 * s} ${oy + r * 96 * s})`}>
          <rect width={76 * s} height={80 * s} rx={8 * s} fill={C.raised} />
          <rect x={6 * s} y={6 * s} width={64 * s} height={44 * s} rx={5 * s} fill={colors[(r * cols + c) % colors.length]} opacity="0.9" />
          <rect x={6 * s} y={58 * s} width={40 * s} height={8 * s} rx={4 * s} fill="#fff" fillOpacity="0.18" />
        </g>
      );
  return out;
};

export function Work2Presenter({ alt }) {
  return (
    <Svg w={960} h={560} alt={alt}>
      <StudioBg id="w2p-dots" w={960} h={560} />
      <defs>
        <clipPath id="w2p-clip">
          <rect width="280" height="196" rx="14" />
        </clipPath>
      </defs>
      {/* presenter */}
      <text x="40" y="50" fontSize="22" fill={C.dim}>Presenter</text>
      <Board x={40} y={70} w={520} h={420}>
        <Cards ox={30} oy={34} s={1} cols={5} rows={4} />
        <rect x="114" y="122" width="264" height="194" rx="8" fill="rgba(0,255,153,0.06)" stroke={C.mint} strokeWidth="3" />
        <Chip x={114} y={78} text="Ana's view" color={C.canvas} bg={C.mint} border={C.mint} size={20} />
      </Board>
      <Cursor x={300} y={230} color={C.mint} name="Ana" scale={0.9} />

      {/* followers */}
      {[0, 1].map((i) => (
        <g key={i}>
          <Board x={640} y={70 + i * 220} w={280} h={196}>
            <g clipPath="url(#w2p-clip)">
              <Cards ox={-89} oy={-93} s={1.06} cols={5} rows={4} />
            </g>
            <rect width="280" height="196" rx="14" fill="none" stroke={C.mint} strokeOpacity="0.5" strokeWidth="2" />
          </Board>
          <Chip x={656} y={86 + i * 220} text={`Following Ana`} color={C.mint} bg={C.canvas} border="rgba(0,255,153,0.45)" size={19} dot={C.mint} />
          <path d={`M564 ${200 + i * 40} C600 ${200 + i * 40} 600 ${168 + i * 220} 636 ${168 + i * 220}`} fill="none" stroke={C.mint} strokeWidth="2" strokeDasharray="5 7" />
        </g>
      ))}
      <text x="580" y="540" fontSize="20" fill={C.dim}>viewport over WebSockets</text>
    </Svg>
  );
}
