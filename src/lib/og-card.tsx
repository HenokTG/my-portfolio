import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

type OgCardProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  chips: readonly string[];
  footer: string;
};

/** Shared 1200x630 social preview card, in the site's dark palette. */
export function renderOgCard({ eyebrow, title, subtitle, chips, footer }: OgCardProps) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(900px 480px at 8% -10%, rgba(201,163,106,0.28), transparent 60%), #0c0b0a",
          color: "#f3eee6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 24,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#c9a36a",
            }}
          >
            {eyebrow}
          </div>
          <div style={{ marginTop: 24, fontSize: 76, fontWeight: 700, lineHeight: 1.02 }}>{title}</div>
          <div style={{ marginTop: 24, fontSize: 30, lineHeight: 1.35, color: "#a39a8d", maxWidth: 980 }}>
            {subtitle}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, maxWidth: 860 }}>
            {chips.slice(0, 6).map((chip) => (
              <div
                key={chip}
                style={{
                  display: "flex",
                  padding: "8px 18px",
                  borderRadius: 999,
                  border: "1px solid #2c2822",
                  background: "#161412",
                  fontSize: 22,
                  color: "#a39a8d",
                }}
              >
                {chip}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#a39a8d" }}>{footer}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
