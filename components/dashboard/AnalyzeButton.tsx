'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Microscope, Loader2 } from 'lucide-react';

interface AnalyzeButtonProps {
  onAnalyze: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  hasFile?: boolean;
}

export function AnalyzeButton({
  onAnalyze,
  disabled = false,
  isLoading = false,
  hasFile = false,
}: AnalyzeButtonProps) {
  return (
    <div className="w-full">
      <motion.button
        type="button"
        onClick={onAnalyze}
        disabled={disabled || isLoading || !hasFile}
        whileTap={!disabled && !isLoading && hasFile ? { scale: 0.98 } : {}}
        className={`relative w-full py-3.5 px-6 rounded-xl font-bold text-sm tracking-wider uppercase select-none transition-all cursor-pointer flex items-center justify-center gap-2 overflow-hidden shadow-lg border border-emerald-500/30 ${
          disabled || isLoading || !hasFile
            ? 'bg-neutral-800 text-neutral-500 border-neutral-800 cursor-not-allowed'
            : 'bg-emerald-500 hover:bg-emerald-400 text-neutral-950 hover:shadow-emerald-500/10'
        }`}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-neutral-950" />
            <span>Analyzing Leaf Characteristics...</span>
          </>
        ) : (
          <>
            <Microscope className="w-4 h-4" />
            <span>Initiate Visual Diagnostics</span>
            <Sparkles className="w-3.5 h-3.5 absolute top-1 right-2 text-white/40 animate-pulse" />
          </>
        )}
      </motion.button>
    </div>
  );
}
