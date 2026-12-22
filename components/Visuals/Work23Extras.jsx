import { Unplug, ScanSearch, KeyRound, RefreshCcw, Timer, Merge, Activity } from "lucide-react";

import { C, Svg } from "./kit";
import { BoardBg, PillCursor, PRODUCT_LIST, Tile } from "./board";
import { Panel } from "./Work1Figures";

// ---------- work-2-d: keeping connections healthy ----------
// One dropped connection, handled by kind: only an auth failure refreshes the token; anything else
// reconnects with exponential backoff. Delays are illustrative.
const Step = ({ Icon, title, text, mint }) => (
  <div className={`flex items-start gap-3 rounded-lg border px-3.5 py-3 ${mint ? "border-accent/60 bg-accent/[0.07]" : "border-white/10 bg-[#232329]"}`}>
    <Icon aria-hidden="true" className={`w-5 h-5 shrink-0 mt-0.5 ${mint ? "text-accent" : "text-white/60"}`} />
    <span className="flex flex-col gap-0.5">
      <span className={`text-[13px] font-semibold ${mint ? "text-accent" : "text-white"}`}>{title}</span>
      {text && <span className="text-[12px] leading-relaxed text-white/65">{text}</span>}
    </span>
  </div>
);

export function Work2Connection({ alt }) {
  return (
    <Panel alt={alt} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1.25fr] items-center gap-3">
        <Step Icon={Unplug} title="Connection drops" text="Mid-session, while people are editing" />
        <span aria-hidden="true" className="hidden md:block text-white/40">→</span>
        <Step Icon={ScanSearch} title="Classify the error" text="What kind of failure is it?" mint />
        <span aria-hidden="true" className="hidden md:block text-white/40">→</span>
        <div className="flex flex-col gap-2">
          <Step Icon={KeyRound} title="Auth failure" text="Refresh the token, then reconnect" />
          <div className="flex flex-col gap-2 rounded-lg border border-white/10 bg-[#232329] px-3.5 py-3">
            <span className="flex items-center gap-3">
              <RefreshCcw aria-hidden="true" className="w-5 h-5 shrink-0 text-white/60" />
              <span className="flex flex-col gap-0.5">
                <span className="text-[13px] font-semibold text-white">Network or server error</span>
                <span className="text-[12px] text-white/65">Reconnect with exponential backoff, no token refresh</span>
              </span>
            </span>
            <span className="flex items-end gap-1.5 pl-8" aria-hidden="true">
              {[1, 2, 4, 8].map((s) => (
                <span key={s} className="flex flex-col items-center gap-1">
                  <span className="w-7 rounded-sm bg-white/25" style={{ height: `${6 + s * 3}px` }} />
                  <span className="text-[10px] text-white/55">{s}s</span>
                </span>
              ))}
              <Timer className="w-3.5 h-3.5 text-white/40 ml-1 mb-4" />
            </span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex items-center gap-3 rounded-lg border border-dashed border-white/20 px-4 py-3 text-[13px] text-white/75">
          <Merge aria-hidden="true" className="w-5 h-5 text-white/60 shrink-0" /> Every message goes through one handler, not several separate paths
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-dashed border-white/20 px-4 py-3 text-[13px] text-white/75">
          <Activity aria-hidden="true" className="w-5 h-5 text-white/60 shrink-0" /> Errors reported to one tracing platform across three apps
        </div>
      </div>
      <p className="text-[12px] text-white/60">Backoff delays are illustrative.</p>
    </Panel>
  );
}

// ---------- work-3-d: two layers ----------
// Exploded view: the cached content layer below, the light interaction layer above. While someone drags,
// only the top layer redraws.
const ISO = "matrix(1 0 -0.55 0.62 0 0)"; // flatten each layer into a tilted plane

