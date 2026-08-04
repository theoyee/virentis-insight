import React from 'react';
import { motion } from 'motion/react';

interface ProgressBarProps {
  value: number; // 0 to 100
  statusText?: string;
  className?: string;
  color?: 'emerald' | 'amber' | 'rose' | 'blue' | 'primary';
}

export function ProgressBar({
  value,
  statusText,
  className = '',
  color = 'primary',
}: ProgressBarProps) {
  const roundedValue = Math.min(100, Math.max(0, value));

  const colors = {
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    rose: 'bg-rose-500',
    blue: 'bg-blue-500',
    primary: 'bg-emerald-400',
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {statusText && (
        <div className="flex justify-between items-center text-xs text-neutral-400">
          <span className="font-medium">{statusText}</span>
          <span className="font-bold tabular-nums text-neutral-200">{Math.round(roundedValue)}%</span>
        </div>
      )}
      <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${colors[color]}`}
          initial={{ width: 0 }}
          animate={{ width: `${roundedValue}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
