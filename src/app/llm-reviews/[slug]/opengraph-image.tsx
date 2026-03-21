import { ImageResponse } from "next/og";
import { getLLMReview } from "@/lib/content";
import { siteConfig } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const review = getLLMReview(slug);
  if (!review) {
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
          <span style={{ color: "#3b82f6", fontSize: "18px" }}>LLM Review</span>
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: "24px", marginBottom: "32px" }}>
          <span style={{ fontSize: "48px", fontWeight: 700, color: "#ffffff" }}>
            {review.model_name}
          </span>
          <span style={{ fontSize: "36px", fontWeight: 700, color: "rgba(255,255,255,0.6)" }}>
            {review.rating}/10
          </span>
        </div>
        <div style={{ display: "flex", gap: "32px" }}>
          {[
            { label: "Params", value: review.parameter_count },
            { label: "VRAM", value: `${review.vram_required_gb}GB` },
            { label: "tok/s", value: `${review.tokens_per_sec}` },
            { label: "TTFT", value: `${review.time_to_first_token_ms}ms` },
          ].map((stat) => (
            <div key={stat.label} style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.25)", marginBottom: "4px" }}>
                {stat.label}
              </span>
              <span style={{ fontSize: "18px", color: "rgba(255,255,255,0.8)" }}>
                {stat.value}
              </span>
            </div>
          ))}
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
          {siteConfig.name}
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
