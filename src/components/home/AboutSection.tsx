import { AnimateIn } from "@/components/ui/AnimateIn";
import { Badge } from "@/components/ui/Badge";

const skills = [
  "NLP", "Multi-agent Systems", "Python", "PyTorch",
  "Signal Processing", "Embedded Systems", "C/C++",
  "Computer Vision", "LLM Evaluation", "CUDA",
  "Verilog", "TypeScript",
];

export function AboutSection() {
  return (
    <section className="py-32 px-6" id="about">
      <div className="max-w-4xl mx-auto">
        <AnimateIn>
          <div className="font-mono text-sm text-blue-500 mb-4">$ cat about.md</div>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            About
          </h2>
        </AnimateIn>

        <div className="grid md:grid-cols-2 gap-16">
          <AnimateIn delay={0.15}>
            <div className="space-y-4 text-white/60 leading-relaxed">
              <p>
                Senior-year Electrical & Electronics Engineering student at Kyoto University,
                operating at the intersection of Signal Processing, Embedded Systems, and AI.
                In April 2026, I begin my M.S. at Kyoto University continuing research at the
                Language Media Processing Lab (Kurohashi Lab).
              </p>
              <p>
                My research focuses on multi-agent AI systems and collective intelligence in
                creative problem-solving. My current work evaluates AI creativity in
                storytelling — and I want to extend it to audio, image, and video.
                When LM-as-judge experiments diverge completely from human ground truth,
                that's not a failure to me. That's a gold mine.
              </p>
              <p>
                Beyond academia, I'm Lead ML Engineer at Senren, Inc., architecting
                automation logic for production NLP services. Previously I designed
                precision timing circuits for Quantum Sensing at the University of Tsukuba.
                I like sitting where hardware meets software — understanding both sides is
                an unfair advantage.
              </p>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.2}>
            <div>
              <p className="text-white/30 text-sm font-mono mb-4">skills</p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
