'use client';

import React from 'react';
import { Card } from '@/components/common/Card';
import { SectionTitle } from '@/components/common/SectionTitle';
import { BookOpen, Tag, Settings2, Info } from 'lucide-react';

interface DiseaseInfoCardProps {
  scientificName: string;
  description: string;
  cropType: string;
  severity: string;
}

export function DiseaseInfoCard({
  scientificName,
  description,
  cropType,
  severity,
}: DiseaseInfoCardProps) {
  return (
    <Card className="p-6 bg-neutral-900 border border-neutral-800 space-y-5 shadow-lg h-full">
      <SectionTitle
        title="Pathology Summary"
        subtitle="Botanical taxonomy and background description"
        icon={<BookOpen className="w-4 h-4" />}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-neutral-800/60 text-xs">
        <div className="space-y-1 p-3 bg-neutral-950 border border-neutral-800/60 rounded-xl">
          <div className="flex items-center gap-1.5 text-neutral-500 font-bold uppercase tracking-wider">
            <Tag className="w-3.5 h-3.5" />
            <span>Scientific Taxonomy</span>
          </div>
          <p className="text-sm font-semibold text-neutral-200 italic font-serif">
            {scientificName || 'Incipient status'}
          </p>
        </div>

        <div className="space-y-1 p-3 bg-neutral-950 border border-neutral-800/60 rounded-xl">
          <div className="flex items-center gap-1.5 text-neutral-500 font-bold uppercase tracking-wider">
            <Settings2 className="w-3.5 h-3.5" />
            <span>Target Host Crop</span>
          </div>
          <p className="text-sm font-semibold text-neutral-200">
            {cropType || 'Solanum lycopersicum'}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-1 text-xs text-neutral-400 font-semibold">
          <Info className="w-3.5 h-3.5 text-emerald-400" />
          <span>Clinical Overview</span>
        </div>
        <p className="text-sm text-neutral-400 leading-relaxed font-normal">
          {description}
        </p>
      </div>
    </Card>
  );
}
