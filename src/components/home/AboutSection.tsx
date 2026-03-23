import Image from "next/image";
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
    <section className="py-32 px-6 bg-surface" id="about">
      <div className="max-w-4xl mx-auto">
        <AnimateIn>
          <div className="font-mono text-sm text-accent mb-4">$ cat about.md</div>
        </AnimateIn>

        <AnimateIn delay={0.05}>
          <div className="flex items-center gap-6 mb-8">
            <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden shrink-0 ring-2 ring-accent/20 shadow-lg shadow-accent/10">
              <Image
                src="/graduation.jpg"
                alt="Pharath Sathya"
                fill
                className="object-cover"
                priority
              />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary heading-underline">
              About
            </h2>
          </div>
        </AnimateIn>

        <div className="grid md:grid-cols-2 gap-16 mt-8">
          <AnimateIn delay={0.15}>
            <div className="space-y-4 text-text-secondary leading-relaxed">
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
                that&apos;s not a failure to me. That&apos;s a gold mine.
              </p>
              <p>
                Beyond academia, I&apos;m Lead ML Engineer at Senren, Inc., architecting
                automation logic for production NLP services. Previously I designed
                precision timing circuits for Quantum Sensing at the University of Tsukuba.
                I like sitting where hardware meets software — understanding both sides is
                an unfair advantage.
              </p>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.2}>
            <div>
              <p className="text-text-muted text-sm font-mono mb-4">skills</p>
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
