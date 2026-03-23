interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-xs rounded font-mono border border-card-border bg-card-bg text-text-tertiary ${className}`}
    >
      {children}
    </span>
  );
}
