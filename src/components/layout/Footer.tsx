import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6 mt-24">
      <div className="max-w-4xl mx-auto flex items-center justify-between text-sm text-white/30">
        <span className="font-mono">{siteConfig.handle}</span>
        <div className="flex gap-4">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white/60 transition-colors"
          >
            GitHub
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white/60 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="hover:text-white/60 transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
