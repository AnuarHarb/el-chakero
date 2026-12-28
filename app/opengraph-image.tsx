import { ImageResponse } from "next/og";
import { NOMBRE } from "@/lib/site";

export const alt = `${NOMBRE} — noticias de San Basilio de Palenque`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 64,
          background: "linear-gradient(145deg, #1a1a1a 0%, #3d2914 55%, #c45c26 100%)",
          color: "#f5f0e8",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            opacity: 0.85,
            marginBottom: 16,
          }}
        >
          San Basilio de Palenque
        </div>
        <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1.05, marginBottom: 24 }}>
          {NOMBRE}
        </div>
        <p style={{ fontSize: 32, maxWidth: 900, lineHeight: 1.35, opacity: 0.92 }}>
          Las noticias se oyen antes de leerse
        </p>
      </div>
    ),
    { ...size },
  );
}