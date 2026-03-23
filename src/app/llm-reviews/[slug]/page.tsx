import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import Link from "next/link";
import { getAllLLMReviews, getLLMReview } from "@/lib/content";
import { mdxComponents } from "@/components/mdx";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const reviews = getAllLLMReviews();
  return reviews.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const review = getLLMReview(slug);
  if (!review) return {};
  return {
    title: review.model_name,
    description: `${review.model_name} review — ${review.rating}/10`,
  };
}

export default async function LLMReviewPage({ params }: PageProps) {
  const { slug } = await params;
  const review = getLLMReview(slug);
  if (!review) notFound();

  const stats = [
    { label: "Parameters", value: review.parameter_count },
    { label: "Quantization", value: review.quantization },
    { label: "VRAM Required", value: `${review.vram_required_gb}GB` },
    { label: "GPU Setup", value: review.gpu_setup },
    { label: "Tensor Parallel", value: `TP=${review.tensor_parallel}` },
    { label: "Context Length", value: review.context_length.toLocaleString() },
    { label: "Tokens/sec", value: review.tokens_per_sec },
    { label: "TTFT", value: `${review.time_to_first_token_ms}ms` },
  ];

  return (
    <div className="max-w-2xl mx-auto px-6 pt-32 pb-16">
      <Link
        href="/llm-reviews"
        className="text-sm text-text-muted hover:text-text-secondary font-mono transition-colors mb-8 inline-block"
      >
        ← llm-reviews
      </Link>

      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary leading-tight">
            {review.model_name}
          </h1>
          <p className="text-text-muted text-sm font-mono mt-1">{review.date}</p>
        </div>
        <div className="text-right shrink-0">
          <div className="text-5xl font-bold text-text-primary">{review.rating}</div>
          <div className="text-sm text-text-muted">/10</div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="glass-card p-3">
            <p className="text-xs text-text-muted font-mono mb-1">{stat.label}</p>
            <p className="text-sm text-text-secondary font-mono">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Pros / Cons */}
      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <div className="bg-green-500/5 border border-green-500/15 rounded-xl p-4">
          <p className="text-xs font-mono text-green-500/60 mb-3">pros</p>
          <ul className="space-y-1.5">
            {review.pros.map((pro) => (
              <li key={pro} className="text-sm text-text-secondary flex gap-2">
                <span className="text-green-500 mt-0.5">+</span>
                {pro}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-red-500/5 border border-red-500/15 rounded-xl p-4">
          <p className="text-xs font-mono text-red-500/60 mb-3">cons</p>
          <ul className="space-y-1.5">
            {review.cons.map((con) => (
              <li key={con} className="text-sm text-text-secondary flex gap-2">
                <span className="text-red-500 mt-0.5">−</span>
                {con}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="prose dark:prose-invert prose-pre:bg-surface prose-pre:border prose-pre:border-card-border prose-code:text-accent prose-code:font-mono prose-headings:font-bold prose-a:text-accent max-w-none">
        <MDXRemote
          source={review.content}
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
