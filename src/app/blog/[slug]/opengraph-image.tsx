import { ImageResponse } from "next/og";
import { getBlogPost } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug);
  const title = post?.title ?? "Blog";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "60px 80px",
          backgroundColor: "#050505",
          color: "#fff",
        }}
      >
        <div
          style={{
            width: 64,
            height: 4,
            backgroundColor: "#3b82f6",
            marginBottom: 32,
          }}
        />
        <div
          style={{
            fontSize: 48,
            fontWeight: 700,
            lineHeight: 1.2,
            marginBottom: 16,
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 20, color: "rgba(255,255,255,0.4)" }}>
          nick.dev / blog
        </div>
      </div>
    ),
    { ...size }
  );
}
