import { ImageResponse } from "next/og";

const SIZES: Record<string, number> = {
  "32": 32,
  "192": 192,
  "512": 512,
};

export function generateImageMetadata() {
  return [
    { contentType: "image/png", size: { width: 32, height: 32 }, id: "32" },
    { contentType: "image/png", size: { width: 192, height: 192 }, id: "192" },
    { contentType: "image/png", size: { width: 512, height: 512 }, id: "512" },
  ];
}

export default async function Icon({ id }: { id: Promise<string | number> }) {
  const size = SIZES[String(await id)] ?? 32;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          background: "#D9A62B",
          color: "#ffffff",
          fontWeight: 700,
          fontSize: Math.round(size * 0.62),
          fontFamily: "sans-serif",
        }}
      >
        8
      </div>
    ),
    { width: size, height: size }
  );
}
