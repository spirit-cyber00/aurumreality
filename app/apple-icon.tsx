import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#6F0111", color: "#C9A46A", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 110, fontWeight: 300 }}>
        A
      </div>
    ),
    size,
  );
}
