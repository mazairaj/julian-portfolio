"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

import { rng } from "./kit";
import { GLYPH } from "./board";

// work-3-a: a fictional board of 100,000 elements, drawn the way the case study describes:
//  - the board is split into 8 × 5 sections, each cached as a bitmap; a frame copies bitmaps
//  - an edit marks only its section dirty; only dirty sections re-render
//  - the viewport draws only the elements inside it (culling), with detail that follows the zoom
//  - edits arriving together are batched and applied once per animation frame
// All numbers shown are counted live by this demo; none are production measurements.

const BW = 12000;
const BH = 7500;
const COLS = 8;
const ROWS = 5;
const SEC = BW / COLS; // 1500 × 1500 units
const N = 100000;
const ZOOMS = [6000, 2800, 950, 220]; // viewport width in board units, far → near
// Two tints per colour: base and a darker variant.
const PALETTE = ["#8fa98a", "#7a9475", "#4a5f8f", "#3f5078", "#d8ccb2", "#c2b597", "#c8693f", "#ad5a35", "#7b8597", "#687182", "#c98f9a", "#b07a85"];
const EDIT = "#b9a8ff";
// glyphs drawn when the viewport is zoomed close; the caption always names the glyph shown
const GLYPHS = ["photo", "chart", "note", "bolt", "shape", "star"];
const GLYPH_NAMES = ["Photo", "Chart", "Notes", "Bolt", "Shapes", "Star"];
let glyphPaths = null; // Path2D, built on first draw (browser only)
const FRAMES = ["Moodboard", "Research", "Sketches", "Concepts", "References", "Wireframes", "Palette", "Review", "Roadmap", "Ideas", "Archive", "Launch"];

// Lay out frames (like moodboards on a big canvas), then fill them with cards until there are exactly N.
function buildBoard() {
  const r = rng(7);
  const frames = [];
  let y = 160;
  while (y < BH - 600) {
    const rowH = 760 + Math.floor(r() * 520);
    let x = 160;
    while (x < BW - 700) {
      const w = Math.min(BW - 160 - x, 900 + Math.floor(r() * 900));
      if (w < 500) break;
      const h = Math.min(BH - 160 - y, rowH - Math.floor(r() * 180));
      frames.push({ x, y, w, h, pal: frames.length % 6, name: FRAMES[frames.length % FRAMES.length] });
      x += w + 220;
    }
    y += rowH + 260;
  }
  // largest card pitch whose cells still hold at least N cards
  const fit = (pw, ph) =>
    frames.map((f) => Math.max(0, Math.floor((f.w - 60) / pw)) * Math.max(0, Math.floor((f.h - 110) / ph)));
  let pw = 40;
  while (fit(pw, Math.floor(pw * 1.25)).reduce((t, c) => t + c, 0) < N) pw--;
  const ph = Math.floor(pw * 1.25);
  // trim the excess from the end of each frame, in proportion, so every frame ends on a partial row
  const per = fit(pw, ph);
  const total = per.reduce((t, c) => t + c, 0);
  let excess = total - N;
  const keep = per.map((c) => c - Math.floor(((total - N) * c) / total));
  excess -= per.reduce((t, c, i) => t + (c - keep[i]), 0);
  for (let i = 0; excess > 0; i = (i + 1) % keep.length) {
    if (keep[i] > 0) {
      keep[i]--;
      excess--;
    }
  }
  const cells = [];
  frames.forEach((f, fi) => {
    let k = 0;
    for (let yy = f.y + 80; yy + ph <= f.y + f.h - 30 && k < keep[fi]; yy += ph)
      for (let xx = f.x + 30; xx + pw <= f.x + f.w - 30 && k < keep[fi]; xx += pw, k++) cells.push([xx, yy, fi]);
  });
  // stop at exactly N
  const n = Math.min(N, cells.length);
  const xs = new Float32Array(n);
  const ys = new Float32Array(n);
  const col = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const [cx, cy, fi] = cells[i];
    xs[i] = cx;
    ys[i] = cy;
    col[i] = frames[fi].pal * 2 + (r() < 0.3 ? 1 : 0);
  }
  // bucket element ids by section (counting sort)
  const secOf = new Uint16Array(n);
  const counts = new Int32Array(COLS * ROWS + 1);
  for (let i = 0; i < n; i++) {
    const sec = Math.min(ROWS - 1, Math.floor(ys[i] / SEC)) * COLS + Math.min(COLS - 1, Math.floor(xs[i] / SEC));
    secOf[i] = sec;
    counts[sec + 1]++;
  }
  for (let k = 0; k < COLS * ROWS; k++) counts[k + 1] += counts[k];
  const start = counts.slice();
  const ids = new Int32Array(n);
  const fill = counts.slice();
  for (let i = 0; i < n; i++) ids[fill[secOf[i]]++] = i;
  return { n, xs, ys, col, secOf, ids, start, frames, cw: pw - 4, ch: ph - 5 };
}

