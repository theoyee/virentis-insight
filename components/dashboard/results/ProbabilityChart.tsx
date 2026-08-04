'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Card } from '@/components/common/Card';
import { SectionTitle } from '@/components/common/SectionTitle';
import { BarChart3, Sparkles } from 'lucide-react';
import { ProbabilityItem } from '@/types/prediction';

interface ProbabilityChartProps {
  probabilities: ProbabilityItem[];
}

export function ProbabilityChart({ probabilities = [] }: ProbabilityChartProps) {
  // Sort descending
  const sortedProbabilities = [...probabilities].sort((a, b) => b.probability - a.probability);

  return (
    <Card className="p-6 bg-neutral-900 border border-neutral-800 space-y-5 shadow-lg h-full">
      <SectionTitle
        title="Probability Distribution"
        subtitle="Full deep learning classifier output node weights"
        icon={<BarChart3 className="w-4 h-4" />}
      />

      {sortedProbabilities.length === 0 ? (
        <div className="text-center py-6 text-xs text-neutral-500">
          No probability distribution maps available.
        </div>
      ) : (
        <div className="space-y-4">
          {sortedProbabilities.map((item, idx) => {
            const isTop = idx === 0;
            return (
              <div key={item.disease} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className={`font-semibold ${isTop ? 'text-emerald-400' : 'text-neutral-300'}`}>
                    {item.disease}
                  </span>
                  <span className="font-bold font-mono text-neutral-400">
                    {item.probability.toFixed(1)}%
                  </span>
                </div>

                <div className="w-full h-2.5 bg-neutral-950 border border-neutral-800/80 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${
                      isTop
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                        : 'bg-neutral-700'
                    }`}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.probability}%` }}
                    transition={{ duration: 0.8, delay: idx * 0.1, ease: 'easeOut' }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
