import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { getReadingTime } from "@/lib/utils";
import type { LearnLogEntry } from "@/lib/types";

export function EntryCard({ entry }: { entry: LearnLogEntry }) {
  return (
    <Link href={`/learn-log/${entry.slug}`} className="group block">
      <article className="glass-card p-5">
        <div className="flex items-center justify-between mb-3">
          <time className="text-xs font-mono text-text-muted">
            {entry.date} · {getReadingTime(entry.content)}
          </time>
          <div className="flex gap-1.5 flex-wrap justify-end">
            {entry.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </div>
        <h3 className="text-text-primary font-semibold group-hover:text-accent transition-colors mb-1.5">
          {entry.title}
        </h3>
        <p className="text-sm text-text-tertiary leading-relaxed">{entry.summary}</p>
      </article>
    </Link>
  );
}
