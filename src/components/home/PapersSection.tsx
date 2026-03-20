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
          <div className="font-mono text-sm text-blue-500 mb-4">$ ls papers/</div>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">
            Research
          </h2>
        </AnimateIn>

        <div className="space-y-8">
          {papers.map((paper, i) => (
            <AnimateIn key={paper.slug} delay={0.1 + i * 0.1}>
              <div className="group border border-white/8 rounded-xl p-6 hover:border-white/15 transition-colors bg-white/[0.02]">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-lg font-semibold text-white leading-snug">
                    {paper.title}
                  </h3>
                  <div className="flex gap-2 shrink-0">
                    {paper.pdf_url && (
                      <a
                        href={paper.pdf_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono px-2.5 py-1 border border-white/10 text-white/50 hover:text-white hover:border-white/25 rounded transition-colors"
                      >
                        PDF
                      </a>
                    )}
                    {paper.code_url && (
                      <a
                        href={paper.code_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono px-2.5 py-1 border border-white/10 text-white/50 hover:text-white hover:border-white/25 rounded transition-colors"
                      >
                        Code
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-sm text-blue-400/70 font-mono mb-3">
                  {paper.venue} · {paper.year}
                </p>

                <p className="text-sm text-white/40 leading-relaxed line-clamp-3">
                  {paper.abstract}
                </p>

                <p className="text-xs text-white/25 mt-3">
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
