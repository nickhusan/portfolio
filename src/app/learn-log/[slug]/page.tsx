import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import Link from "next/link";
import { getAllLearnLogEntries, getLearnLogEntry } from "@/lib/content";
import { Badge } from "@/components/ui/Badge";
import { getReadingTime } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { mdxComponents } from "@/components/mdx";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const entries = getAllLearnLogEntries();
  return entries.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getLearnLogEntry(slug);
  if (!entry) return {};
  return { title: entry.title, description: entry.summary };
}

export default async function LearnLogEntryPage({ params }: PageProps) {
  const { slug } = await params;
  const entry = getLearnLogEntry(slug);
  if (!entry) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: entry.title,
    description: entry.summary,
    datePublished: entry.date,
    author: { "@type": "Person", name: siteConfig.name },
    keywords: entry.tags,
  };

  return (
    <div className="max-w-2xl mx-auto px-6 pt-32 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Link
        href="/learn-log"
        className="text-sm text-text-muted hover:text-text-secondary font-mono transition-colors mb-8 inline-block"
      >
        ← learn-log
      </Link>

      <div className="flex items-center gap-3 mb-4">
        <time className="text-xs font-mono text-text-muted">
          {entry.date} · {getReadingTime(entry.content)}
        </time>
        {entry.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-8 leading-tight">
        {entry.title}
      </h1>

      <div className="prose dark:prose-invert prose-pre:bg-surface prose-pre:border prose-pre:border-card-border prose-code:text-accent prose-code:font-mono prose-headings:font-bold prose-a:text-accent max-w-none">
        <MDXRemote
          source={entry.content}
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
