"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [isPointerFine, setIsPointerFine] = useState(false);

  useEffect(() => {
    const match = window.matchMedia("(pointer: fine)");
    setIsPointerFine(match.matches);
    if (!match.matches) return;

    function onMove(e: MouseEvent) {
      setPosition({ x: e.clientX, y: e.clientY });
      setVisible(true);
    }

    function onLeave() {
      setVisible(false);
    }

    function onOver(e: MouseEvent) {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest("a, button, input, textarea, [role='button']");
      setHovering(!!isInteractive);
    }

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseover", onOver);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseover", onOver);
    };
  }, []);

  if (!isPointerFine) return null;

  return (
    <motion.div
      animate={{
        x: position.x - (hovering ? 16 : 10),
        y: position.y - (hovering ? 16 : 10),
        width: hovering ? 32 : 20,
        height: hovering ? 32 : 20,
        opacity: visible ? 1 : 0,
      }}
      transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full border border-blue-500/30 mix-blend-difference"
      style={{ willChange: "transform" }}
    />
  );
}
