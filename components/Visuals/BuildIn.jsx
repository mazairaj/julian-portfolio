"use client";

import { useEffect, useRef } from "react";

// One-shot "board loading in" for the canvas covers: cards lift in, tiles fill, swatches fan, cursors arrive.
// The server renders the finished frame. Only a frame that starts below the fold is hidden and then played
// once when it scrolls into view, so nothing on screen ever blinks, and reduced motion keeps the still frame.
export default function BuildIn({ children, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already visible: keep it still
    el.dataset.build = "armed";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.build = "play";
        io.disconnect();
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`build-in ${className}`}>
      {children}
    </div>
  );
}
