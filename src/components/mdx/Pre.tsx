"use client";

import { useRef } from "react";
import { CopyButton } from "./CopyButton";

export function Pre({ children, ...props }: React.ComponentProps<"pre">) {
  const ref = useRef<HTMLPreElement>(null);

  return (
    <div className="relative group">
      <pre ref={ref} {...props}>
        {children}
      </pre>
      <CopyButton text={ref.current?.textContent ?? ""} />
    </div>
  );
}
