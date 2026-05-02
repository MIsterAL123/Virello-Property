import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export default function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-primary/10 bg-white/90 px-3 py-1 text-sm font-semibold text-navy shadow-sm backdrop-blur ${className}`}
    >
      {children}
    </span>
  );
}
