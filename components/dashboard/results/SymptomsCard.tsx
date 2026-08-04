'use client';

import React, { useState } from 'react';
import { Card } from '@/components/common/Card';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ClipboardCheck, CheckSquare, Square, Eye } from 'lucide-react';

interface SymptomsCardProps {
  symptoms: string[];
}

export function SymptomsCard({ symptoms = [] }: SymptomsCardProps) {
  // Store checked state to make the symptom card interactive
  const [checkedSymptoms, setCheckedSymptoms] = useState<Record<number, boolean>>({});

  const toggleSymptom = (index: number) => {
    setCheckedSymptoms((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <Card className="p-6 bg-neutral-900 border border-neutral-800 space-y-5 shadow-lg h-full">
      <SectionTitle
        title="Visual Symptoms Match"
        subtitle="Symptom checkpoints verified on leaf surface structures"
        icon={<ClipboardCheck className="w-4 h-4" />}
      />

      {symptoms.length === 0 ? (
        <div className="text-center py-6 text-xs text-neutral-500">
          No distinctive symptoms compiled.
        </div>
      ) : (
        <div className="space-y-3.5">
          <p className="text-xs text-neutral-500 leading-normal font-medium">
            Examine your leaf and check off observed clinical symptoms to confirm:
          </p>
          <div className="space-y-2">
            {symptoms.map((symptom, idx) => {
              const isChecked = !!checkedSymptoms[idx];
              return (
                <button
                  type="button"
                  key={idx}
                  onClick={() => toggleSymptom(idx)}
                  className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 cursor-pointer select-none ${
                    isChecked
                      ? 'bg-emerald-950/20 border-emerald-800/60 text-neutral-200 shadow-sm'
                      : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                  }`}
                >
                  <div className="mt-0.5 flex-shrink-0">
                    {isChecked ? (
                      <CheckSquare className="w-4.5 h-4.5 text-emerald-400" />
                    ) : (
                      <Square className="w-4.5 h-4.5 text-neutral-700 group-hover:text-neutral-500" />
                    )}
                  </div>
                  <span className="text-xs sm:text-sm font-medium leading-tight">
                    {symptom}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </Card>
  );
}
