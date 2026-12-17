import { ImageResponse } from "next/og";

export const alt = "Janaka Eranda - Full Stack Developer & AI Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#000000",
          backgroundImage:
            "radial-gradient(circle at 80% 30%, rgba(124, 58, 237, 0.32), transparent 50%)",
          padding: "72px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            backgroundColor: "#18181b",
            border: "1px solid #27272a",
            borderRadius: "9999px",
            padding: "10px 22px",
            alignSelf: "flex-start",
            fontSize: "22px",
            color: "#d4d4d8",
          }}
        >
          <span
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              backgroundColor: "#4ade80",
            }}
          />
          Available for Internships • Sri Lanka
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Janaka Eranda
          </div>
          <div
            style={{
              fontSize: "36px",
              fontWeight: 500,
              color: "#a78bfa",
            }}
          >
            Full Stack Developer &amp; AI Engineer
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#a1a1aa",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Building modern web applications, AI-powered solutions, and IoT
            systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #27272a",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#a1a1aa",
          }}
        >
          <div>Next.js • React • TypeScript • Python • AI / RAG • IoT</div>
          <div style={{ color: "#ffffff", fontWeight: 600 }}>
            janakaeranda.konx.cc
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
