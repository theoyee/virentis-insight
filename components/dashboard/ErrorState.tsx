'use client';

import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Card } from '@/components/common/Card';

interface ErrorStateProps {
  scanError: string | null;
  onRetry: () => void;
}

export function ErrorState({
  scanError,
  onRetry,
}: ErrorStateProps) {
  return (
    <Card className="p-6 bg-rose-950/20 border border-rose-900/40 text-center space-y-5 max-w-lg mx-auto">
      <div className="w-12 h-12 bg-rose-950/80 border border-rose-900 text-rose-400 rounded-full flex items-center justify-center mx-auto shadow-md">
        <AlertTriangle className="w-6 h-6" />
      </div>

      <div className="space-y-2">
        <h4 className="text-sm font-bold text-rose-300 uppercase tracking-wide">
          Diagnostic System Fault
        </h4>
        <p className="text-xs text-rose-200/80 max-w-sm mx-auto leading-relaxed">
          {scanError || 'An unexpected failure interrupted deep learning model computation. Verify image quality and connection.'}
        </p>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={onRetry}
          className="px-4 py-2 bg-rose-900/60 hover:bg-rose-950 text-rose-200 border border-rose-800 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Diagnostic Pipeline</span>
        </button>
      </div>
    </Card>
  );
}
