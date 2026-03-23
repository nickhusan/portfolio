import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import Link from "next/link";
import { getAllBlogPosts, getBlogPost } from "@/lib/content";
import { Badge } from "@/components/ui/Badge";
import { getReadingTime } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { mdxComponents } from "@/components/mdx";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBlogPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.summary };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    author: { "@type": "Person", name: siteConfig.name },
    keywords: post.tags,
  };

  return (
    <div className="max-w-2xl mx-auto px-6 pt-32 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Link
        href="/blog"
        className="text-sm text-text-muted hover:text-text-secondary font-mono transition-colors mb-8 inline-block"
      >
        ← blog
      </Link>

      <div className="flex items-center gap-3 mb-4">
        <time className="text-xs font-mono text-text-muted">
          {post.date} · {getReadingTime(post.content)}
        </time>
        {post.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-8 leading-tight">
        {post.title}
      </h1>

      <div className="prose dark:prose-invert prose-pre:bg-surface prose-pre:border prose-pre:border-card-border prose-code:text-accent prose-code:font-mono prose-headings:font-bold prose-a:text-accent max-w-none">
        <MDXRemote
          source={post.content}
          components={mdxComponents}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
              rehypePlugins: [
                [rehypePrettyCode, { theme: "github-dark-dimmed" }],
              ],
            },
          }}
        />
      </div>
    </div>
  );
}
