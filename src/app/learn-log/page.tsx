import { Suspense } from "react";
import { getAllLearnLogEntries } from "@/lib/content";
import { EntryCard } from "@/components/learn-log/EntryCard";
import { TagFilter } from "@/components/learn-log/TagFilter";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learn Log",
  description: "Things I learned about GPUs, LLMs, and ML systems.",
};

interface PageProps {
  searchParams: Promise<{ tag?: string }>;
}

export default async function LearnLogPage({ searchParams }: PageProps) {
  const { tag } = await searchParams;
  const entries = getAllLearnLogEntries();
  const allTags = [...new Set(entries.flatMap((e) => e.tags))].sort();
  const filtered = tag ? entries.filter((e) => e.tags.includes(tag)) : entries;

  return (
    <div className="max-w-4xl mx-auto px-6 pt-32 pb-16">
      <div className="font-mono text-sm text-accent mb-4">$ ls learn-log/</div>
      <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-3">Learn Log</h1>
      <p className="text-text-tertiary mb-10">
        Things I picked up — CUDA, LLMs, distributed systems, whatever.
      </p>

      <div className="mb-8">
        <Suspense>
          <TagFilter tags={allTags} />
        </Suspense>
      </div>

      {filtered.length === 0 ? (
        <p className="text-text-muted font-mono text-sm">No entries for tag: {tag}</p>
      ) : (
        <div className="space-y-4">
          {filtered.map((entry) => (
            <EntryCard key={entry.slug} entry={entry} />
          ))}
        </div>
      )}
    </div>
  );
}
