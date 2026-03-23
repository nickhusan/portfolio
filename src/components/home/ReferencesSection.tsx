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
    <section className="py-32 px-6 bg-surface" id="references">
      <div className="max-w-4xl mx-auto">
        <AnimateIn>
          <div className="font-mono text-sm text-accent mb-4">
            $ cat references.md
          </div>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-12 heading-underline">
            References
          </h2>
        </AnimateIn>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {references.map((ref, i) => (
            <AnimateIn key={i} delay={0.1 + i * 0.1}>
              <div className="glass-card p-6 h-full flex flex-col">
                <p className="text-sm text-text-tertiary leading-relaxed italic flex-1 mb-4">
                  &ldquo;{ref.quote}&rdquo;
                </p>
                <div>
                  <p className="text-text-primary font-medium text-sm">{ref.name}</p>
                  <p className="text-xs text-accent/70 font-mono">
                    {ref.title}
                  </p>
                  <p className="text-xs text-text-muted mt-1">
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
