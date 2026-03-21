import { AnimateIn } from "@/components/ui/AnimateIn";

interface Reference {
  quote: string;
  name: string;
  title: string;
  relationship: string;
}

const references: Reference[] = [
  {
    quote: "[Placeholder — add real quote]",
    name: "[Name]",
    title: "[Title / Organization]",
    relationship: "Research supervisor",
  },
  {
    quote: "[Placeholder — add real quote]",
    name: "[Name]",
    title: "[Title / Organization]",
    relationship: "Engineering colleague",
  },
  {
    quote: "[Placeholder — add real quote]",
    name: "[Name]",
    title: "[Title / Organization]",
    relationship: "Collaborator",
  },
];

export function ReferencesSection() {
  return (
    <section className="py-32 px-6" id="references">
      <div className="max-w-4xl mx-auto">
        <AnimateIn>
          <div className="font-mono text-sm text-blue-500 mb-4">
            $ cat references.md
          </div>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">
            References
          </h2>
        </AnimateIn>

        <div className="grid md:grid-cols-3 gap-6">
          {references.map((ref, i) => (
            <AnimateIn key={i} delay={0.1 + i * 0.1}>
              <div className="border border-white/8 rounded-xl p-6 bg-white/[0.02] h-full flex flex-col">
                <p className="text-sm text-white/40 leading-relaxed italic flex-1 mb-4">
                  &ldquo;{ref.quote}&rdquo;
                </p>
                <div>
                  <p className="text-white font-medium text-sm">{ref.name}</p>
                  <p className="text-xs text-blue-400/70 font-mono">
                    {ref.title}
                  </p>
                  <p className="text-xs text-white/25 mt-1">
                    {ref.relationship}
                  </p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
