import { siteConfig } from "@/config/site";

export interface CommandResult {
  output: string[];
  type?: "normal" | "error" | "success" | "matrix";
}

export interface CommandContext {
  history?: string[];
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
  "  history         command history",
  "  help            show this message",
  "",
  "Pipe support: cmd | grep <pattern>, cmd | head -n <N>, cmd | wc -l",
  "",
  "Try: cat about.md, cat blog.md, cat projects.md, neofetch | grep GPU",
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
    "1. Evaluation Framework for AI Creativity: A Case Study Based on Story Generation",
    "   NLP2026 (NLP Society of Japan) · Pharath Sathya, Yin Jou Huang, Fei Cheng",
    "   arXiv:2601.03698 — 4-dimensional creativity evaluation framework",
    "",
    "2. Creativity Is Not Enjoyment: Rethinking Human Evaluation of AI Story Generation",
    "   ANLP (Advanced NLP) · Pharath Sathya, Yin Jou Huang, Fei Cheng",
    "   Creativity vs. enjoyment trade-off in AI story generation",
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
  "projects.md": [
    "# Projects",
    "",
    "## AI Creativity Evaluation Framework",
    "Human-grounded evaluation framework for AI story creativity.",
    "Tags: nlp, llm, evaluation, creativity",
    "",
    "## DSPy Prompt Automation Pipeline",
    "Production prompt optimization at Senren using DSPy.",
    "Tags: dspy, python, nlp, production, prompt-engineering",
    "",
    "## RMSearch: Reward Model Training & LLM Benchmarking",
    "RL pipeline for reward models + BigCodeBench evaluation suite.",
    "Tags: reinforcement-learning, reward-modeling, python, benchmarking",
  ],
  "blog.md": [
    "# Blog",
    "",
    "## Rethinking How We Evaluate AI Creativity",
    "2026-01-15 · Tags: llm, creativity, evaluation, research",
    "Why novelty alone doesn't make a good AI-generated story.",
  ],
};

const LS_OUTPUT = [
  "about.md    blog.md    contact.md    projects.md    research.md    README.md",
];

function pipeTo(lines: string[], pipeCmd: string): CommandResult {
  const trimmed = pipeCmd.trim();
  const [cmd, ...args] = trimmed.split(/\s+/);

  switch (cmd) {
    case "grep": {
      const pattern = args.join(" ");
      if (!pattern) return { output: ["grep: missing pattern"], type: "error" };
      const filtered = lines.filter((l) =>
        l.toLowerCase().includes(pattern.toLowerCase())
      );
      return { output: filtered.length ? filtered : ["(no matches)"] };
    }
    case "head": {
      const nFlag = args.indexOf("-n");
      const n = nFlag !== -1 ? parseInt(args[nFlag + 1], 10) : 10;
      return { output: lines.slice(0, isNaN(n) ? 10 : n) };
    }
    case "wc":
      if (args[0] === "-l") {
        return { output: [`${lines.length}`] };
      }
      return { output: [`${lines.length} lines`] };
    default:
      return { output: [`pipe: unknown command: ${cmd}`], type: "error" };
  }
}

export function processCommand(
  input: string,
  context?: CommandContext
): CommandResult {
  const trimmed = input.trim();

  // Handle pipes
  if (trimmed.includes("|")) {
    const [left, ...rest] = trimmed.split("|");
    const leftResult = processCommand(left.trim(), context);
    if (leftResult.type === "error") return leftResult;
    let lines = leftResult.output;
    for (const segment of rest) {
      const result = pipeTo(lines, segment);
      if (result.type === "error") return result;
      lines = result.output;
    }
    return { output: lines };
  }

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
          "total 6",
          ...LS_OUTPUT,
          "",
          "blog/    learn-log/    llm-reviews/    papers/    projects/",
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

    case "history": {
      const h = context?.history ?? [];
      if (h.length === 0) return { output: ["(no history)"] };
      return {
        output: h.map((cmd, i) => `  ${String(i + 1).padStart(4)}  ${cmd}`),
      };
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
