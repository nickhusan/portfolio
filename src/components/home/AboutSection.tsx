import { AnimateIn } from "@/components/ui/AnimateIn";
import { Badge } from "@/components/ui/Badge";

const skills = [
  "CUDA", "PyTorch", "Triton", "vLLM", "Python",
  "C++", "Distributed Training", "Quantization",
  "Speculative Decoding", "Next.js", "TypeScript",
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
                ML/CS researcher focused on efficient LLM inference. I care about
                the gap between benchmark numbers and what actually runs fast on
                real hardware.
              </p>
              <p>
                Most of my work lives at the intersection of systems and ML —
                KV cache compression, speculative decoding, tensor parallelism.
                The kind of problems where the right answer is a C++ kernel, not
                a config flag.
              </p>
              <p>
                Two publications so far. Working on making long-context inference
                not terrible.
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
