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
    title: "M.S. Student — Language Media Processing Lab",
    org: "Kyoto University (Kurohashi Lab)",
    period: "Apr 2026 – Present",
    description:
      "Graduate research on multi-agent AI systems and collective intelligence in creative problem-solving. Extending AI creativity evaluation to multimodal domains.",
    type: "education",
  },
  {
    title: "Lead ML Engineer",
    org: "Senren, Inc.",
    period: "2024 – Present",
    description:
      "Architecting automation logic for production NLP services. Leading model evaluation, deployment pipelines, and inference optimization with vLLM.",
    type: "work",
  },
  {
    title: "B.E. Electrical & Electronics Engineering",
    org: "Kyoto University",
    period: "2022 – 2026",
    description:
      "Focus on signal processing, embedded systems, and AI. Research at the intersection of hardware and machine learning.",
    type: "education",
  },
  {
    title: "Research Intern — Quantum Sensing",
    org: "University of Tsukuba",
    period: "Summer 2024",
    description:
      "Designed precision timing circuits for quantum sensing applications. Hardware-software co-design for measurement systems.",
    type: "work",
  },
];

export function ExperienceSection() {
  return (
    <section className="py-32 px-6" id="experience">
      <div className="max-w-4xl mx-auto">
        <AnimateIn>
          <div className="font-mono text-sm text-blue-500 mb-4">
            $ cat experience.md
          </div>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">
            Experience
          </h2>
        </AnimateIn>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/10" />

          <div className="space-y-10">
            {timeline.map((item, i) => (
              <AnimateIn key={i} delay={0.1 + i * 0.1}>
                <div className="relative pl-8">
                  {/* Dot */}
                  <div
                    className={`absolute left-0 top-2 w-[15px] h-[15px] rounded-full border-2 ${
                      item.type === "work"
                        ? "border-blue-500 bg-blue-500/20"
                        : "border-white/30 bg-white/10"
                    }`}
                  />

                  <p className="text-xs font-mono text-white/30 mb-1">
                    {item.period}
                  </p>
                  <h3 className="text-white font-semibold mb-0.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-blue-400/70 font-mono mb-2">
                    {item.org}
                  </p>
                  <p className="text-sm text-white/40 leading-relaxed">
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
