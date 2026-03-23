import { Suspense } from "react";
import { getAllLLMReviews } from "@/lib/content";
import { ReviewCard } from "@/components/llm-reviews/ReviewCard";
import { SortFilter } from "@/components/llm-reviews/SortFilter";
import type { LLMReview } from "@/lib/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LLM Reviews",
  description: "Hands-on reviews of open LLMs — real hardware, real benchmarks.",
};

interface PageProps {
  searchParams: Promise<{ sort?: string }>;
}

function sortReviews(reviews: LLMReview[], sort: string): LLMReview[] {
  switch (sort) {
    case "speed":
      return [...reviews].sort((a, b) => b.tokens_per_sec - a.tokens_per_sec);
    case "vram":
      return [...reviews].sort((a, b) => a.vram_required_gb - b.vram_required_gb);
    case "params":
      return [...reviews].sort((a, b) =>
        a.parameter_count.localeCompare(b.parameter_count)
      );
    default:
      return [...reviews].sort((a, b) => b.rating - a.rating);
  }
}

export default async function LLMReviewsPage({ searchParams }: PageProps) {
  const { sort = "rating" } = await searchParams;
  const reviews = getAllLLMReviews();
  const sorted = sortReviews(reviews, sort);

  return (
    <div className="max-w-4xl mx-auto px-6 pt-32 pb-16">
      <div className="font-mono text-sm text-accent mb-4">$ ls llm-reviews/</div>
      <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-3">LLM Reviews</h1>
      <p className="text-text-tertiary mb-10">
        Real hardware. Real benchmarks. Opinions not sponsored.
      </p>

      <div className="mb-8">
        <Suspense>
          <SortFilter />
        </Suspense>
      </div>

      <div className="space-y-4">
        {sorted.map((review) => (
          <ReviewCard key={review.slug} review={review} />
        ))}
      </div>
    </div>
  );
}
