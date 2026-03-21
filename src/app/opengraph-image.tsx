import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#080808",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", marginBottom: "24px" }}>
          <span style={{ color: "#3b82f6", fontSize: "20px" }}>$ whoami</span>
        </div>
        <div
          style={{
            fontSize: "64px",
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.1,
            marginBottom: "16px",
          }}
        >
          {siteConfig.name}
        </div>
        <div
          style={{
            fontSize: "24px",
            color: "rgba(255,255,255,0.4)",
            lineHeight: 1.4,
          }}
        >
          {siteConfig.tagline}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "60px",
            left: "80px",
            fontSize: "16px",
            color: "rgba(255,255,255,0.2)",
          }}
        >
          {siteConfig.url}
        </div>
        {/* Accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "4px",
            backgroundColor: "#3b82f6",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
