"use client";

import { useRouter, useSearchParams } from "next/navigation";

interface TagFilterProps {
  tags: string[];
}

export function TagFilter({ tags }: TagFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTag = searchParams.get("tag");

  function toggle(tag: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (activeTag === tag) {
      params.delete("tag");
    } else {
      params.set("tag", tag);
    }
    router.push(`?${params.toString()}`);
  }

  return (
    <div className="flex gap-2 flex-wrap">
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => toggle(tag)}
          className={`text-xs font-mono px-2.5 py-1 rounded border transition-colors ${
            activeTag === tag
              ? "border-accent text-accent bg-accent/10"
              : "border-card-border text-text-muted hover:border-border hover:text-text-secondary"
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
