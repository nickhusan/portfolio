import { ImageResponse } from "next/og";
import { getLearnLogEntry } from "@/lib/content";
import { siteConfig } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getLearnLogEntry(slug);
  if (!entry) {
    return new ImageResponse(<div style={{ backgroundColor: "#080808", width: "100%", height: "100%" }} />, { ...size });
  }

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
        <div style={{ display: "flex", marginBottom: "16px" }}>
          <span style={{ color: "#3b82f6", fontSize: "18px" }}>Learn Log</span>
        </div>
        <div
          style={{
            fontSize: "48px",
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.2,
            marginBottom: "24px",
          }}
        >
          {entry.title}
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          {entry.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: "14px",
                color: "rgba(255,255,255,0.4)",
                border: "1px solid rgba(255,255,255,0.1)",
                padding: "4px 12px",
                borderRadius: "6px",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "60px",
            left: "80px",
            fontSize: "16px",
            color: "rgba(255,255,255,0.2)",
            display: "flex",
            gap: "16px",
          }}
        >
          <span>{siteConfig.name}</span>
          <span>·</span>
          <span>{entry.date}</span>
        </div>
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
