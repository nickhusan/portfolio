"use client";

import { useRouter, useSearchParams } from "next/navigation";

const SORT_OPTIONS = [
  { label: "Rating", value: "rating" },
  { label: "Speed", value: "speed" },
  { label: "VRAM", value: "vram" },
  { label: "Params", value: "params" },
];

export function SortFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const active = searchParams.get("sort") ?? "rating";

  function setSort(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", value);
    router.push(`?${params.toString()}`);
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-text-muted font-mono">sort:</span>
      {SORT_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          onClick={() => setSort(opt.value)}
          className={`text-xs font-mono px-2.5 py-1 rounded border transition-colors ${
            active === opt.value
              ? "border-accent text-accent bg-accent/10"
              : "border-card-border text-text-muted hover:border-border hover:text-text-secondary"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
