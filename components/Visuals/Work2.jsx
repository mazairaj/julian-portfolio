import { C, Svg, Chip } from "./kit";
import { BoardBg, FloatCard, PillCursor, PRODUCTS, PRODUCT_LIST, Tile } from "./board";
import BuildIn from "./BuildIn";
import { Panel } from "./Work1Figures";

// A stack of overlapping product tiles drawn bottom → top. Only the front tile is named (the others are
// mostly covered); `hot` maps an element to the colour of the person who moved it.
const Stack = ({ x, y, order, hot = {} }) => (
  <g transform={`translate(${x} ${y})`}>
    {order.map((id, i) => (
      <g key={id} className="bi-fill" style={{ "--i": i }}>
        <Tile x={i * 48} y={i * 44} w={230} h={190} product={PRODUCTS[id]} name={i === order.length - 1 ? PRODUCTS[id].name : undefined} hot={!!hot[id]} hotColor={hot[id]} />
      </g>
    ))}
  </g>
);

const LOG = [
  { n: 41, t: "resize" },
  { n: 42, who: "Ana", t: "Photo → front", color: C.mint },
  { n: 43, who: "Ben", t: "Chart → front", color: C.lilac },
  { n: 44, t: "add image" },
];

// ---------- work-2 cover: two people reorder at the same moment ----------
export function Work2Cover({ alt }) {
  // After #42 and #43 are applied in sequence: Chart in front, Photo just behind it, on every screen.
  const order = ["note", "shape", "photo", "chart"];
  const hot = { photo: C.mint, chart: C.lilac };
  return (
    <BuildIn>
      <Svg w={1600} h={1000} alt={alt}>
        <BoardBg p="w2c" w={1600} h={1000} />
        <defs>
          {[["mint", C.mint], ["lilac", C.lilac], ["dim", C.dim]].map(([k, c]) => (
            <marker key={k} id={`w2c-${k}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill={c} />
            </marker>
          ))}
        </defs>

        {[
          { x: 50, who: "Ana", color: C.mint, i: 0 },
          { x: 1050, who: "Ben", color: C.lilac, i: 2 },
        ].map(({ x, who, color, i }) => (
          <g key={who} className="bi" style={{ "--i": i }}>
            <FloatCard p="w2c" x={x} y={120} w={500} h={520} title={`${who}'s screen`} dot={color}>
              <Stack x={63} y={66} order={order} hot={hot} />
              <Chip x={30} y={456} text="same order" color={C.mint} border="rgba(0,255,153,0.45)" bg={C.canvas} size={20} dot={C.mint} />
            </FloatCard>
          </g>
        ))}

        {/* the server's one sequence */}
        <g className="bi" style={{ "--i": 1 }}>
          <FloatCard p="w2c" x={595} y={150} w={410} h={420} title="Document actions, in order" dot={C.faint}>
            {LOG.map((e, i) => (
              <g key={e.n} transform={`translate(18 ${62 + i * 86})`}>
                <rect width="374" height="68" rx="12" fill={e.color ? "rgba(255,255,255,0.05)" : "#2e2e37"} stroke={e.color ?? "none"} strokeWidth="2.5" />
                <text x="18" y="42" fontSize="22" fill={e.color ?? C.faint} fontWeight="700">#{e.n}</text>
                {e.who && (
                  <g transform="translate(78 19)">
                    <rect width={e.who.length * 13 + 20} height="30" rx="15" fill={e.color} />
                    <text x="10" y="21" fontSize="17" fontWeight="700" fill={C.canvas}>{e.who}</text>
                  </g>
                )}
                <text x={e.who ? 152 : 80} y="42" fontSize="22" fill={e.color ? C.text : C.dim}>{e.t}</text>
              </g>
            ))}
          </FloatCard>
        </g>

        {/* both send at once … */}
        <path d="M552 300 C572 300 576 290 590 290" fill="none" stroke={C.mint} strokeWidth="3" markerEnd="url(#w2c-mint)" />
        <path d="M1048 300 C1028 300 1024 290 1010 290" fill="none" stroke={C.lilac} strokeWidth="3" markerEnd="url(#w2c-lilac)" />
        {/* … and both receive the same sequence */}
        <path d="M590 470 C576 470 572 480 556 480" fill="none" stroke={C.dim} strokeWidth="2.5" strokeDasharray="6 6" markerEnd="url(#w2c-dim)" />
        <path d="M1010 470 C1024 470 1028 480 1044 480" fill="none" stroke={C.dim} strokeWidth="2.5" strokeDasharray="6 6" markerEnd="url(#w2c-dim)" />

        <PillCursor x={222} y={292} color={C.mint} name="Ana" s={1.3} className="bi-cur" />
        <g className="bi-cur" style={{ "--i": 1 }}>
          <PillCursor x={1340} y={400} color={C.lilac} name="Ben" s={1.3} />
        </g>

        <text x="800" y="790" fontSize="26" fill={C.dim} textAnchor="middle">Ana and Ben reorder at the same moment.</text>
        <text x="800" y="830" fontSize="26" fill={C.text} textAnchor="middle">The server puts both in one sequence, so both screens end up the same.</text>
      </Svg>
    </BuildIn>
  );
}

// ---------- work-2-b: one reorder, end to end ----------
const LANES = ["Ana's client", "Server", "Ben's client", "Cara's client"];
const SEQ = [
  { from: 0, to: 1, label: "{ ids: [photo], to: front }", note: "Only the moved element and its target" },
  { self: 1, label: "append #42 after #41", note: "In line with every other document action" },
  { from: 1, to: [0, 2, 3], label: "#42 Photo → front", note: "Broadcast to every client" },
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
// A grid of fictional product tiles, drawn at any scale.
const Cards = ({ ox = 0, oy = 0, s = 1, cols = 5, rows = 3, fill }) => {
  const out = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const k = r * cols + c;
      out.push(
        <g key={k} className={fill ? "bi-fill" : undefined} style={fill ? { "--i": k } : undefined}>
          <Tile x={ox + c * 92 * s} y={oy + r * 96 * s} w={76 * s} h={80 * s} product={PRODUCT_LIST[k % PRODUCT_LIST.length]} />
        </g>
      );
    }
  return out;
};

export function Work2Presenter({ alt }) {
  return (
    <BuildIn>
      <Svg w={960} h={560} alt={alt}>
        <BoardBg p="w2p" w={960} h={560} glow={{ cx: "35%", cy: "50%", r: "60%" }} />
        <defs>
          <clipPath id="w2p-clip">
            <rect width="280" height="196" rx="16" />
          </clipPath>
        </defs>
        {/* presenter */}
        <g className="bi">
          <FloatCard p="w2p" x={40} y={44} w={520} h={460} title="Presenter" dot={C.mint}>
            <Cards ox={30} oy={70} s={1} cols={5} rows={4} fill />
            <rect x="114" y="158" width="264" height="194" rx="8" fill="rgba(0,255,153,0.06)" stroke={C.mint} strokeWidth="3" />
            <Chip x={114} y={114} text="Ana's view" color={C.canvas} bg={C.mint} border={C.mint} size={20} />
          </FloatCard>
        </g>
        <PillCursor x={300} y={290} color={C.mint} name="Ana" s={1.1} className="bi-cur" />

        {/* followers */}
        {[0, 1].map((i) => (
          <g key={i} className="bi" style={{ "--i": i + 1 }}>
            <FloatCard p="w2p" x={640} y={70 + i * 220} w={280} h={196} header={false} stroke="rgba(0,255,153,0.5)" strokeWidth={2}>
              <g clipPath="url(#w2p-clip)">
                <Cards ox={-89} oy={-93} s={1.06} cols={5} rows={4} />
              </g>
            </FloatCard>
            <Chip x={656} y={86 + i * 220} text="Following Ana" color={C.mint} bg={C.canvas} border="rgba(0,255,153,0.45)" size={19} dot={C.mint} />
            <path d={`M564 ${236 + i * 40} C600 ${236 + i * 40} 600 ${168 + i * 220} 636 ${168 + i * 220}`} fill="none" stroke={C.mint} strokeWidth="2" strokeDasharray="5 7" />
          </g>
        ))}
        <text x="580" y="540" fontSize="20" fill={C.dim}>viewport over WebSockets</text>
      </Svg>
    </BuildIn>
  );
}
