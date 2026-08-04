'use client';

import React, { useState } from 'react';
import { Card } from '@/components/common/Card';
import { SectionTitle } from '@/components/common/SectionTitle';
import { AlertCircle, ShieldCheck, Leaf, Eye, ClipboardList } from 'lucide-react';
import { RecommendationSet } from '@/types/prediction';

interface RecommendationCardProps {
  recommendations: RecommendationSet;
}

type TabType = 'chemical' | 'organic' | 'monitoring';

export function RecommendationCard({ recommendations }: RecommendationCardProps) {
  const [activeTab, setActiveTab] = useState<TabType>('organic');

  const tabItems: { id: TabType; label: string; icon: any; color: string; bg: string }[] = [
    {
      id: 'organic',
      label: 'Organic & Cultural',
      icon: Leaf,
      color: 'text-emerald-400',
      bg: 'bg-emerald-950/20 border-emerald-900/50',
    },
    {
      id: 'chemical',
      label: 'Chemical Controls',
      icon: ShieldCheck,
      color: 'text-blue-400',
      bg: 'bg-blue-950/20 border-blue-900/50',
    },
    {
      id: 'monitoring',
      label: 'Field Monitoring',
      icon: Eye,
      color: 'text-amber-400',
      bg: 'bg-amber-950/20 border-amber-900/50',
    },
  ];

  const activeRecList = recommendations?.[activeTab] || [];

  return (
    <Card className="p-6 bg-neutral-900 border border-neutral-800 space-y-5 shadow-lg h-full">
      <SectionTitle
        title="Diagnostic Action Plan"
        subtitle="Botanical advice and target pathogen mitigation steps"
        icon={<ClipboardList className="w-4 h-4" />}
      />

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1.5 p-1 bg-neutral-950 rounded-xl border border-neutral-800/80 text-xs font-semibold">
        {tabItems.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 rounded-lg text-[10px] sm:text-xs flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer ${
                isActive
                  ? 'bg-neutral-900 border border-neutral-800 text-neutral-200 shadow'
                  : 'text-neutral-500 hover:text-neutral-300'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? tab.color : ''}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Recommendations Content */}
      <div className="space-y-4">
        {activeRecList.length === 0 ? (
          <div className="text-center py-8 text-xs text-neutral-500">
            No active recommendations compiled for this category.
          </div>
        ) : (
          <div className="space-y-3">
            {activeRecList.map((rec, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3 bg-neutral-950 border border-neutral-800/60 rounded-xl"
              >
                <div className="mt-1 flex-shrink-0">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                </div>
                <p className="text-xs sm:text-sm text-neutral-300 leading-normal font-normal">
                  {rec}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Warning Callout for Chemical Tab */}
        {activeTab === 'chemical' && activeRecList.length > 0 && (
          <div className="p-3 bg-blue-950/20 border border-blue-900/40 rounded-xl flex items-start gap-2.5 text-blue-300 text-[11px] leading-normal">
            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-blue-400" />
            <span>
              <strong>Note:</strong> Apply systemic chemicals strictly according to spatial dosage specifications and regional environmental guidelines.
            </span>
          </div>
        )}
      </div>
    </Card>
  );
}
