import Link from "next/link";
import { siteConfig } from "@/config/site";

const footerLinks = [
  { label: "Blog", href: "/blog" },
  { label: "Papers", href: "/papers" },
  { label: "Resume", href: "/resume" },
  { label: "Research", href: "/research" },
  { label: "Now", href: "/now" },
  { label: "Learn Log", href: "/learn-log" },
  { label: "LLM Reviews", href: "/llm-reviews" },
  { label: "Terminal", href: "/terminal" },
];

export function Footer() {
  return (
    <footer className="border-t border-card-border py-8 px-6 mt-24">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6 text-sm">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-text-muted hover:text-text-secondary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center justify-between text-sm text-text-muted">
          <span className="font-mono">{siteConfig.handle}</span>
          <div className="flex gap-4">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text-secondary transition-colors"
            >
              GitHub
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text-secondary transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="hover:text-text-secondary transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
