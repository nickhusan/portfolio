export default function LearnLogLoading() {
  return (
    <div className="max-w-4xl mx-auto px-6 pt-32 pb-16">
      <div className="h-4 w-32 bg-card-bg rounded mb-4 animate-pulse" />
      <div className="h-12 w-64 bg-card-bg rounded mb-3 animate-pulse" />
      <div className="h-5 w-96 bg-card-bg rounded mb-10 animate-pulse" />

      <div className="h-8 w-full bg-card-bg rounded mb-8 animate-pulse" />

      <div className="space-y-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="border border-card-border rounded-xl p-5 animate-pulse"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="h-3 w-24 bg-card-bg rounded" />
              <div className="flex gap-1.5">
                <div className="h-5 w-12 bg-card-bg rounded" />
                <div className="h-5 w-16 bg-card-bg rounded" />
              </div>
            </div>
            <div className="h-5 w-3/4 bg-card-bg rounded mb-1.5" />
            <div className="h-4 w-full bg-card-bg rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
