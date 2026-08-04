'use client';

import React from 'react';
import { Card } from '@/components/common/Card';
import { Badge, BadgeVariant } from '@/components/common/Badge';
import { ShieldCheck, ShieldAlert, Sparkles } from 'lucide-react';
import { SeverityLevel } from '@/types/prediction';

interface DiagnosisCardProps {
  diseaseName: string;
  confidence: number;
  severity: SeverityLevel;
  scientificName?: string;
}

export function DiagnosisCard({
  diseaseName,
  confidence,
  severity,
  scientificName,
}: DiagnosisCardProps) {
  const isHealthy = severity === 'Healthy' || diseaseName.toLowerCase().includes('healthy');

  // Map severity string to Badge component variants
  const getSeverityVariant = (sev: SeverityLevel): BadgeVariant => {
    switch (sev) {
      case 'Healthy': return 'healthy';
      case 'Low': return 'low';
      case 'Medium': return 'medium';
      case 'High': return 'high';
      default: return 'neutral';
    }
  };

  return (
    <Card className="p-6 relative overflow-hidden bg-neutral-900 border border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
      {/* Dynamic Background Light Accent */}
      <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl pointer-events-none ${isHealthy ? 'bg-emerald-500/10' : 'bg-amber-500/10'}`} />

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {isHealthy ? (
            <Badge variant="healthy">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Healthy Specimen</span>
            </Badge>
          ) : (
            <Badge variant="high">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Pathogen Identified</span>
            </Badge>
          )}
          <Badge variant={getSeverityVariant(severity)}>
            <span>Severity: {severity}</span>
          </Badge>
        </div>

        <div className="space-y-1">
          <p className="text-xs text-neutral-500 uppercase tracking-wider font-semibold font-mono">Primary Classification</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-100">
            {diseaseName}
          </h2>
          {scientificName && !isHealthy && (
            <p className="text-emerald-400/90 font-serif italic text-sm mt-1.5 underline decoration-emerald-500/20 underline-offset-4">
              {scientificName}
            </p>
          )}
        </div>
      </div>

      {/* Confidence Pill */}
      <div className="flex-shrink-0 bg-neutral-950 border border-neutral-800 p-4 rounded-xl text-center md:text-right min-w-[140px] shadow-inner">
        <div className="flex items-center justify-center md:justify-end gap-1.5 text-xs text-neutral-500 uppercase tracking-wider font-bold mb-1">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>Confidence</span>
        </div>
        <div className="text-3xl font-black text-emerald-400 tracking-tight font-mono">
          {confidence.toFixed(1)}%
        </div>
      </div>
    </Card>
  );
}
