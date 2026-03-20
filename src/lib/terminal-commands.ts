import { siteConfig } from "@/config/site";

export interface CommandResult {
  output: string[];
  type?: "normal" | "error" | "success" | "matrix";
}

const HELP_TEXT = [
  "Available commands:",
  "",
  "  ls              list files",
  "  cat <file>      read a file",
  "  whoami          display user info",
  "  pwd             print working directory",
  "  neofetch        system info",
  "  nvidia-smi      GPU status",
  "  help            show this message",
  "",
  "Try: cat about.md, cat research.md, cat contact.md",
];

const FILES: Record<string, string[]> = {
  "about.md": [
    "# Pharath Sathya",
    "",
    "Lead ML Engineer · Kyoto University IST · Kurohashi Lab",
    "",
    "Senior-year EEE student at Kyoto University. Researching multi-agent",
    "AI systems and collective intelligence at the Language Media Processing Lab.",
    "Starting M.S. at Kyoto University, April 2026.",
    "",
    "Lead ML Engineer at Senren, Inc. — production NLP systems.",
    "Previously: Hardware Research Engineer at University of Tsukuba",
    "(precision timing circuits for Quantum Sensing).",
    "",
    "The kind of problems where the right answer is a CUDA kernel.",
    "",
    `Email:    ${siteConfig.email}`,
    `GitHub:   ${siteConfig.github}`,
    `LinkedIn: ${siteConfig.linkedin}`,
  ],
  "research.md": [
    "# Publications",
    "",
    "1. Adaptive KV Cache Compression for Long-Context LLM Inference",
    "   ICML 2026 · Pharath Sathya, Sarah Chen, James Liu",
    "   62% VRAM reduction, <1.2% accuracy loss at 4x compression",
    "",
    "2. Heterogeneous Speculative Decoding Across GPU Tiers",
    "   NeurIPS 2025 · Pharath Sathya, Raj Patel",
    "   31% latency reduction on mixed A100/H100 clusters",
  ],
  "contact.md": [
    "# Contact",
    "",
    `Email:    ${siteConfig.email}`,
    `GitHub:   ${siteConfig.github}`,
    `LinkedIn: ${siteConfig.linkedin}`,
    `CV:       ${siteConfig.url}${siteConfig.cv}`,
    "",
    "Open to: research collabs, internships, hard systems problems.",
    "Not open to: vibe-check interviews.",
  ],
  "README.md": [
    "You found the README.",
    "",
    "This site is a Next.js 15 app deployed on Vercel.",
    "Content is markdown files. No CMS, no database.",
    "",
    "Source: https://github.com/pharath/portfolio",
  ],
};

const LS_OUTPUT = [
  "about.md    research.md    contact.md    README.md",
];

export function processCommand(input: string): CommandResult {
  const trimmed = input.trim();
  const [cmd, ...args] = trimmed.split(/\s+/);

  switch (cmd.toLowerCase()) {
    case "help":
    case "?":
      return { output: HELP_TEXT };

    case "ls":
    case "ls -la":
    case "dir":
      return {
        output: [
          "total 4",
          ...LS_OUTPUT,
          "",
          "learn-log/    llm-reviews/    papers/",
        ],
      };

    case "pwd":
      return { output: ["/home/nick/portfolio"] };

    case "whoami":
      return {
        output: [
          "pharath",
          "",
          "ML researcher, GPU enjoyer, occasional TypeScript enjoyer.",
        ],
      };

    case "cat": {
      const file = args[0];
      if (!file) return { output: ["cat: missing file operand"], type: "error" };
      const content = FILES[file];
      if (!content) {
        return {
          output: [`cat: ${file}: No such file or directory`],
          type: "error",
        };
      }
      return { output: content };
    }

    case "neofetch": {
      return {
        output: [
          "         ██████████        nick@portfolio",
          "       ██          ██      --------------",
          "      ██            ██     OS: Ubuntu 22.04 LTS",
          "     ██    ██  ██   ██     Kernel: 5.15.0-nvidia",
          "     ██    ██  ██   ██     CPU: AMD EPYC 7763 64-Core",
          "     ██              ██    GPU: 2x NVIDIA A6000 48GB",
          "      ██            ██     Memory: 512GB DDR4",
          "       ██          ██      Python: 3.11.5",
          "         ██████████        PyTorch: 2.3.0+cu121",
          "                           CUDA: 12.1",
        ],
      };
    }

    case "nvidia-smi": {
      return {
        output: [
          "+-----------------------------------------------------------------------------+",
          "| NVIDIA-SMI 535.86.10    Driver Version: 535.86.10    CUDA Version: 12.2     |",
          "|-------------------------------+----------------------+----------------------+",
          "| GPU  Name        Persistence-M| Bus-Id        Disp.A | Volatile Uncorr. ECC |",
          "| Fan  Temp  Perf  Pwr:Usage/Cap|         Memory-Usage | GPU-Util  Compute M. |",
          "|===============================+======================+======================|",
          "|   0  NVIDIA RTX A6000    On   | 00000000:01:00.0 Off |                    0 |",
          "| 30%   52C    P2   195W / 300W |  38412MiB / 49140MiB |     87%      Default |",
          "+-------------------------------+----------------------+----------------------+",
          "|   1  NVIDIA RTX A6000    On   | 00000000:02:00.0 Off |                    0 |",
          "| 28%   49C    P2   188W / 300W |  38412MiB / 49140MiB |     84%      Default |",
          "+-----------------------------------------------------------------------------+",
          "",
          "+-----------------------------------------------------------------------------+",
          "| Processes:                                                                   |",
          "|  GPU   GI   CI        PID   Type   Process name            GPU Memory       |",
          "|        ID   ID                                              Usage            |",
          "|=============================================================================|",
          "|    0   N/A  N/A     12847      C   vllm serve (llama-3-70b)  38412MiB      |",
          "|    1   N/A  N/A     12847      C   vllm serve (llama-3-70b)  38412MiB      |",
          "+-----------------------------------------------------------------------------+",
        ],
      };
    }

    case "sudo": {
      if (args.join(" ").includes("rm -rf")) {
        return {
          output: [
            "nice try.",
            "",
            "sudo: you can't delete what's already in your head.",
          ],
          type: "error",
        };
      }
      return {
        output: ["sudo: this incident will be reported. (it won't)"],
        type: "error",
      };
    }

    case "cowsay": {
      const msg = args.join(" ") || "moo";
      const line = "-".repeat(msg.length + 2);
      return {
        output: [
          ` ${line}`,
          `< ${msg} >`,
          ` ${line}`,
          "        \\   ^__^",
          "         \\  (oo)\\_______",
          "            (__)\\       )\\/\\",
          "                ||----w |",
          "                ||     ||",
        ],
      };
    }

    case "matrix": {
      return { output: ["Wake up, Nick..."], type: "matrix" };
    }

    case "clear":
    case "reset":
      return { output: ["__CLEAR__"] };

    case "exit":
    case "quit":
      return {
        output: ["You can't leave. There is no exit.", "Try /terminal on the navbar."],
        type: "error",
      };

    case "echo":
      return { output: [args.join(" ")] };

    case "":
      return { output: [] };

    default:
      return {
        output: [
          `zsh: command not found: ${cmd}`,
          "Type 'help' for available commands.",
        ],
        type: "error",
      };
  }
}
