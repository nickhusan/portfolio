import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Now",
  description: "What Pharath Sathya is currently working on — updated March 2026.",
};

export default function NowPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-32 pb-16">
      <div className="font-mono text-sm text-accent mb-4">$ cat now.md</div>
      <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-2">Now</h1>
      <p className="text-xs font-mono text-text-muted mb-12">
        Last updated: March 2026 · Kyoto, Japan
      </p>

      <div className="space-y-10">
        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            Currently Working On
          </h2>
          <ul className="space-y-3 text-sm text-text-tertiary leading-relaxed">
            <li className="pl-4 border-l border-card-border">
              <span className="text-text-secondary">M.S. research</span> at Kurohashi
              Lab — multi-agent creative intelligence and LLM-as-a-Judge
              refinement
            </li>
            <li className="pl-4 border-l border-card-border">
              <span className="text-text-secondary">Lead AI Engineer</span> at Senren
              — prompt optimization with DSPy, shipping NLP services to
              production
            </li>
            <li className="pl-4 border-l border-card-border">
              <span className="text-text-secondary">AI Research Engineer</span> at
              KyotoAI — reward model training and LLM benchmarking for enterprise
            </li>
            <li className="pl-4 border-l border-card-border">
              Refining <span className="text-text-secondary">LLM-as-a-Judge</span>{" "}
              methods by testing the limits of open-source models as evaluators
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent" />
            Exploring
          </h2>
          <ul className="space-y-3 text-sm text-text-tertiary leading-relaxed">
            <li className="pl-4 border-l border-card-border">
              Planning the{" "}
              <span className="text-text-secondary">
                AI creativity evaluation framework for images
              </span>{" "}
              — extending from text-based evaluation
            </li>
            <li className="pl-4 border-l border-card-border">
              Gathering resources to build a{" "}
              <span className="text-text-secondary">native LLM in Khmer</span> — one
              of the most under-represented languages in existing models
            </li>
            <li className="pl-4 border-l border-card-border">
              Multi-agent architectures where specialized agents negotiate on
              creative output quality
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-text-muted" />
            What&apos;s Next
          </h2>
          <ul className="space-y-3 text-sm text-text-tertiary leading-relaxed">
            <li className="pl-4 border-l border-card-border">
              Publish follow-up to NLP2026 paper with image creativity
              evaluation results
            </li>
            <li className="pl-4 border-l border-card-border">
              Open-source the AI creativity benchmarking suite
            </li>
            <li className="pl-4 border-l border-card-border">
              Build a Khmer language tokenizer optimized for the script&apos;s
              unique morphology
            </li>
          </ul>
        </section>
      </div>

      <div className="mt-16 pt-8 border-t border-card-border text-xs text-text-muted font-mono">
        This is a{" "}
        <a
          href="https://nownownow.com/about"
          target="_blank"
          rel="noopener noreferrer"
          className="text-text-muted hover:text-text-secondary underline underline-offset-2 transition-colors"
        >
          /now page
        </a>
        . Updated manually when things change.
      </div>
    </div>
  );
}
