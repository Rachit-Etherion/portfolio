import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 12,
          background: "linear-gradient(135deg, #0f172a 0%, #0b1220 100%)",
          border: "3px solid #2dd4bf",
          color: "#2dd4bf",
          fontSize: 38,
          fontWeight: 800,
          letterSpacing: -2,
          fontFamily: "monospace",
        }}
      >
        RS
      </div>
    ),
    size
  );
}
