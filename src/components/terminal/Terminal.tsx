"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { processCommand } from "@/lib/terminal-commands";

interface HistoryLine {
  id: number;
  type: "input" | "output" | "error" | "success";
  content: string;
}

const WELCOME = [
  "nick@portfolio ~ % — interactive terminal",
  "Type 'help' for available commands.",
  "",
];

let lineId = 0;
function mkLine(type: HistoryLine["type"], content: string): HistoryLine {
  return { id: lineId++, type, content };
}

const TAB_COMPLETIONS = [
  "help", "ls", "cat", "whoami", "pwd",
  "neofetch", "nvidia-smi", "sudo", "cowsay",
  "matrix", "clear", "echo", "history",
  "cat about.md", "cat research.md", "cat contact.md",
  "cat projects.md", "cat README.md",
];

export function Terminal() {
  const [history, setHistory] = useState<HistoryLine[]>(() =>
    WELCOME.map((l) => mkLine("output", l))
  );
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [isMatrix, setIsMatrix] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const addLines = useCallback((lines: HistoryLine[]) => {
    setHistory((h) => [...h, ...lines]);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() && input !== "") {
      setInput("");
      return;
    }

    const cmd = input;
    addLines([mkLine("input", `$ ${cmd}`)]);
    setCmdHistory((h) => [cmd, ...h]);
    setHistIdx(-1);
    setInput("");

    const result = processCommand(cmd, { history: cmdHistory });

    if (result.output.includes("__CLEAR__")) {
      setHistory([]);
      return;
    }

    if (result.type === "matrix") {
      setIsMatrix(true);
      setTimeout(() => setIsMatrix(false), 4000);
      addLines(result.output.map((l) => mkLine("output", l)));
      return;
    }

    const lineType =
      result.type === "error"
        ? "error"
        : result.type === "success"
        ? "success"
        : "output";

    addLines(result.output.map((l) => mkLine(lineType, l)));
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(histIdx + 1, cmdHistory.length - 1);
      setHistIdx(next);
      setInput(cmdHistory[next] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = histIdx - 1;
      if (next < 0) {
        setHistIdx(-1);
        setInput("");
      } else {
        setHistIdx(next);
        setInput(cmdHistory[next] ?? "");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = TAB_COMPLETIONS.find((c) =>
        c.startsWith(input) && c !== input
      );
      if (match) setInput(match);
    }
  }

  return (
    <div
      className={`relative font-mono text-sm min-h-[70vh] rounded-xl border overflow-hidden cursor-text flex flex-col ${
        isMatrix
          ? "border-green-500/30 bg-black text-green-400"
          : "border-white/10 bg-[#080808] text-white/80"
      }`}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02] shrink-0">
        <div className="w-3 h-3 rounded-full bg-red-500/70" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
        <div className="w-3 h-3 rounded-full bg-green-500/70" />
        <span className="ml-3 text-xs text-white/30">nick@portfolio ~ %</span>
      </div>

      {/* Output */}
      <div className="flex-1 overflow-y-auto p-4 space-y-0.5">
        {history.map((line) => (
          <div
            key={line.id}
            className={`leading-relaxed whitespace-pre-wrap break-all ${
              line.type === "input"
                ? "text-blue-400"
                : line.type === "error"
                ? "text-red-400/80"
                : line.type === "success"
                ? "text-green-400"
                : isMatrix
                ? "text-green-400"
                : "text-white/60"
            }`}
          >
            {line.content}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2 px-4 py-3 border-t border-white/5 shrink-0">
        <span className="text-blue-400 shrink-0">$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none text-white/90 placeholder:text-white/20 caret-blue-400"
          placeholder="type a command..."
          autoComplete="off"
          spellCheck={false}
          autoFocus
        />
      </form>
    </div>
  );
}
