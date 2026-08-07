import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#D9A62B",
          color: "#ffffff",
          fontWeight: 700,
          fontSize: 112,
          fontFamily: "sans-serif",
        }}
      >
        8
      </div>
    ),
    { ...size }
  );
}
