import { AnimateIn } from "@/components/ui/AnimateIn";
import { siteConfig } from "@/config/site";

export function ContactSection() {
  return (
    <section className="py-32 px-6" id="contact">
      <div className="max-w-4xl mx-auto">
        <AnimateIn>
          <div className="font-mono text-sm text-blue-500 mb-4">
            $ curl -X GET /contact
          </div>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get in touch
          </h2>
        </AnimateIn>

        <AnimateIn delay={0.15}>
          <p className="text-white/40 mb-12 max-w-lg leading-relaxed">
            Open to research collaborations, internships, and interesting
            systems problems. Not looking for vibe-check interviews.
          </p>
        </AnimateIn>

        <AnimateIn delay={0.2}>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Email", href: `mailto:${siteConfig.email}`, value: siteConfig.email },
              { label: "GitHub", href: siteConfig.github, value: "pharath" },
              { label: "LinkedIn", href: siteConfig.linkedin, value: "in/pharath" },
              { label: "CV", href: siteConfig.cv, value: "Download PDF" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") || link.href.startsWith("/") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group border border-white/8 rounded-lg p-4 hover:border-white/20 hover:bg-white/[0.03] transition-all"
              >
                <p className="text-xs text-white/30 font-mono mb-1">{link.label}</p>
                <p className="text-sm text-white/70 group-hover:text-white transition-colors truncate">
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
