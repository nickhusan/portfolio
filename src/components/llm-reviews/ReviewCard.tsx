import Link from "next/link";
import type { LLMReview } from "@/lib/types";

function RatingBar({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1 bg-card-border rounded-full overflow-hidden">
        <div
          className="h-full bg-accent rounded-full"
          style={{ width: `${(rating / 10) * 100}%` }}
        />
      </div>
      <span className="text-xs font-mono text-text-muted w-6 text-right">{rating}</span>
    </div>
  );
}

export function ReviewCard({ review }: { review: LLMReview }) {
  return (
    <Link href={`/llm-reviews/${review.slug}`} className="group block">
      <article className="glass-card p-5">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="text-text-primary font-semibold group-hover:text-accent transition-colors">
              {review.model_name}
            </h3>
            <p className="text-xs text-text-muted font-mono mt-0.5">{review.date}</p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-2xl font-bold text-text-primary">{review.rating}</div>
            <div className="text-xs text-text-muted">/10</div>
          </div>
        </div>

        <RatingBar rating={review.rating} />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {[
            { label: "Params", value: review.parameter_count },
            { label: "VRAM", value: `${review.vram_required_gb}GB` },
            { label: "tok/s", value: review.tokens_per_sec },
            { label: "TTFT", value: `${review.time_to_first_token_ms}ms` },
          ].map((stat) => (
            <div key={stat.label} className="bg-card-bg rounded-lg p-2.5">
              <p className="text-xs text-text-muted font-mono mb-0.5">{stat.label}</p>
              <p className="text-sm text-text-secondary font-mono">{stat.value}</p>
            </div>
          ))}
        </div>

        <p className="text-xs text-text-muted font-mono mt-3">{review.gpu_setup}</p>
      </article>
    </Link>
  );
}
