import Link from "next/link";
import { AnimateIn } from "@/components/ui/AnimateIn";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <AnimateIn>
        <div className="max-w-lg w-full">
          <div className="glass-card p-8 font-mono">
            <div className="text-sm text-text-muted mb-4">
              nick@dev:~$
            </div>

            <div className="space-y-2 mb-8">
              <p className="text-sm text-accent">$ cd /unknown</p>
              <p className="text-sm text-red-400">
                zsh: no such file or directory: /unknown
              </p>
              <p className="text-sm text-text-muted">
                exit code 404
              </p>
            </div>

            <div className="text-sm text-text-muted mb-6">
              <span className="text-text-muted">$ </span>
              <span className="inline-block w-2 h-4 bg-accent/80 animate-pulse align-middle" />
            </div>

            <div className="flex gap-3">
              <Link
                href="/"
                className="text-sm px-4 py-2 bg-gradient-to-r from-accent to-cyan-400 text-white rounded-lg hover:opacity-90 transition-opacity"
              >
                cd ~
              </Link>
              <Link
                href="/terminal"
                className="text-sm px-4 py-2 border border-card-border text-text-secondary rounded-lg hover:border-border hover:text-text-primary transition-colors"
              >
                $ explore
              </Link>
            </div>
          </div>
        </div>
      </AnimateIn>
    </div>
  );
}
