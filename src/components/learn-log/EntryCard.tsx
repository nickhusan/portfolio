import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { getReadingTime } from "@/lib/utils";
import type { LearnLogEntry } from "@/lib/types";

export function EntryCard({ entry }: { entry: LearnLogEntry }) {
  return (
    <Link href={`/learn-log/${entry.slug}`} className="group block">
      <article className="border border-white/8 rounded-xl p-5 hover:border-white/20 hover:bg-white/[0.02] hover:-translate-y-0.5 transition-all duration-200">
        <div className="flex items-center justify-between mb-3">
          <time className="text-xs font-mono text-white/30">
            {entry.date} · {getReadingTime(entry.content)}
          </time>
          <div className="flex gap-1.5 flex-wrap justify-end">
            {entry.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </div>
        <h3 className="text-white font-semibold group-hover:text-blue-300 transition-colors mb-1.5">
          {entry.title}
        </h3>
        <p className="text-sm text-white/40 leading-relaxed">{entry.summary}</p>
      </article>
    </Link>
  );
}
