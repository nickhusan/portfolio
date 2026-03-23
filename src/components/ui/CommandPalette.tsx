"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface SearchItem {
  title: string;
  href: string;
  category: string;
  tags?: string[];
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<SearchItem[]>([]);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Fetch search data on first open
  const fetchItems = useCallback(async () => {
    if (items.length > 0) return;
    try {
      const res = await fetch("/api/search");
      const data = await res.json();
      setItems(data);
    } catch {
      // silently fail
    }
  }, [items.length]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => {
          if (!prev) fetchItems();
          return !prev;
        });
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fetchItems]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const filtered = query
    ? items.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase()) ||
          item.tags?.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      )
    : items;

  // Group by category
  const grouped = filtered.reduce<Record<string, SearchItem[]>>((acc, item) => {
    (acc[item.category] ??= []).push(item);
    return acc;
  }, {});

  const flatFiltered = Object.values(grouped).flat();

  function navigate(item: SearchItem) {
    setOpen(false);
    router.push(item.href);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((i) => Math.min(i + 1, flatFiltered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && flatFiltered[selectedIdx]) {
      navigate(flatFiltered[selectedIdx]);
    }
  }

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-overlay-bg backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.15 }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 z-[101] w-full max-w-lg"
          >
            <div className="border border-card-border rounded-xl bg-surface shadow-2xl overflow-hidden">
              {/* Input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-card-border">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-text-muted shrink-0"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Search pages, posts, reviews..."
                  className="flex-1 bg-transparent text-sm text-text-secondary outline-none placeholder:text-text-muted"
                  autoComplete="off"
                  spellCheck={false}
                />
                <kbd className="text-[10px] font-mono text-text-muted border border-card-border rounded px-1.5 py-0.5">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div className="max-h-80 overflow-y-auto p-2">
                {flatFiltered.length === 0 ? (
                  <p className="text-sm text-text-muted text-center py-6 font-mono">
                    No results found
                  </p>
                ) : (
                  Object.entries(grouped).map(([category, categoryItems]) => (
                    <div key={category} className="mb-2">
                      <p className="text-[10px] font-mono text-text-muted uppercase tracking-wider px-2 py-1">
                        {category}
                      </p>
                      {categoryItems.map((item) => {
                        const idx = flatFiltered.indexOf(item);
                        const isSelected = idx === selectedIdx;
                        return (
                          <button
                            key={item.href}
                            onClick={() => navigate(item)}
                            onMouseEnter={() => setSelectedIdx(idx)}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                              isSelected
                                ? "bg-card-bg text-text-primary"
                                : "text-text-secondary hover:bg-card-bg"
                            }`}
                          >
                            {item.title}
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
