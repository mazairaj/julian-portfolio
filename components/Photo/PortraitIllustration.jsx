"use client";

import Image from "next/image";

// The illustrated half of the hero portrait. The scan line and reveal (globals.css, .portrait-*) stay paused at their
// start, which shows only the photo, until this image has loaded and decoded. It is preloaded at high priority, like the
// photo, so the first sweep isn't left waiting on it. On a slow or failed load the reveal never
// starts, so the photo stays as a stable fallback instead of the line sweeping over an empty layer.
const markReady = (img) => {
  const figure = img.closest("figure");
  if (!figure) return;
  const ready = () => figure.setAttribute("data-ready", "");
  (img.decode ? img.decode() : Promise.resolve()).then(ready, ready);
};

export default function PortraitIllustration({ src, sizes }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      priority
      sizes={sizes}
      className="object-cover object-top"
      onLoad={(e) => markReady(e.currentTarget)}
    />
  );
}
