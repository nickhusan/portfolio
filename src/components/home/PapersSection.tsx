import { AnimateIn } from "@/components/ui/AnimateIn";
import type { Paper } from "@/lib/types";

interface PapersSectionProps {
  papers: Paper[];
}

export function PapersSection({ papers }: PapersSectionProps) {
  return (
    <section className="py-32 px-6" id="research">
      <div className="max-w-4xl mx-auto">
        <AnimateIn>
          <div className="font-mono text-sm text-accent mb-4">$ ls papers/</div>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-12 heading-underline">
            Research
          </h2>
        </AnimateIn>

        <div className="space-y-8 mt-8">
          {papers.map((paper, i) => (
            <AnimateIn key={paper.slug} delay={0.1 + i * 0.1}>
              <div className="glass-card p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-lg font-semibold text-text-primary leading-snug">
                    {paper.title}
                  </h3>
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

                <p className="text-sm text-text-tertiary leading-relaxed line-clamp-3">
                  {paper.abstract}
                </p>

                <p className="text-xs text-text-muted mt-3">
                  {paper.authors.join(", ")}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
