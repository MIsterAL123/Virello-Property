import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export default function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-primary/10 bg-white/95 px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-semibold text-navy shadow-md backdrop-blur-sm hover:shadow-lg hover:scale-105 hover:bg-white transition-all ${className}`}
    >
      {children}
    </span>
  );
}
