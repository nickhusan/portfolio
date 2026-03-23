import { AnimateIn } from "@/components/ui/AnimateIn";

interface TimelineItem {
  title: string;
  org: string;
  period: string;
  description: string;
  type: "work" | "education";
}

const timeline: TimelineItem[] = [
  {
    title: "M.S. in Informatics (Intelligence Science and Technology)",
    org: "Kyoto University — Kurohashi Lab",
    period: "Apr 2026 – Mar 2028",
    description:
      "Research focus: NLP, LLM Alignment with Human Creativity, LLM-as-a-Judge, Multimodal Foundation Models, Multi-Agent Systems, and Low-Resource Language Processing (Khmer).",
    type: "education",
  },
  {
    title: "Lead AI Engineer",
    org: "Senren, Inc.",
    period: "Aug 2025 – Present",
    description:
      "Architecting prompt optimization with DSPy, leading experimental-to-production NLP transitions. Own model selection decisions and cross-stack integration.",
    type: "work",
  },
  {
    title: "AI Research Engineer",
    org: "KyotoAI (Government Subsidized Startup)",
    period: "Nov 2025 – Present",
    description:
      "Training custom reward models with RL, optimizing RMSearch for retrieval. Built LLM coding benchmarking suite against BigCodeBench for B2B enterprise deployments.",
    type: "work",
  },
  {
    title: "Undergraduate Researcher — LLM Alignment & Evaluation",
    org: "Kyoto University — Kurohashi Lab",
    period: "Apr 2025 – Mar 2026",
    description:
      "Authored preprint on AI Creativity Evaluation (arXiv:2601.03698), presented at NLP2026. Benchmarked SOTA open-weight and proprietary models on reasoning and alignment.",
    type: "education",
  },
  {
    title: "B.S. in Electrical and Electronics Engineering",
    org: "Kyoto University",
    period: "Apr 2022 – Mar 2026",
    description:
      "Graduation thesis: Evaluation of Large Language Models on Human Creativity Alignment. Signal processing, embedded systems, and AI.",
    type: "education",
  },
  {
    title: "Hardware Research Engineer (Quantum Sensing)",
    org: "University of Tsukuba",
    period: "Aug 2024",
    description:
      "Designed digital pulse generation circuits and calibrated precision measurement setups for quantum sensing applications.",
    type: "work",
  },
  {
    title: "Trilingual Technical Interpreter",
    org: "Hanamizuki Co. Ltd",
    period: "Apr 2023 – Present",
    description:
      "Japanese ↔ English ↔ Khmer. Official interpreter for the Prime Minister of Cambodia's security detail during state visits.",
    type: "work",
  },
];

export function ExperienceSection() {
  return (
    <section className="py-32 px-6" id="experience">
      <div className="max-w-4xl mx-auto">
        <AnimateIn>
          <div className="font-mono text-sm text-accent mb-4">
            $ cat experience.md
          </div>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-12 heading-underline">
            Experience
          </h2>
        </AnimateIn>

        <div className="relative mt-8">
          {/* Timeline line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-card-border" />

          <div className="space-y-10">
            {timeline.map((item, i) => (
              <AnimateIn key={i} delay={0.1 + i * 0.1}>
                <div className="relative pl-8">
                  {/* Dot */}
                  <div
                    className={`absolute left-0 top-2 w-[15px] h-[15px] rounded-full border-2 ${
                      item.type === "work"
                        ? "border-accent bg-accent/20"
                        : "border-accent-secondary bg-accent-secondary/20"
                    }`}
                  />

                  <p className="text-xs font-mono text-text-muted mb-1">
                    {item.period}
                  </p>
                  <h3 className="text-text-primary font-semibold mb-0.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-accent/70 font-mono mb-2">
                    {item.org}
                  </p>
                  <p className="text-sm text-text-tertiary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