export function Work3Layers({ alt }) {
  const tiles = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) tiles.push({ r, c, p: PRODUCT_LIST[(r * 6 + c) % PRODUCT_LIST.length] });
  return (
    <Svg w={1600} h={900} alt={alt}>
      <BoardBg p="w3l" w={1600} h={900} />

      {/* content layer (bottom) */}
      <g transform="translate(560 470)">
        <g transform={ISO}>
          <rect width="760" height="480" rx="18" fill="#26262e" stroke="rgba(255,255,255,0.10)" strokeWidth="2" />
          {tiles.map(({ r, c, p }) => (
            <Tile key={`${r}-${c}`} x={30 + c * 120} y={30 + r * 110} w={100} h={90} product={p} />
          ))}
        </g>
      </g>

      {/* interaction layer (top) */}
      <g transform="translate(560 120)">
        <g transform={ISO}>
          <rect width="760" height="480" rx="18" fill="rgba(0,255,153,0.03)" stroke={C.mint} strokeOpacity="0.55" strokeWidth="2" strokeDasharray="10 8" />
          {/* selection box with handles around a dragged card */}
          <rect x="268" y="138" width="124" height="114" rx="8" fill="rgba(255,255,255,0.06)" stroke={C.mint} strokeWidth="3" />
          {[[268, 138], [392, 138], [268, 252], [392, 252]].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x - 7} y={y - 7} width="14" height="14" rx="3" fill={C.canvas} stroke={C.mint} strokeWidth="3" />
          ))}
          <rect x="150" y="140" width="100" height="90" rx="8" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeDasharray="6 6" />
        </g>
        {/* cursors are drawn upright on the same layer */}
        <PillCursor x={150} y={150} color={C.mint} name="Ana" s={1.4} />
        <PillCursor x={400} y={230} color={C.lilac} name="Ben" s={1.4} />
      </g>

      {/* connector lines between layer corners */}
      {[[560, 120, 560, 470], [1320, 120, 1320, 470], [296, 418, 296, 768], [1056, 418, 1056, 768]].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeDasharray="4 8" />
      ))}

      {/* labels */}
      <g transform="translate(70 170)">
        <text fontSize="30" fontWeight="700" fill={C.mint}>Interaction layer</text>
        <text y="42" fontSize="22" fill={C.dim}>Selection handles, the card</text>
        <text y="72" fontSize="22" fill={C.dim}>being dragged, cursors</text>
        <g transform="translate(0 104)">
          <rect width="250" height="40" rx="20" fill="rgba(0,255,153,0.10)" stroke={C.mint} strokeOpacity="0.6" />
          <text x="20" y="27" fontSize="19" fill={C.mint}>redraws every frame</text>
        </g>
      </g>
      <g transform="translate(70 560)">
        <text fontSize="30" fontWeight="700" fill={C.text}>Content layer</text>
        <text y="42" fontSize="22" fill={C.dim}>Every element, from the</text>
        <text y="72" fontSize="22" fill={C.dim}>cached sections</text>
        <g transform="translate(0 104)">
          <rect width="250" height="40" rx="20" fill="#26262e" stroke="rgba(255,255,255,0.22)" />
          <text x="20" y="27" fontSize="19" fill={C.dim}>untouched while dragging</text>
        </g>
      </g>
    </Svg>
  );
}

// ---------- work-3-e: spreading the work across frames ----------
// Six animation frames. Collaborator messages arrive at random times and are applied once per frame;
// a large redraw is split across frames; panning draws at lower quality, then sharpens at rest.
const FRAMES = 6;
const MSGS = [
  [0.1, "a"], [0.35, "b"], [0.55, "a"], [0.8, "c"],
  [1.25, "b"],
  [2.05, "a"], [2.2, "c"], [2.3, "b"], [2.6, "a"], [2.85, "c"],
  [3.4, "b"], [3.7, "a"],
  [4.15, "c"], [4.5, "a"], [4.6, "b"],
  [5.3, "a"],
];
const WHO = { a: C.mint, b: C.lilac, c: C.amber };

