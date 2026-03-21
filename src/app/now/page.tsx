import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Now",
  description: "What Pharath Sathya is currently working on — updated March 2026.",
};

export default function NowPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-32 pb-16">
      <div className="font-mono text-sm text-blue-500 mb-4">$ cat now.md</div>
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Now</h1>
      <p className="text-xs font-mono text-white/25 mb-12">
        Last updated: March 2026 · Kyoto, Japan
      </p>

      <div className="space-y-10">
        <section>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            Currently Working On
          </h2>
          <ul className="space-y-3 text-sm text-white/40 leading-relaxed">
            <li className="pl-4 border-l border-white/8">
              <span className="text-white/60">M.S. research</span> at Kurohashi
              Lab — multi-agent creative intelligence and LLM-as-a-Judge
              refinement
            </li>
            <li className="pl-4 border-l border-white/8">
              <span className="text-white/60">Lead AI Engineer</span> at Senren
              — prompt optimization with DSPy, shipping NLP services to
              production
            </li>
            <li className="pl-4 border-l border-white/8">
              <span className="text-white/60">AI Research Engineer</span> at
              KyotoAI — reward model training and LLM benchmarking for enterprise
            </li>
            <li className="pl-4 border-l border-white/8">
              Refining <span className="text-white/60">LLM-as-a-Judge</span>{" "}
              methods by testing the limits of open-source models as evaluators
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            Exploring
          </h2>
          <ul className="space-y-3 text-sm text-white/40 leading-relaxed">
            <li className="pl-4 border-l border-white/8">
              Planning the{" "}
              <span className="text-white/60">
                AI creativity evaluation framework for images
              </span>{" "}
              — extending from text-based evaluation
            </li>
            <li className="pl-4 border-l border-white/8">
              Gathering resources to build a{" "}
              <span className="text-white/60">native LLM in Khmer</span> — one
              of the most under-represented languages in existing models
            </li>
            <li className="pl-4 border-l border-white/8">
              Multi-agent architectures where specialized agents negotiate on
              creative output quality
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white/30" />
            What&apos;s Next
          </h2>
          <ul className="space-y-3 text-sm text-white/40 leading-relaxed">
            <li className="pl-4 border-l border-white/8">
              Publish follow-up to NLP2026 paper with image creativity
              evaluation results
            </li>
            <li className="pl-4 border-l border-white/8">
              Open-source the AI creativity benchmarking suite
            </li>
            <li className="pl-4 border-l border-white/8">
              Build a Khmer language tokenizer optimized for the script&apos;s
              unique morphology
            </li>
          </ul>
        </section>
      </div>

      <div className="mt-16 pt-8 border-t border-white/5 text-xs text-white/20 font-mono">
        This is a{" "}
        <a
          href="https://nownownow.com/about"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/30 hover:text-white/50 underline underline-offset-2 transition-colors"
        >
          /now page
        </a>
        . Updated manually when things change.
      </div>
    </div>
  );
}
