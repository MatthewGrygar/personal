import { ImageResponse } from "next/og";

// 180×180 PNG version of icon.svg (blue square, white "MG") for iOS home screens.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#3F38FC",
          color: "#FFFFFF",
          fontFamily: "Helvetica, Arial, sans-serif",
          fontSize: 79,
          fontWeight: 900,
          letterSpacing: -3,
        }}
      >
        MG
      </div>
    ),
    size,
  );
}
