import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Research Interests",
  description:
    "Current research focus areas: LLM alignment, AI creativity evaluation, multi-agent systems, multimodal models, and low-resource NLP.",
};

const areas = [
  {
    title: "LLM Alignment & Creativity Evaluation",
    status: "Active — M.S. thesis direction",
    description:
      "Developing evaluation frameworks that measure AI creativity beyond simple novelty. Current work focuses on LLM-as-a-Judge methods, testing the limits of open-source judge models, and building reward models that capture the gap between what's creative and what's actually enjoyable to read.",
    related: ["arXiv:2601.03698", "NLP2026 presentation", "ANLP paper"],
  },
  {
    title: "Multi-Agent Systems & Collective Intelligence",
    status: "Starting — M.S. research",
    description:
      "Exploring how multiple LLM agents can collaborate on creative tasks. Interested in emergent behaviors when agents with different specializations (critic, writer, editor) negotiate on output quality — and whether collective judgment outperforms single-model evaluation.",
    related: [],
  },
  {
    title: "Multimodal Foundation Models",
    status: "Planning",
    description:
      "Extending the AI creativity evaluation framework from text to images. The challenge: visual creativity has different dimensions than textual creativity — spatial composition, style coherence, and emotional impact need different measurement approaches.",
    related: [],
  },
  {
    title: "Low-Resource Language Processing (Khmer)",
    status: "Gathering resources",
    description:
      "Working toward building a native LLM for the Khmer language. Khmer is severely under-represented in existing training corpora, and its unique script and morphology pose specific tokenization and embedding challenges that don't transfer well from high-resource language approaches.",
    related: [],
  },
];

export default function ResearchPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 pt-32 pb-16">
      <div className="font-mono text-sm text-blue-500 mb-4">
        $ cat research-interests.md
      </div>
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
        Research Interests
      </h1>
      <p className="text-white/40 mb-12">
        What I&apos;m working on, thinking about, and planning to explore.
      </p>

      <div className="space-y-10">
        {areas.map((area) => (
          <div
            key={area.title}
            className="border border-white/8 rounded-xl p-6 bg-white/[0.02]"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <h2 className="text-lg font-semibold text-white">
                {area.title}
              </h2>
              <span className="shrink-0 text-xs font-mono px-2.5 py-1 border border-white/10 text-white/30 rounded">
                {area.status}
              </span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed mb-3">
              {area.description}
            </p>
            {area.related.length > 0 && (
              <div className="flex gap-2 flex-wrap">
                {area.related.map((r) => (
                  <span
                    key={r}
                    className="text-xs font-mono text-blue-400/50 bg-blue-500/5 px-2 py-0.5 rounded"
                  >
                    {r}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
