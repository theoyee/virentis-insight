'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Card } from '@/components/common/Card';
import { Sparkles, Info } from 'lucide-react';

interface ConfidenceCardProps {
  confidence: number;
}

export function ConfidenceCard({ confidence }: ConfidenceCardProps) {
  // SVG Stroke Settings
  const radius = 60;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (confidence / 100) * circumference;

  return (
    <Card className="p-6 bg-neutral-900 border border-neutral-800 flex flex-col items-center justify-center text-center space-y-6 shadow-lg h-full">
      <div className="flex items-center gap-1.5 self-start">
        <Sparkles className="w-4 h-4 text-emerald-400" />
        <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
          Accuracy Margin
        </h4>
      </div>

      <div className="relative w-36 h-36">
        {/* Background circle */}
        <svg className="w-full h-full transform -rotate-95">
          <circle
            cx="72"
            cy="72"
            r={radius}
            className="stroke-neutral-800 fill-none"
            strokeWidth={strokeWidth}
          />
          {/* Animated SVG progress ring */}
          <motion.circle
            cx="72"
            cy="72"
            r={radius}
            className="stroke-emerald-400 fill-none"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            strokeLinecap="round"
          />
        </svg>

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-black text-neutral-100 font-mono">
            {confidence.toFixed(0)}%
          </span>
          <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">
            Accuracy
          </span>
        </div>
      </div>

      <div className="space-y-1 w-full text-center">
        <p className="text-xs text-neutral-300 font-medium">
          Model Confidence Rating
        </p>
        <p className="text-[11px] text-neutral-500 leading-normal px-2">
          Diagnostic certainty lies within a 1.2% threshold of classical ResNet evaluation paradigms.
        </p>
      </div>
    </Card>
  );
}
