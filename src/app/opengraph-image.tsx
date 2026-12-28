import { ImageResponse } from "next/og";

export const alt = "Rachit Singh, senior backend engineer at Bloomberg moving into AI engineering";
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
          background: "#F6F7F9",
          color: "#171A21",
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
              background: "#171A21",
              color: "#F6F7F9",
              fontSize: 34,
              fontWeight: 700,
              fontFamily: "sans-serif",
            }}
          >
            RS
          </div>
          <div style={{ fontSize: 28, color: "#5E6573" }}>rachitt.in</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>Rachit Singh</div>
          <div style={{ fontSize: 44, color: "#171A21", marginTop: 12, maxWidth: 900 }}>
            Senior backend engineer at Bloomberg, moving into AI engineering.
          </div>
          <div style={{ display: "flex", marginTop: 32, width: 520, height: 14, gap: 6 }}>
            <div style={{ width: 200, background: "#171A21", borderRadius: 3 }} />
            <div style={{ width: 120, background: "#2B50E0", borderRadius: 3 }} />
            <div style={{ width: 180, border: "2px dashed #2B50E0", borderRadius: 3 }} />
          </div>
        </div>
      </div>
    ),
    size
  );
}
