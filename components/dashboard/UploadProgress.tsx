'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ProgressBar } from '@/components/common/ProgressBar';
import { Card } from '@/components/common/Card';
import { CloudLightning } from 'lucide-react';

interface UploadProgressProps {
  progress: number;
  status?: string;
}

export function UploadProgress({
  progress,
  status = 'Synchronizing leaf imagery with analytics servers...',
}: UploadProgressProps) {
  return (
    <Card className="p-4 bg-neutral-900 border border-neutral-800">
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-emerald-950/80 border border-emerald-900/40 rounded-lg text-emerald-400">
          <CloudLightning className="w-4 h-4 animate-bounce" />
        </div>
        <div className="space-y-0.5">
          <h4 className="text-xs font-bold text-neutral-300">File Uplink Active</h4>
          <p className="text-[10px] text-neutral-500 font-medium">Bypassing intermediate proxies</p>
        </div>
      </div>
      <ProgressBar value={progress} statusText={status} color="emerald" />
    </Card>
  );
}
