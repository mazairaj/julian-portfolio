import { ImageResponse } from "next/og";

// og-1: link preview for every page. Built in code; JetBrains Mono when the font can be fetched at build time.
export const alt = "Julian Mazaira: I design and build complex, interactive software, from real-time collaborative canvases to AI-powered tools for enterprise workflows.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function mono(weight) {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@${weight}`, {
      headers: { "User-Agent": "Mozilla/4.0" }, // older UA → TTF instead of WOFF2
    })).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const [regular, bold] = await Promise.all([mono(400), mono(700)]);
  const fonts = [
    regular && { name: "JetBrains Mono", data: regular, weight: 400, style: "normal" },
    bold && { name: "JetBrains Mono", data: bold, weight: 700, style: "normal" },
  ].filter(Boolean);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#1c1c22",
          backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px",
          color: "#fff",
          fontFamily: fonts.length ? "JetBrains Mono" : "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 26, color: "rgba(255,255,255,0.7)", letterSpacing: 2 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#00ff99" }} />
          JULIAN MAZAIRA · SENIOR SOFTWARE ENGINEER
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", fontSize: 50, fontWeight: 700, lineHeight: 1.2, maxWidth: 1040 }}>
          {[
            ["I"], ["design"], ["and"], ["build"], ["complex,"], ["interactive"], ["software,"], ["from"],
            ["real-time", true], ["collaborative", true], ["canvases", true], ["to"], ["AI-powered", true], ["tools", true],
            ["for"], ["enterprise"], ["workflows."],
          ].map(([w, accent, gap = 18], i) => (
            <span key={i} style={{ marginRight: gap, color: accent ? "#00ff99" : "#fff" }}>{w}</span>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "rgba(255,255,255,0.7)" }}>
          <span>julianbuilds.com</span>
          <span>New York &amp; Miami</span>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
