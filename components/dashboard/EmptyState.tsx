'use client';

import React from 'react';
import { Leaf, Sparkles, Brain, Plus } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="text-center py-16 px-4 rounded-xl border border-neutral-800 bg-neutral-900/10 max-w-lg mx-auto space-y-6">
      {/* Decorative Floating Icons */}
      <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
        {/* Background ambient glow */}
        <div className="absolute inset-0 bg-emerald-500/5 rounded-full blur-xl animate-pulse" />
        
        {/* Border shell */}
        <div className="absolute inset-0 border border-neutral-800 rounded-full" />
        <div className="absolute inset-3 border border-dashed border-neutral-800/80 rounded-full" />

        <div className="relative p-4 bg-neutral-900 border border-neutral-800 rounded-2xl text-emerald-400/80 shadow-md">
          <Leaf className="w-8 h-8" />
        </div>

        {/* Small floating chips */}
        <div className="absolute -top-1 -right-1 p-1 bg-neutral-900 border border-neutral-800 rounded-lg text-emerald-400">
          <Sparkles className="w-3.5 h-3.5" />
        </div>
        <div className="absolute -bottom-1 -left-1 p-1 bg-neutral-900 border border-neutral-800 rounded-lg text-neutral-500">
          <Brain className="w-3.5 h-3.5" />
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-base font-bold text-neutral-200">No Diagnosis Active</h3>
        <p className="text-sm text-neutral-500 max-w-sm mx-auto leading-relaxed">
          Staging and analyzing plant leaves prompts our Deep Learning models to execute and compile diagnoses.
        </p>
      </div>

      <div className="flex justify-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-900/60 border border-neutral-800 rounded-full text-[11px] font-mono text-neutral-400">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
          <span>System Standing By</span>
        </div>
      </div>
    </div>
  );
}
