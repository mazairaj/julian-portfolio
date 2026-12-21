"use client";

import { useEffect, useRef, useState } from "react";

import { GLYPH } from "./board";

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
      // a product tile, so it reads as an element on a board: soft tint, garment, skeleton caption
      const ih = Math.max(8, bh * 0.6 - 12);
      g.fillStyle = "rgba(143,169,138,0.24)";
      g.beginPath();
      g.roundRect(x + 12, y + 12, bw - 24, ih, 6);
      g.fill();
      const gs = Math.min(bw - 24, ih) * 0.6;
      g.save();
      g.translate(x + (bw - gs) / 2, y + 12 + (ih - gs) / 2);
      g.scale(gs / 24, gs / 24);
      g.fillStyle = "#6f8b6a";
      g.fill(new Path2D(GLYPH.bag));
      g.restore();
      g.fillStyle = "#d9dbe0";
      g.beginPath();
      g.roundRect(x + 12, y + ih + 22, Math.max(10, (bw - 24) * 0.62), 7, 3.5);
      g.fill();
      if (bh > 120) {
        g.fillStyle = "#e8e9ed";
        g.beginPath();
        g.roundRect(x + 12, y + ih + 36, Math.max(8, (bw - 24) * 0.38), 6, 3);
        g.fill();
      }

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
        className="block w-full rounded-md bg-[#eef0f3]"
        style={{ aspectRatio: "4/3", backgroundImage: "radial-gradient(rgba(27,34,48,0.14) 1.2px, transparent 1.4px)", backgroundSize: "22px 22px" }}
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
