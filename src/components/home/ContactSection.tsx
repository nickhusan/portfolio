import { AnimateIn } from "@/components/ui/AnimateIn";
import { siteConfig } from "@/config/site";

export function ContactSection() {
  return (
    <section className="py-32 px-6" id="contact">
      <div className="max-w-4xl mx-auto">
        <AnimateIn>
          <div className="font-mono text-sm text-accent mb-4">
            $ curl -X GET /contact
          </div>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4 heading-underline">
            Get in touch
          </h2>
        </AnimateIn>

        <AnimateIn delay={0.15}>
          <p className="text-text-tertiary mb-12 max-w-lg leading-relaxed mt-4">
            Open to research collaborations, full-time roles, and anything at
            the edge of what current AI can actually do. Starting M.S. at
            Kyoto University in April 2026.
          </p>
        </AnimateIn>

        <AnimateIn delay={0.2}>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Email", href: `mailto:${siteConfig.email}`, value: siteConfig.email },
              { label: "GitHub", href: siteConfig.github, value: "nickhusan" },
              { label: "LinkedIn", href: siteConfig.linkedin, value: "sathya-pharath" },
              { label: "CV", href: siteConfig.cv, value: "Download PDF" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") || link.href.startsWith("/") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group glass-card p-4"
              >
                <p className="text-xs text-text-muted font-mono mb-1">{link.label}</p>
                <p className="text-sm text-text-secondary group-hover:text-text-primary transition-colors truncate">
                  {link.value}
                </p>
              </a>
            ))}
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
