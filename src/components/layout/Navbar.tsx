"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-card-border backdrop-blur-xl backdrop-saturate-150 bg-background/80"
    >
      <Link
        href="/"
        className="font-mono text-sm text-text-secondary hover:text-text-primary transition-colors"
      >
        {siteConfig.handle}
      </Link>

      <nav className="flex items-center gap-6" aria-label="Main navigation">
        {siteConfig.nav.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`relative text-sm transition-colors ${
                active
                  ? "text-text-primary"
                  : "text-text-muted hover:text-text-secondary"
              }`}
            >
              {item.label}
              {active && (
                <motion.span
                  layoutId="nav-dot"
                  className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
        <button
          onClick={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true }))}
          className="text-[11px] font-mono text-text-muted border border-card-border rounded px-1.5 py-0.5 hover:text-text-secondary hover:border-border transition-colors hidden sm:block"
        >
          ⌘K
        </button>
        <ThemeToggle />
      </nav>
    </motion.header>
  );
}
