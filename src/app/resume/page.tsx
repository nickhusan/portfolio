import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Education, experience, and skills — Pharath Sathya, Lead ML Engineer & Researcher at Kyoto University.",
};

const skills = {
  "Languages & Frameworks": [
    "Python",
    "C++",
    "TypeScript",
    "React",
    "Next.js",
    "PyTorch",
  ],
  "AI / ML": [
    "LLM Alignment",
    "DSPy",
    "Reward Modeling",
    "RLHF",
    "NLP",
    "Multimodal Models",
  ],
  Infrastructure: [
    "CUDA",
    "vLLM",
    "Docker",
    "Vercel",
    "PostgreSQL",
    "Linux",
  ],
  Languages: ["English (Native)", "Japanese (JLPT N1)", "Khmer (Native)"],
};

const education = [
  {
    degree: "M.S. in Informatics (Intelligence Science and Technology)",
    school: "Kyoto University — Kurohashi Lab",
    period: "Apr 2026 – Mar 2028",
    detail:
      "NLP, LLM Alignment, LLM-as-a-Judge, Multimodal Foundation Models, Multi-Agent Systems, Low-Resource Language Processing (Khmer).",
  },
  {
    degree: "B.S. in Electrical and Electronics Engineering",
    school: "Kyoto University",
    period: "Apr 2022 – Mar 2026",
    detail:
      "Graduation thesis: Evaluation of Large Language Models on Human Creativity Alignment. Signal processing, embedded systems, and AI.",
  },
];

const experience = [
  {
    role: "Lead AI Engineer",
    org: "Senren, Inc.",
    period: "Aug 2025 – Present",
    detail:
      "Prompt optimization with DSPy, experimental-to-production NLP transitions, model selection, cross-stack integration.",
  },
  {
    role: "AI Research Engineer",
    org: "KyotoAI (Government Subsidized Startup)",
    period: "Nov 2025 – Present",
    detail:
      "Custom reward models with RL, RMSearch optimization, LLM coding benchmarking suite against BigCodeBench for B2B enterprise.",
  },
  {
    role: "Undergraduate Researcher — LLM Alignment & Evaluation",
    org: "Kyoto University — Kurohashi Lab",
    period: "Apr 2025 – Mar 2026",
    detail:
      "Authored preprint on AI Creativity Evaluation (arXiv:2601.03698), presented at NLP2026. Benchmarked SOTA models on reasoning and alignment.",
  },
  {
    role: "Hardware Research Engineer (Quantum Sensing)",
    org: "University of Tsukuba",
    period: "Aug 2024",
    detail:
      "Digital pulse generation circuits and precision measurement setups for quantum sensing.",
  },
  {
    role: "Trilingual Technical Interpreter",
    org: "Hanamizuki Co. Ltd",
    period: "Apr 2023 – Present",
    detail:
      "Japanese ↔ English ↔ Khmer. Official interpreter for the Prime Minister of Cambodia's security detail during state visits.",
  },
];

export default function ResumePage() {
  return (
    <div className="max-w-4xl mx-auto px-6 pt-32 pb-16">
      <div className="font-mono text-sm text-accent mb-4">
        $ cat resume.md
      </div>
      <div className="flex items-start justify-between mb-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-2">
            Resume
          </h1>
          <p className="text-text-tertiary">{siteConfig.tagline}</p>
        </div>
        <a
          href={siteConfig.cv}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-sm font-mono px-4 py-2 border border-card-border text-text-muted hover:text-text-primary hover:border-border rounded transition-colors"
        >
          Download PDF
        </a>
      </div>

      {/* Education */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-6 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent" />
          Education
        </h2>
        <div className="space-y-6">
          {education.map((e) => (
            <div key={e.degree} className="pl-5 border-l border-card-border">
              <p className="text-xs font-mono text-text-muted mb-1">
                {e.period}
              </p>
              <h3 className="text-text-primary font-medium mb-0.5">{e.degree}</h3>
              <p className="text-sm text-accent/70 font-mono mb-1">
                {e.school}
              </p>
              <p className="text-sm text-text-tertiary">{e.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-6 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent" />
          Experience
        </h2>
        <div className="space-y-6">
          {experience.map((e) => (
            <div key={e.role + e.org} className="pl-5 border-l border-card-border">
              <p className="text-xs font-mono text-text-muted mb-1">
                {e.period}
              </p>
              <h3 className="text-text-primary font-medium mb-0.5">{e.role}</h3>
              <p className="text-sm text-accent/70 font-mono mb-1">
                {e.org}
              </p>
              <p className="text-sm text-text-tertiary">{e.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section>
        <h2 className="text-lg font-semibold text-text-primary mb-6 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent" />
          Skills
        </h2>
        <div className="space-y-4">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <p className="text-xs font-mono text-text-muted mb-2">
                {category}
              </p>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
