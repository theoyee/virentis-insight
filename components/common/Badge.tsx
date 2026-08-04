import React from 'react';

export type BadgeVariant = 'healthy' | 'low' | 'medium' | 'high' | 'info' | 'neutral';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: BadgeVariant;
}

export function Badge({
  children,
  className = '',
  variant = 'neutral',
  ...props
}: BadgeProps) {
  const baseStyle = "inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full uppercase tracking-wider select-none";

  const variants = {
    healthy: "bg-emerald-950/80 text-emerald-300 border border-emerald-800/60",
    low: "bg-blue-950/80 text-blue-300 border border-blue-800/60",
    medium: "bg-amber-950/80 text-amber-300 border border-amber-800/60",
    high: "bg-rose-950/80 text-rose-300 border border-rose-800/60",
    info: "bg-zinc-900/90 text-zinc-300 border border-zinc-800",
    neutral: "bg-neutral-800 text-neutral-300 border border-neutral-700",
  };

  return (
    <span
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
