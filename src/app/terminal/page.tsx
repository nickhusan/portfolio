import { Terminal } from "@/components/terminal/Terminal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terminal",
  description: "Interactive terminal — explore the site like a dev.",
};

export default function TerminalPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 pt-32 pb-16">
      <div className="font-mono text-sm text-blue-500 mb-4">$ ./terminal</div>
      <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-3">Terminal</h1>
      <p className="text-text-tertiary mb-10">
        Explore the site like a dev. Try{" "}
        <code className="font-mono text-text-secondary">ls</code>,{" "}
        <code className="font-mono text-text-secondary">cat about.md</code>,{" "}
        <code className="font-mono text-text-secondary">nvidia-smi</code>.
      </p>

      <Terminal />
    </div>
  );
}
