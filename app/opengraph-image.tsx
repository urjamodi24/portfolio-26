import { ImageResponse } from "next/og";

export const alt = "Urja Modi — Software Engineer, full-stack & frontend.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "edge";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          // Satori rejects a plain colour inside a multi-layer `background`, so colour and gradients are separate.
          backgroundColor: "#0E0D10",
          backgroundImage: "radial-gradient(circle at 85% 15%, rgba(255,46,136,0.35), transparent 50%), radial-gradient(circle at 10% 100%, rgba(139,61,255,0.35), transparent 50%)",
          color: "#F7F1EA",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#ABA2B3", letterSpacing: 2 }}>
          <span style={{ color: "#FF2E88" }}>URJA MODI</span>
          <span>SOFTWARE ENGINEER · BENGALURU</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 96, fontStyle: "italic", fontFamily: "serif" }}>I craft</span>
          <span style={{ fontSize: 120, fontWeight: 800, letterSpacing: -2 }}>PRODUCTS</span>
          <span style={{ fontSize: 96, display: "flex", gap: 24 }}>
            <span style={{ fontStyle: "italic", fontFamily: "serif" }}>that</span>
            <span style={{ fontWeight: 800, color: "#FF2E88", fontSize: 120 }}>THINK.</span>
          </span>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#19E3FF" }}>React · Next.js · TypeScript · Spring Boot</div>
      </div>
    ),
    size,
  );
}
