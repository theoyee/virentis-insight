'use client';

import React from 'react';
import { Card } from '@/components/common/Card';
import { SectionTitle } from '@/components/common/SectionTitle';
import { Activity, Cpu, Calendar, Clock, Database, FileKey } from 'lucide-react';

interface ScanSummaryProps {
  predictionId: string;
  timestamp: string;
  inferenceTimeMs: number;
  modelVersion: string;
  resolution: string;
}

export function ScanSummary({
  predictionId,
  timestamp,
  inferenceTimeMs,
  modelVersion,
  resolution,
}: ScanSummaryProps) {
  const metaItems = [
    {
      label: 'Diagnostics ID',
      value: predictionId || 'SCAN-94021',
      icon: FileKey,
    },
    {
      label: 'Model Version',
      value: modelVersion || 'Virentis CNN v3.1',
      icon: Cpu,
    },
    {
      label: 'Inference Velocity',
      value: `${inferenceTimeMs || 240} ms`,
      icon: Clock,
    },
    {
      label: 'Target Resolution',
      value: resolution || '1024 x 1024 px',
      icon: Database,
    },
    {
      label: 'Timestamp',
      value: timestamp || new Date().toLocaleString(),
      icon: Calendar,
    },
  ];

  return (
    <Card className="p-6 bg-neutral-900 border border-neutral-800 space-y-5 shadow-lg">
      <SectionTitle
        title="Diagnostic Telemetry"
        subtitle="Verification codes and deep learning execution logs"
        icon={<Activity className="w-4 h-4" />}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
        {metaItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="p-3 bg-neutral-950 border border-neutral-800/60 rounded-xl space-y-2 flex flex-col justify-between"
            >
              <div className="flex items-center gap-1 text-[10px] text-neutral-500 font-bold uppercase tracking-wider">
                <Icon className="w-3.5 h-3.5 text-neutral-600" />
                <span>{item.label}</span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-neutral-200 truncate font-mono">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