const fmt = (v) => v.toLocaleString("en-US");

export default function Work3Board({ alt }) {
  const reduce = useReducedMotion();
  const overviewRef = useRef(null);
  const viewRef = useRef(null);
  const st = useRef(null); // mutable demo state (board, caches, view, dirty set)
  const [zoom, setZoom] = useState(2);
  const [stats, setStats] = useState(null);

  // ---------- drawing ----------
  const renderSection = useCallback((s) => {
    const S = st.current;
    const { board, secPx, dpr } = S;
    let c = S.caches[s];
    const px = Math.round(secPx * dpr);
    if (!c || c.width !== px) {
      c = document.createElement("canvas");
      c.width = px;
      c.height = px;
      S.caches[s] = c;
    }
    const g = c.getContext("2d");
    const k = px / SEC;
    const ox = (s % COLS) * SEC;
    const oy = Math.floor(s / COLS) * SEC;
    g.fillStyle = "#1f1f25";
    g.fillRect(0, 0, px, px);
    g.fillStyle = "#26262e";
    for (const f of board.frames) {
      g.beginPath();
      g.roundRect((f.x - ox) * k, (f.y - oy) * k, f.w * k, f.h * k, 40 * k);
      g.fill();
    }
    for (let j = board.start[s]; j < board.start[s + 1]; j++) {
      const i = board.ids[j];
      g.fillStyle = board.col[i] === 255 ? EDIT : PALETTE[board.col[i]];
      g.fillRect((board.xs[i] - ox) * k, (board.ys[i] - oy) * k, Math.max(0.8, board.cw * k), Math.max(0.8, board.ch * k));
    }
  }, []);

  const drawOverview = useCallback(() => {
    const S = st.current;
    const cv = overviewRef.current;
    if (!S || !cv) return;
    const g = cv.getContext("2d");
    const { dpr, secPx, view, flash } = S;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.imageSmoothingEnabled = false;
    for (let s = 0; s < COLS * ROWS; s++) {
      g.drawImage(S.caches[s], (s % COLS) * secPx, Math.floor(s / COLS) * secPx, secPx, secPx);
    }
    const k = secPx / SEC;
    const W = BW * k;
    const H = BH * k;
    // culled area: everything outside the viewport is dimmed
    g.fillStyle = "rgba(20,20,26,0.7)";
    g.beginPath();
    g.rect(0, 0, W, H);
    g.rect(view.x * k, view.y * k, view.w * k, view.h * k);
    g.fill("evenodd");
    // section grid
    g.strokeStyle = "rgba(255,255,255,0.45)";
    g.lineWidth = 1;
    g.setLineDash([4, 4]);
    for (let c = 1; c < COLS; c++) {
      g.beginPath();
      g.moveTo(c * secPx + 0.5, 0);
      g.lineTo(c * secPx + 0.5, H);
      g.stroke();
    }
    for (let r = 1; r < ROWS; r++) {
      g.beginPath();
      g.moveTo(0, r * secPx + 0.5);
      g.lineTo(W, r * secPx + 0.5);
      g.stroke();
    }
    g.setLineDash([]);
    // freshly re-rendered sections
    if (flash.alpha > 0) {
      for (const s of flash.sections) {
        const x = (s % COLS) * secPx;
        const y = Math.floor(s / COLS) * secPx;
        g.fillStyle = `rgba(0,255,153,${0.28 * flash.alpha})`;
        g.fillRect(x, y, secPx, secPx);
        g.strokeStyle = `rgba(0,255,153,${Math.min(1, 0.4 + flash.alpha)})`;
        g.lineWidth = 2;
        g.strokeRect(x + 1, y + 1, secPx - 2, secPx - 2);
      }
    }
    // viewport
    g.strokeStyle = "#00ff99";
    g.lineWidth = 2;
    g.strokeRect(view.x * k + 1, view.y * k + 1, view.w * k - 2, view.h * k - 2);
  }, []);

  const drawView = useCallback(() => {
    const S = st.current;
    const cv = viewRef.current;
    if (!S || !cv) return null;
    if (!glyphPaths) glyphPaths = GLYPHS.map((n) => new Path2D(GLYPH[n]));
    const g = cv.getContext("2d");
    const { board, view, vw, vh, dpr, edited } = S;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = "#1f1f25";
    g.fillRect(0, 0, vw, vh);
    const s = vw / view.w;
    const CW = board.cw;
    const CH = board.ch;
    const ew = CW * s;
    const eh = CH * s;
    const detail = ew < 3.5 ? "simplified" : ew < 11 ? "cards" : "full";
    // dot grid in board space, so it pans with the board
    const pitch = 120;
    if (pitch * s >= 8) {
      g.fillStyle = "rgba(255,255,255,0.08)";
      const r = Math.max(0.8, Math.min(1.6, 6 * s));
      for (let x = Math.ceil(view.x / pitch) * pitch; x < view.x + view.w; x += pitch)
        for (let y = Math.ceil(view.y / pitch) * pitch; y < view.y + view.h; y += pitch) g.fillRect((x - view.x) * s - r / 2, (y - view.y) * s - r / 2, r, r);
    }
    // frames: lifted cards with a header (dot + title, or a skeleton bar when far)
    for (const f of board.frames) {
      if (f.x > view.x + view.w || f.y > view.y + view.h || f.x + f.w < view.x || f.y + f.h < view.y) continue;
      const X = (f.x - view.x) * s;
      const Y = (f.y - view.y) * s;
      g.fillStyle = "rgba(0,0,0,0.35)";
      g.beginPath();
      g.roundRect(X, Y + Math.max(1, 14 * s), f.w * s, f.h * s, 40 * s);
      g.fill();
      g.fillStyle = "#26262e";
      g.beginPath();
      g.roundRect(X, Y, f.w * s, f.h * s, 40 * s);
      g.fill();
      if (detail !== "simplified") {
        g.fillStyle = "rgba(255,255,255,0.38)";
        g.beginPath();
        g.roundRect(X + 30 * s, Y + 30 * s, 22 * s, 22 * s, 5 * s);
        g.fill();
        g.fillStyle = "rgba(255,255,255,0.75)";
        g.font = `600 ${Math.max(8, 30 * s)}px ui-monospace, monospace`;
        g.fillText(f.name, X + 66 * s, Y + 51 * s);
      }
    }
    let drawn = 0;
    let sections = 0;
    let editedAt = null;
    const c0 = Math.max(0, Math.floor(view.x / SEC));
    const c1 = Math.min(COLS - 1, Math.floor((view.x + view.w) / SEC));
    const r0 = Math.max(0, Math.floor(view.y / SEC));
    const r1 = Math.min(ROWS - 1, Math.floor((view.y + view.h) / SEC));
    for (let r = r0; r <= r1; r++)
      for (let c = c0; c <= c1; c++) {
        const sec = r * COLS + c;
        sections++;
        for (let j = board.start[sec]; j < board.start[sec + 1]; j++) {
          const i = board.ids[j];
          const x = board.xs[i];
          const y = board.ys[i];
          if (x + CW < view.x || y + CH < view.y || x > view.x + view.w || y > view.y + view.h) continue;
          if (!drawn) g.font = `600 ${Math.max(6, ew * 0.2)}px ui-monospace, monospace`;
          drawn++;
          const X = (x - view.x) * s;
          const Y = (y - view.y) * s;
          const ci = board.col[i];
          const color = ci === 255 ? EDIT : PALETTE[ci];
          if (detail === "simplified") {
            g.fillStyle = color;
            g.fillRect(X, Y, Math.max(1, ew), Math.max(1, eh));
            continue;
          }
          // product tile: card, soft tint, glyph (close) or block (mid), caption
          const pad = ew * 0.08;
          const ih = eh * 0.62;
          g.fillStyle = "#2e2e37";
          g.fillRect(X, Y, ew, eh);
          if (detail === "cards") {
            g.fillStyle = color;
            g.fillRect(X + pad, Y + pad, ew - 2 * pad, ih - pad);
            g.fillStyle = "rgba(255,255,255,0.18)";
            g.fillRect(X + pad, Y + eh * 0.74, ew * 0.6, eh * 0.08);
          } else {
            g.globalAlpha = 0.22;
            g.fillStyle = color;
            g.beginPath();
            g.roundRect(X + pad, Y + pad, ew - 2 * pad, ih - pad, ew * 0.05);
            g.fill();
            g.globalAlpha = 1;
            const gs = Math.min(ew, ih) * 0.55;
            g.save();
            g.translate(X + (ew - gs) / 2, Y + (ih + pad - gs) / 2);
            g.scale(gs / 24, gs / 24);
            g.fill(glyphPaths[i % GLYPHS.length]);
            g.restore();
            g.fillStyle = "rgba(255,255,255,0.85)";
            g.fillText(GLYPH_NAMES[i % GLYPHS.length], X + pad, Y + eh * 0.88, ew - 2 * pad);
          }
          if (i === edited) {
            g.strokeStyle = "#b9a8ff";
            g.lineWidth = 2;
            g.strokeRect(X - 1, Y - 1, ew + 2, eh + 2);
            editedAt = [X + ew * 0.7, Y + eh * 0.7];
          }
        }
      }
    // the collaborator who made the last single edit, as a pointer with a pill label
    if (editedAt) {
      const [px, py] = editedAt;
      g.save();
      g.translate(px, py);
      g.fillStyle = "#b9a8ff";
      g.strokeStyle = "#1c1c22";
      g.lineWidth = 2;
      g.lineJoin = "round";
      g.fill(new Path2D("M0 0 L0 22 L6 17 L10.5 27 L15 25 L10.5 15.5 L18 15.5 Z"));
      g.stroke(new Path2D("M0 0 L0 22 L6 17 L10.5 27 L15 25 L10.5 15.5 L18 15.5 Z"));
      g.beginPath();
      g.roundRect(14, 22, 44, 20, 10);
      g.fill();
      g.fillStyle = "#1c1c22";
      g.font = "700 12px ui-monospace, monospace";
      g.fillText("Ben", 24, 36);
      g.restore();
    }
    return { drawn, sections, detail };
  }, []);

  const report = useCallback(
    (extra = {}) => {
      const S = st.current;
      const v = drawView();
      if (!v) return;
      setStats((prev) => ({
        ...(prev ?? {}),
        drawn: v.drawn,
        culled: S.board.n - v.drawn,
        sectionsInView: v.sections,
        detail: v.detail,
        ...extra,
      }));
    },
    [drawView]
  );

  // ---------- frame loop for batched edits ----------
  const frame = useCallback(() => {
    const S = st.current;
    S.raf = 0;
    const edits = S.pending.length;
    if (edits) {
      const dirty = new Set();
      for (const i of S.pending) {
        S.board.col[i] = 255;
        dirty.add(S.board.secOf[i]);
      }
      S.pending = [];
      dirty.forEach((s) => renderSection(s));
      S.flash = { sections: [...dirty], alpha: 1 };
      S.fadeUntil = performance.now() + 900;
      report({ lastEdits: edits, lastSections: dirty.size });
    }
    if (S.flash.alpha > 0 && !S.reduce) {
      S.flash.alpha = Math.max(0, (S.fadeUntil - performance.now()) / 900);
      if (S.flash.alpha > 0) S.raf = requestAnimationFrame(frame);
    }
    drawOverview();
  }, [drawOverview, renderSection, report]);

  const schedule = useCallback(() => {
    const S = st.current;
    if (!S.raf) S.raf = requestAnimationFrame(frame);
  }, [frame]);

  // ---------- setup and resize ----------
  const layout = useCallback(() => {
    const S = st.current;
    const ov = overviewRef.current;
    const vv = viewRef.current;
    if (!S || !ov || !vv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const ow = ov.clientWidth;
    S.dpr = dpr;
    S.secPx = ow / COLS;
    ov.width = Math.round(ow * dpr);
    ov.height = Math.round((ow * BH) / BW * dpr);
    S.vw = vv.clientWidth;
    S.vh = vv.clientHeight;
    vv.width = Math.round(S.vw * dpr);
    vv.height = Math.round(S.vh * dpr);
    for (let s = 0; s < COLS * ROWS; s++) renderSection(s);
    drawOverview();
    report();
  }, [drawOverview, renderSection, report]);

  useEffect(() => {
    const board = buildBoard();
    // start centred on a frame near the middle of the board
    const mid = board.frames.reduce((best, f) => {
      const d = Math.hypot(f.x + f.w / 2 - BW * 0.42, f.y + f.h / 2 - BH * 0.42);
      return d < best.d ? { f, d } : best;
    }, { d: Infinity }).f;
    const vw0 = ZOOMS[2];
    const vh0 = (vw0 * 10) / 16;
    st.current = {
      board,
      caches: [],
      view: { x: mid.x + mid.w / 2 - vw0 / 2, y: mid.y + 60, w: vw0, h: vh0 },
      pending: [],
      flash: { sections: [], alpha: 0 },
      raf: 0,
      edited: -1,
      reduce,
    };
    setStats({ total: board.n });
    layout();
    const ro = new ResizeObserver(() => layout());
    ro.observe(overviewRef.current);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(st.current?.raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (st.current) st.current.reduce = reduce;
  }, [reduce]);

  // ---------- interaction ----------
  const setView = useCallback(
    (cx, cy, w) => {
      const S = st.current;
      const h = (w * 10) / 16;
      S.view = {
        w,
        h,
        x: Math.max(0, Math.min(BW - w, cx - w / 2)),
        y: Math.max(0, Math.min(BH - h, cy - h / 2)),
      };
      drawOverview();
      report();
    },
    [drawOverview, report]
  );

  const centre = () => {
    const v = st.current.view;
    return [v.x + v.w / 2, v.y + v.h / 2];
  };

  const changeZoom = (z) => {
    const nz = Math.max(0, Math.min(ZOOMS.length - 1, z));
    setZoom(nz);
    const [cx, cy] = centre();
    setView(cx, cy, ZOOMS[nz]);
  };

  const dragOverview = (e) => {
    if (e.type === "pointerdown") e.currentTarget.setPointerCapture(e.pointerId);
    if (e.type === "pointermove" && !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const k = BW / rect.width;
    setView((e.clientX - rect.left) * k, (e.clientY - rect.top) * k, st.current.view.w);
  };

  const dragView = (e) => {
    const S = st.current;
    if (e.type === "pointerdown") {
      e.currentTarget.setPointerCapture(e.pointerId);
      S.drag = { x: e.clientX, y: e.clientY };
      return;
    }
    if (!S.drag || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const k = S.view.w / S.vw;
    const [cx, cy] = centre();
    setView(cx - (e.clientX - S.drag.x) * k, cy - (e.clientY - S.drag.y) * k, S.view.w);
    S.drag = { x: e.clientX, y: e.clientY };
  };

  const onKey = (e) => {
    const step = st.current.view.w * 0.15;
    const [cx, cy] = centre();
    const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (moves[e.key]) {
      e.preventDefault();
      setView(cx + moves[e.key][0], cy + moves[e.key][1], st.current.view.w);
    } else if (e.key === "+" || e.key === "=") changeZoom(zoom + 1);
    else if (e.key === "-") changeZoom(zoom - 1);
  };

  const edit = (count) => {
    const S = st.current;
    const r = Math.random;
    for (let n = 0; n < count; n++) {
      let i;
      if (count === 1) {
        // one collaborator edit inside the viewport, so you can see it
        const v = S.view;
        const B_ = S.board;
        const inView = [];
        for (let sec = 0; sec < COLS * ROWS; sec++)
          for (let j = B_.start[sec]; j < B_.start[sec + 1]; j++) {
            const c = B_.ids[j];
            if (B_.xs[c] >= v.x && B_.xs[c] + B_.cw <= v.x + v.w && B_.ys[c] >= v.y && B_.ys[c] + B_.ch <= v.y + v.h) inView.push(c);
          }
        i = inView.length ? inView[Math.floor(r() * inView.length)] : Math.floor(r() * B_.n);
        S.edited = i;
      } else i = Math.floor(r() * S.board.n);
      S.pending.push(i);
    }
    schedule();
  };

  const btn = "rounded-full border border-white/20 px-3 min-h-[34px] text-xs text-white/85 hover:border-accent hover:text-accent transition-colors";

  return (
    <div role="group" aria-label={alt} className="rounded-lg border border-white/10 bg-[#1c1c22] p-4 md:p-5 flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs text-white/60">
          <span>Whole board · 40 cached sections</span>
          <span>Drag to move the viewport</span>
        </div>
        <canvas
          ref={overviewRef}
          tabIndex={0}
          aria-label="Board overview. Arrow keys move the viewport; plus and minus zoom."
          onKeyDown={onKey}
          onPointerDown={dragOverview}
          onPointerMove={dragOverview}
          className="block w-full rounded-md cursor-crosshair touch-none"
          style={{ aspectRatio: "16/10" }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.35fr_1fr] gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs text-white/60">
            <span>Viewport</span>
            <span>Detail: {stats?.detail ?? "…"}</span>
          </div>
          <canvas
            ref={viewRef}
            aria-label="Viewport: only the elements inside it are drawn, with detail that follows the zoom."
            onPointerDown={dragView}
            onPointerMove={dragView}
            className="block w-full rounded-md border border-accent/60 cursor-grab active:cursor-grabbing touch-none"
            style={{ aspectRatio: "16/10" }}
          />
          <div className="flex flex-wrap gap-2 pt-1">
            <button type="button" className={btn} onClick={() => changeZoom(zoom - 1)} disabled={zoom === 0} aria-label="Zoom out">
              − Zoom out
            </button>
            <button type="button" className={btn} onClick={() => changeZoom(zoom + 1)} disabled={zoom === ZOOMS.length - 1} aria-label="Zoom in">
              + Zoom in
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 text-xs">
            <dt className="text-white/60">Elements on board</dt>
            <dd className="text-right tabular-nums">{stats?.total ? fmt(stats.total) : "…"}</dd>
            <dt className="text-white/60">Drawn in viewport</dt>
            <dd className="text-right tabular-nums text-accent">{stats?.drawn != null ? fmt(stats.drawn) : "…"}</dd>
            <dt className="text-white/60">Culled (not drawn)</dt>
            <dd className="text-right tabular-nums">{stats?.culled != null ? fmt(stats.culled) : "…"}</dd>
            <dt className="text-white/60">Sections touched</dt>
            <dd className="text-right tabular-nums">{stats?.sectionsInView ?? "…"} of 40</dd>
          </dl>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={btn} onClick={() => edit(1)}>
              Collaborator edit
            </button>
            <button type="button" className={btn} onClick={() => edit(25)}>
              25 edits at once
            </button>
          </div>
          <p aria-live="polite" className="text-xs text-white/80 leading-relaxed min-h-[3.5em]">
            {stats?.lastEdits
              ? `${stats.lastEdits} edit${stats.lastEdits > 1 ? "s" : ""} applied in one frame: ${stats.lastSections} section${stats.lastSections > 1 ? "s" : ""} re-rendered, ${40 - stats.lastSections} reused from cache.`
              : "Try an edit: only the section it touches re-renders (flashes mint)."}
          </p>
        </div>
      </div>
      <p className="text-[11px] text-white/50">Fictional board. Counts are computed live by this demo, not measured in production.</p>
    </div>
  );
}
