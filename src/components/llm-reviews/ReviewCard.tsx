import Link from "next/link";
import type { LLMReview } from "@/lib/types";

function RatingBar({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-500 rounded-full"
          style={{ width: `${(rating / 10) * 100}%` }}
        />
      </div>
      <span className="text-xs font-mono text-white/50 w-6 text-right">{rating}</span>
    </div>
  );
}

export function ReviewCard({ review }: { review: LLMReview }) {
  return (
    <Link href={`/llm-reviews/${review.slug}`} className="group block">
      <article className="border border-white/8 rounded-xl p-5 hover:border-white/20 hover:bg-white/[0.02] hover:-translate-y-0.5 transition-all duration-200">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="text-white font-semibold group-hover:text-blue-300 transition-colors">
              {review.model_name}
            </h3>
            <p className="text-xs text-white/30 font-mono mt-0.5">{review.date}</p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-2xl font-bold text-white">{review.rating}</div>
            <div className="text-xs text-white/30">/10</div>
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
            <div key={stat.label} className="bg-white/[0.03] rounded-lg p-2.5">
              <p className="text-xs text-white/25 font-mono mb-0.5">{stat.label}</p>
              <p className="text-sm text-white/80 font-mono">{stat.value}</p>
            </div>
          ))}
        </div>

        <p className="text-xs text-white/30 font-mono mt-3">{review.gpu_setup}</p>
      </article>
    </Link>
  );
}
