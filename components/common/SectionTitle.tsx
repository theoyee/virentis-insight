import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  className?: string;
}

export function SectionTitle({
  title,
  subtitle,
  icon,
  className = '',
}: SectionTitleProps) {
  return (
    <div className={`space-y-1 ${className}`}>
      <div className="flex items-center gap-2">
        {icon && <div className="text-emerald-400">{icon}</div>}
        <h3 className="text-lg font-semibold tracking-tight text-neutral-100">
          {title}
        </h3>
      </div>
      {subtitle && (
        <p className="text-sm text-neutral-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
