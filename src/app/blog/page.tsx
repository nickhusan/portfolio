import { Suspense } from "react";
import Link from "next/link";
import { getAllBlogPosts } from "@/lib/content";
import { TagFilter } from "@/components/learn-log/TagFilter";
import { Badge } from "@/components/ui/Badge";
import { getReadingTime } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Writing about LLMs, AI research, NLP, and building things that work.",
};

interface PageProps {
  searchParams: Promise<{ tag?: string }>;
}

export default async function BlogPage({ searchParams }: PageProps) {
  const { tag } = await searchParams;
  const posts = getAllBlogPosts();
  const allTags = [...new Set(posts.flatMap((p) => p.tags))].sort();
  const filtered = tag ? posts.filter((p) => p.tags.includes(tag)) : posts;

  return (
    <div className="max-w-4xl mx-auto px-6 pt-32 pb-16">
      <div className="font-mono text-sm text-accent mb-4">$ ls blog/</div>
      <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-3">Blog</h1>
      <p className="text-text-tertiary mb-10">
        Longer-form writing on AI research, engineering, and things I find
        interesting.
      </p>

      <div className="mb-8">
        <Suspense>
          <TagFilter tags={allTags} />
        </Suspense>
      </div>

      {filtered.length === 0 ? (
        <p className="text-text-muted font-mono text-sm">
          No posts for tag: {tag}
        </p>
      ) : (
        <div className="space-y-6">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block group glass-card p-6"
            >
              <div className="flex items-center gap-3 mb-2">
                <time className="text-xs font-mono text-text-muted">
                  {post.date} · {getReadingTime(post.content)}
                </time>
                {post.tags.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
              <h2 className="text-lg font-semibold text-text-primary group-hover:text-accent transition-colors mb-1">
                {post.title}
              </h2>
              <p className="text-sm text-text-tertiary leading-relaxed">
                {post.summary}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
