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
              ? "border-blue-500 text-blue-400 bg-blue-500/10"
              : "border-white/10 text-white/40 hover:border-white/25 hover:text-white/70"
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
