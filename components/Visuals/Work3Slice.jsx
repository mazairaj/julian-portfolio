"use client";

import { useEffect, useRef, useState } from "react";

// work-3-c: one shadow, blurred once, cut into nine pieces and stretched to any size.
// Corners never stretch, edges stretch along one axis, the centre fills.
const B = 28; // shadow reach (blur margin) in CSS px
const CORE = 24; // un-stretched core of the source image
const SRC = B * 2 + CORE;

function makeShadow(dpr) {
  const c = document.createElement("canvas");
  c.width = SRC * dpr;
  c.height = SRC * dpr;
  const g = c.getContext("2d");
  g.scale(dpr, dpr);
  g.shadowColor = "rgba(20,20,30,0.55)";
  g.shadowBlur = 22;
  g.shadowOffsetY = 6;
  g.fillStyle = "#000";
  g.beginPath();
  g.roundRect(B, B, CORE, CORE, 10);
  g.fill();
  return c;
}

// darker variants of the site accents, readable on the light stage
const PIECE = { corner: "#00a86b", edge: "#6e5bd6", centre: "#c27c12" };

export default function Work3Slice({ alt }) {
  const ref = useRef(null);
  const shadow = useRef(null);
  const [w, setW] = useState(62);
  const [h, setH] = useState(48);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const cv = ref.current;
    const draw = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = cv.clientWidth;
      const H = cv.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      if (!shadow.current || shadow.current.dpr !== dpr) {
        shadow.current = makeShadow(dpr);
        shadow.current.dpr = dpr;
      }
      const g = cv.getContext("2d");
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);

      // box size from the sliders (percent of the stage)
      const bw = Math.max(CORE + 20, (W - 2 * B - 24) * (w / 100));
      const bh = Math.max(CORE + 20, (H - 2 * B - 24) * (h / 100));
      const x = (W - bw) / 2;
      const y = (H - bh) / 2;

      // destination edges of the nine pieces (box + shadow reach); source cuts sit in the core's middle
      const dxs = [x - B, x + CORE / 2, x + bw - CORE / 2, x + bw + B];
      const dys = [y - B, y + CORE / 2, y + bh - CORE / 2, y + bh + B];
      const sxs = [0, B + CORE / 2 - 0.5, B + CORE / 2 + 0.5, SRC];
      const img = shadow.current;
      const k = dpr;
      const pieces = [];
      for (let r = 0; r < 3; r++)
        for (let c = 0; c < 3; c++) {
          const sX = sxs[c] * k;
          const sY = sxs[r] * k;
          const sW = (sxs[c + 1] - sxs[c]) * k;
          const sH = (sxs[r + 1] - sxs[r]) * k;
          const X = dxs[c];
          const Y = dys[r];
          const Wd = dxs[c + 1] - dxs[c];
          const Hd = dys[r + 1] - dys[r];
          g.drawImage(img, sX, sY, sW, sH, X, Y, Wd, Hd);
          pieces.push({ X, Y, Wd, Hd, kind: r === 1 && c === 1 ? "centre" : r !== 1 && c !== 1 ? "corner" : "edge" });
        }

      // the card itself
      g.fillStyle = "#ffffff";
      g.beginPath();
      g.roundRect(x, y, bw, bh, 10);
      g.fill();
      // a little content so it reads as a canvas element
      g.fillStyle = "#8fa98a";
      g.beginPath();
      g.roundRect(x + 12, y + 12, bw - 24, Math.max(8, bh * 0.55 - 12), 6);
      g.fill();
      g.fillStyle = "#d9dbe0";
      g.fillRect(x + 12, y + bh * 0.55 + 10, Math.max(10, (bw - 24) * 0.6), 8);

      if (show) {
        g.lineWidth = 1.5;
        for (const p of pieces) {
          g.strokeStyle = PIECE[p.kind];
          if (p.kind !== "centre") {
            g.fillStyle = PIECE[p.kind] + "1a";
            g.fillRect(p.X, p.Y, p.Wd, p.Hd);
          }
          g.setLineDash(p.kind === "centre" ? [5, 4] : []);
          g.strokeRect(p.X + 0.75, p.Y + 0.75, p.Wd - 1.5, p.Hd - 1.5);
        }
        g.setLineDash([]);
      }
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(cv);
    return () => ro.disconnect();
  }, [w, h, show]);

  return (
    <div role="group" aria-label={alt} className="rounded-lg border border-white/10 bg-[#1c1c22] p-4 md:p-5 flex flex-col gap-4">
      <canvas
        ref={ref}
        aria-hidden="true"
        className="block w-full rounded-md bg-[#e9e6df]"
        style={{ aspectRatio: "4/3" }}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs">
        <label className="flex flex-col gap-1">
          <span className="text-white/70">Width</span>
          <input type="range" min="0" max="100" value={w} onChange={(e) => setW(Number(e.target.value))} className="accent-[#00ff99]" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-white/70">Height</span>
          <input type="range" min="0" max="100" value={h} onChange={(e) => setH(Number(e.target.value))} className="accent-[#00ff99]" />
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <label className="inline-flex items-center gap-2 text-xs text-white/85 min-h-[32px]">
          <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} className="accent-[#00ff99] w-4 h-4" />
          Show the nine pieces
        </label>
        <div className="flex flex-wrap gap-3 text-[11px] text-white/70">
          <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#00a86b]" />4 corners: never stretch</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#6e5bd6]" />4 edges: stretch one way</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm border border-dashed border-[#c27c12]" />centre: fills</span>
        </div>
      </div>
      <p className="text-sm text-white/80">
        Any size of shadow = <span className="text-accent">9 image draws</span>, from one shadow blurred once. No blur while drawing the frame.
      </p>
    </div>
  );
}
