import Link from "next/link";
import { AnimateIn } from "@/components/ui/AnimateIn";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <AnimateIn>
        <div className="max-w-lg w-full">
          <div className="border border-white/10 rounded-xl bg-white/[0.02] p-8 font-mono">
            <div className="text-sm text-white/30 mb-4">
              nick@dev:~$
            </div>

            <div className="space-y-2 mb-8">
              <p className="text-sm text-blue-500">$ cd /unknown</p>
              <p className="text-sm text-red-400">
                zsh: no such file or directory: /unknown
              </p>
              <p className="text-sm text-white/30">
                exit code 404
              </p>
            </div>

            <div className="text-sm text-white/50 mb-6">
              <span className="text-white/30">$ </span>
              <span className="inline-block w-2 h-4 bg-blue-500/80 animate-pulse align-middle" />
            </div>

            <div className="flex gap-3">
              <Link
                href="/"
                className="text-sm px-4 py-2 bg-white text-black rounded-lg hover:bg-white/90 transition-colors"
              >
                cd ~
              </Link>
              <Link
                href="/terminal"
                className="text-sm px-4 py-2 border border-white/15 text-white/80 rounded-lg hover:border-white/30 hover:text-white transition-colors"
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
