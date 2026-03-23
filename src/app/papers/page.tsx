import { getAllPapers } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Papers",
  description: "Published research papers on LLM evaluation, AI creativity, and NLP.",
};

export default function PapersPage() {
  const papers = getAllPapers();

  return (
    <div className="max-w-4xl mx-auto px-6 pt-32 pb-16">
      <div className="font-mono text-sm text-accent mb-4">$ ls papers/</div>
      <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-3">Papers</h1>
      <p className="text-text-tertiary mb-12">
        Research publications on LLM evaluation, AI creativity, and natural language processing.
      </p>

      <div className="space-y-8">
        {papers.map((paper) => (
          <div
            key={paper.slug}
            className="glass-card p-6"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <h2 className="text-lg font-semibold text-text-primary leading-snug">
                {paper.title}
              </h2>
              <div className="flex gap-2 shrink-0">
                {paper.pdf_url && (
                  <a
                    href={paper.pdf_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono px-2.5 py-1 border border-card-border text-text-muted hover:text-text-primary hover:border-border rounded transition-colors"
                  >
                    PDF
                  </a>
                )}
                {paper.code_url && (
                  <a
                    href={paper.code_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono px-2.5 py-1 border border-card-border text-text-muted hover:text-text-primary hover:border-border rounded transition-colors"
                  >
                    Code
                  </a>
                )}
              </div>
            </div>

            <p className="text-sm text-accent/70 font-mono mb-3">
              {paper.venue} · {paper.year}
            </p>

            <p className="text-sm text-text-tertiary leading-relaxed">
              {paper.abstract}
            </p>

            <p className="text-xs text-text-muted mt-3">
              {paper.authors.join(", ")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
