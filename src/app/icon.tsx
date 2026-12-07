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
          borderRadius: 14,
          background: "#0c0b0a",
          color: "#c9a36a",
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        HA
      </div>
    ),
    size,
  );
}
