export default function LLMReviewsLoading() {
  return (
    <div className="max-w-4xl mx-auto px-6 pt-32 pb-16">
      <div className="h-4 w-36 bg-white/5 rounded mb-4 animate-pulse" />
      <div className="h-12 w-72 bg-white/5 rounded mb-3 animate-pulse" />
      <div className="h-5 w-80 bg-white/5 rounded mb-10 animate-pulse" />

      <div className="h-10 w-full bg-white/5 rounded mb-8 animate-pulse" />

      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="border border-white/5 rounded-xl p-5 animate-pulse"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="h-5 w-40 bg-white/5 rounded mb-1.5" />
                <div className="h-3 w-24 bg-white/5 rounded" />
              </div>
              <div className="h-10 w-12 bg-white/5 rounded" />
            </div>
            <div className="h-1 w-full bg-white/5 rounded mb-4" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, j) => (
                <div key={j} className="h-14 bg-white/[0.03] rounded-lg" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
