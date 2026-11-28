import { ImageResponse } from "next/og";

export const alt = "Rachit Singh — Senior Software Engineer, Backend & Distributed Systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #0b1018 0%, #0f1a24 60%, #0d2b2a 100%)",
          color: "#e8ecf2",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 16,
              border: "3px solid #2dd4bf",
              color: "#2dd4bf",
              fontSize: 34,
              fontWeight: 800,
              fontFamily: "monospace",
            }}
          >
            RS
          </div>
          <div style={{ fontSize: 28, color: "#8a94a6" }}>rachitt.in</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -2 }}>Rachit Singh</div>
          <div style={{ fontSize: 40, color: "#2dd4bf", marginTop: 8 }}>
            Senior Software Engineer @ Bloomberg
          </div>
          <div style={{ fontSize: 30, color: "#8a94a6", marginTop: 24 }}>
            Backend &amp; Distributed Systems · Python · Node.js · Microservices
          </div>
        </div>
      </div>
    ),
    size
  );
}
