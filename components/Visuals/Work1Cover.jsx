import { C, SWATCH, SWEATER, StudioBg, Svg, Sweater, SweaterDefs, Chip, Cursor } from "./kit";

// work-1 cover. One idea: a designer selects one part of a product and changes only that part.
const STEPS = ["Analyse image", "Find parts", "Edit the part", "Review variants"];

const Variant = ({ y, sleeve, selected, p }) => (
  <g transform={`translate(1316 ${y})`}>
    <rect width="214" height="186" rx="18" fill={C.surface} stroke={selected ? C.mint : C.line} strokeWidth={selected ? 3 : 1.5} />
    <Sweater p={p} body={SWATCH.sage} sleeveL={sleeve} transform="translate(32 26) scale(0.3)" />
  </g>
);

export default function Work1Cover({ alt }) {
  const [x0, y0, x1, y1] = SWEATER.bboxL;
  const ox = 650;
  const oy = 236;
  const handles = [
    [x0, y0], [x1, y0], [x0, y1], [x1, y1],
  ].map(([x, y]) => [ox + x - 10, oy + y]);

  return (
    <Svg w={1600} h={1000} alt={alt}>
      <StudioBg id="w1c-dots" w={1600} h={1000} />
      <SweaterDefs p="w1c" />

      {/* workflow rail */}
      <g transform="translate(110 316)">
        <path d="M14 20 V 300" stroke={C.lineStrong} strokeWidth="2" strokeDasharray="4 8" />
        {STEPS.map((s, i) => {
          const active = i === 2;
          const done = i < 2;
          return (
            <g key={s} transform={`translate(0 ${i * 96})`}>
              <circle cx="14" cy="20" r="14" fill={active ? C.mint : C.surface} stroke={done || active ? C.mint : C.lineStrong} strokeWidth="2.5" />
              {done && <path d="M7 20 l5 5 l9 -10" fill="none" stroke={C.mint} strokeWidth="3" strokeLinecap="round" />}
              <text x="46" y="28" fontSize="24" fill={active ? C.text : done ? C.dim : C.faint} fontWeight={active ? 700 : 400}>
                {s}
              </text>
            </g>
          );
        })}
      </g>

      {/* artboard */}
      <rect x="520" y="120" width="760" height="700" rx="28" fill={C.surface} stroke={C.line} strokeWidth="2" />
      <Sweater p="w1c" body={SWATCH.sage} sleeveL={SWATCH.terracotta} transform={`translate(${ox} ${oy})`} />

      {/* selection on the edited part */}
      <path
        d={SWEATER.sleeveL}
        transform={`translate(${ox} ${oy})`}
        fill="none"
        stroke={C.mint}
        strokeWidth="3"
        strokeDasharray="10 8"
        strokeLinejoin="round"
      />
      <rect x={ox + x0 - 10} y={oy + y0} width={x1 - x0 + 20} height={y1 - y0} fill="none" stroke={C.mint} strokeOpacity="0.35" strokeWidth="1.5" />
      {handles.map(([x, y], i) => (
        <rect key={i} x={x - 7} y={y - 7} width="14" height="14" rx="3" fill={C.canvas} stroke={C.mint} strokeWidth="2.5" />
      ))}
      <Chip x={560} y={226} text="part: left sleeve" color={C.canvas} bg={C.mint} border={C.mint} size={22} />
      <Cursor x={758} y={520} color={C.mint} />

      {/* variants */}
      <text x="1316" y="150" fontSize="22" fill={C.faint}>Variants</text>
      <Variant y={170} sleeve={SWATCH.sage} p="w1c" />
      <Variant y={378} sleeve={SWATCH.terracotta} selected p="w1c" />
      <Variant y={586} sleeve={SWATCH.oat} p="w1c" />

      {/* instruction bar */}
      <g transform="translate(520 858)">
        <rect width="760" height="78" rx="39" fill={C.raised} stroke={C.lineStrong} strokeWidth="1.5" />
        <text x="40" y="49" fontSize="26" fill={C.dim}>Make the left sleeve terracotta</text>
        <circle cx="721" cy="39" r="25" fill={C.mint} />
        <path d="M710 39 h22 m-8 -8 l8 8 l-8 8" fill="none" stroke={C.canvas} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Svg>
  );
}