export function Work3Frames({ alt }) {
  const X = 330;
  const FW = 200;
  const fx = (f) => X + f * FW;
  const per = Array.from({ length: FRAMES }, (_, f) => MSGS.filter(([t]) => t >= f - 1 && t < f).length);
  const rowY = { msg: 150, apply: 300, redraw: 450, pan: 600 };
  return (
    <Svg w={1600} h={760} alt={alt}>
      <BoardBg p="w3f" w={1600} h={760} />
      <defs>
        <marker id="w3f-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="rgba(255,255,255,0.4)" />
        </marker>
      </defs>

      {/* frame grid */}
      {Array.from({ length: FRAMES + 1 }, (_, f) => (
        <line key={f} x1={fx(f)} y1="70" x2={fx(f)} y2="690" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeDasharray={f ? "4 6" : "none"} />
      ))}
      {Array.from({ length: FRAMES }, (_, f) => (
        <text key={f} x={fx(f) + FW / 2} y="58" fontSize="18" fill={C.faint} textAnchor="middle">frame {f + 1}</text>
      ))}

      {/* row labels */}
      {[
        ["msg", "Collaborator updates", "arrive at any time"],
        ["apply", "Applied", "once per frame"],
        ["redraw", "A large redraw", "split across frames"],
        ["pan", "Panning", "then at rest"],
      ].map(([k, a, b]) => (
        <g key={k} transform={`translate(60 ${rowY[k] - 6})`}>
          <text fontSize="22" fontWeight="700" fill={C.text}>{a}</text>
          <text y="28" fontSize="18" fill={C.dim}>{b}</text>
        </g>
      ))}

      {/* messages */}
      {MSGS.map(([t, w], i) => (
        <circle key={i} cx={X + t * FW} cy={rowY.msg} r="9" fill={WHO[w]} />
      ))}

      {/* one apply per frame, at the frame boundary */}
      {per.map((n, f) =>
        n ? (
          <g key={f} transform={`translate(${fx(f) + 18} ${rowY.apply - 26})`}>
            <rect width={FW - 36} height="44" rx="10" fill="rgba(0,255,153,0.10)" stroke={C.mint} strokeWidth="2" />
            <text x={(FW - 36) / 2} y="29" fontSize="18" fill={C.mint} textAnchor="middle">{n} → 1 redraw</text>
          </g>
        ) : null
      )}
      {/* each frame's arrivals feed the next frame's single apply */}
      {per.map((n, f) =>
        n && f ? (
          <path key={f} d={`M${fx(f) - FW / 2} ${rowY.msg + 18} C${fx(f) - FW / 2} ${rowY.msg + 70} ${fx(f) + FW / 2} ${rowY.apply - 90} ${fx(f) + FW / 2} ${rowY.apply - 34}`} stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" fill="none" markerEnd="url(#w3f-arrow)" />
        ) : null
      )}

      {/* progressive redraw: one big job in chunks, the frame never blocks */}
      {[0, 1, 2, 3].map((k) => (
        <g key={k} transform={`translate(${fx(1 + k) + 18} ${rowY.redraw - 26})`}>
          <rect width={FW - 36} height="44" rx="10" fill="#2b2b33" stroke="rgba(255,255,255,0.22)" />
          <rect width={((k + 1) / 4) * (FW - 36)} height="44" rx="10" fill="rgba(255,255,255,0.10)" />
          <text x={(FW - 36) / 2} y="29" fontSize="18" fill={C.dim} textAnchor="middle">part {k + 1} of 4</text>
        </g>
      ))}

      {/* pan: low quality while moving, full quality at rest */}
      <g transform={`translate(${fx(0) + 18} ${rowY.pan - 26})`}>
        <rect width={FW * 4 - 36} height="44" rx="10" fill="#2b2b33" stroke="rgba(255,255,255,0.22)" strokeDasharray="6 5" />
        <text x={(FW * 4 - 36) / 2} y="29" fontSize="18" fill={C.dim} textAnchor="middle">moving: lower quality, fast frames</text>
      </g>
      <g transform={`translate(${fx(4) + 18} ${rowY.pan - 26})`}>
        <rect width={FW * 2 - 36} height="44" rx="10" fill="rgba(0,255,153,0.10)" stroke={C.mint} strokeWidth="2" />
        <text x={(FW * 2 - 36) / 2} y="29" fontSize="18" fill={C.mint} textAnchor="middle">stopped: full quality</text>
      </g>

      {/* legend */}
      <g transform="translate(60 720)">
        {[["Ana", C.mint], ["Ben", C.lilac], ["Cara", C.amber]].map(([n, c], i) => (
          <g key={n} transform={`translate(${i * 120} 0)`}>
            <circle r="8" cy="-6" cx="8" fill={c} />
            <text x="24" y="0" fontSize="18" fill={C.dim}>{n}</text>
          </g>
        ))}
        <text x="1480" y="0" fontSize="16" fill={C.faint} textAnchor="end">Timing illustrative</text>
      </g>
    </Svg>
  );
}
