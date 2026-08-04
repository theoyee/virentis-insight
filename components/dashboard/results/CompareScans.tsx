'use client';

import React from 'react';
import { Card } from '@/components/common/Card';
import { 
  X, 
  ArrowLeftRight, 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  CheckCircle2, 
  AlertTriangle,
  Info
} from 'lucide-react';
import { SeverityLevel } from '@/types/prediction';

interface ScanData {
  id: number;
  diseaseName: string;
  scientificName: string;
  cropType: string;
  severity: string;
  confidence: number;
  description: string;
  symptoms: string[];
  recommendations: {
    chemical: string[];
    organic: string[];
    monitoring: string[];
  };
  stats: {
    predictionId: string;
    timestamp: string;
    inferenceTimeMs: number;
    modelVersion: string;
    resolution: string;
  };
  createdAt: string;
}

interface CompareScansProps {
  scanA: ScanData;
  scanB: ScanData;
  onClose: () => void;
}

export function CompareScans({ scanA, scanB, onClose }: CompareScansProps) {
  // Helper to color-code severity level
  const getSeverityColor = (severity: string) => {
    const level = severity.toLowerCase();
    if (level.includes('healthy') || level.includes('low')) {
      return 'bg-emerald-950/80 border-emerald-800 text-emerald-400';
    }
    if (level.includes('medium')) {
      return 'bg-amber-950/80 border-amber-800 text-amber-400';
    }
    return 'bg-rose-950/80 border-rose-800 text-rose-400';
  };

  // Date difference calc
  const dateA = new Date(scanA.createdAt);
  const dateB = new Date(scanB.createdAt);
  const diffTime = Math.abs(dateB.getTime() - dateA.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  // Confidence margin calc
  const confDiff = scanA.confidence - scanB.confidence;

  return (
    <div className="space-y-6 animate-fade-in" id="comparison-view">
      {/* Top Banner Control bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-neutral-900 border border-neutral-800 rounded-xl">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <ArrowLeftRight className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-200">
              Diagnostic Pathology Comparison
            </h2>
            <p className="text-xs text-neutral-400">
              Side-by-side analysis of historical crop anomalies
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="px-3.5 py-1.5 bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-300 font-semibold rounded-lg text-xs flex items-center gap-1.5 transition-all cursor-pointer self-start sm:self-auto"
        >
          <X className="w-3.5 h-3.5" />
          <span>Close Comparison</span>
        </button>
      </div>

      {/* Analytical Insights Highlight Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Insight Card 1: Chronological Gap */}
        <Card className="p-4 bg-neutral-900 border border-neutral-800/60 flex items-center gap-3.5">
          <div className="p-2.5 bg-neutral-950 text-neutral-400 border border-neutral-800/80 rounded-lg">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold tracking-wider text-neutral-500 font-mono">Chronological Gap</div>
            <div className="text-sm font-bold text-neutral-200 mt-0.5">
              {diffDays === 0 ? 'Scans on same day' : `${diffDays} Day${diffDays > 1 ? 's' : ''} Interval`}
            </div>
          </div>
        </Card>

        {/* Insight Card 2: Confidence Margin Delta */}
        <Card className="p-4 bg-neutral-900 border border-neutral-800/60 flex items-center gap-3.5">
          <div className={`p-2.5 rounded-lg border ${
            confDiff === 0 
              ? 'bg-neutral-950 text-neutral-400 border-neutral-800/80' 
              : confDiff > 0 
                ? 'bg-emerald-950/30 text-emerald-400 border-emerald-900/30' 
                : 'bg-rose-950/30 text-rose-400 border-rose-900/30'
          }`}>
            {confDiff >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold tracking-wider text-neutral-500 font-mono">Classifier Margin Delta</div>
            <div className="text-sm font-bold text-neutral-200 mt-0.5">
              {confDiff === 0 
                ? 'Identical confidence' 
                : `${Math.abs(confDiff).toFixed(1)}% ${confDiff > 0 ? 'Shift towards Scan A' : 'Shift towards Scan B'}`}
            </div>
          </div>
        </Card>

        {/* Insight Card 3: Severity Path Profile */}
        <Card className="p-4 bg-neutral-900 border border-neutral-800/60 flex items-center gap-3.5">
          <div className="p-2.5 bg-neutral-950 text-neutral-400 border border-neutral-800/80 rounded-lg">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold tracking-wider text-neutral-500 font-mono">Severity Profiles</div>
            <div className="text-sm font-bold text-neutral-200 mt-0.5">
              {scanA.severity === scanB.severity 
                ? `Both classified as ${scanA.severity}` 
                : `Varied (${scanA.severity} vs ${scanB.severity})`}
            </div>
          </div>
        </Card>
      </div>

      {/* Side-by-Side Comparison Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Column A: Scan A */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800/80 rounded-lg text-xs font-bold text-neutral-400 w-fit">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            <span>Scan Specimen A</span>
          </div>

          <Card className="p-5 bg-neutral-900 border border-neutral-800 space-y-5">
            {/* Core diagnostic classification */}
            <div className="space-y-2">
              <span className={`px-2 py-0.5 text-[9px] font-extrabold font-mono tracking-widest uppercase border rounded ${getSeverityColor(scanA.severity)}`}>
                Severity: {scanA.severity}
              </span>
              <h3 className="text-xl font-black text-neutral-100">{scanA.diseaseName}</h3>
              <p className="text-xs text-neutral-400 italic font-mono">{scanA.scientificName}</p>
            </div>

            {/* Diagnostic stats */}
            <div className="grid grid-cols-3 gap-2 py-3 border-y border-neutral-800/60 text-center">
              <div className="space-y-0.5">
                <div className="text-[9px] text-neutral-500 font-mono uppercase font-bold">Crop Type</div>
                <div className="text-xs font-bold text-neutral-300">{scanA.cropType}</div>
              </div>
              <div className="space-y-0.5">
                <div className="text-[9px] text-neutral-500 font-mono uppercase font-bold">Confidence</div>
                <div className="text-xs font-bold text-emerald-400">{scanA.confidence.toFixed(1)}%</div>
              </div>
              <div className="space-y-0.5">
                <div className="text-[9px] text-neutral-500 font-mono uppercase font-bold">Inference</div>
                <div className="text-xs font-bold text-neutral-300">{scanA.stats?.inferenceTimeMs || 0}ms</div>
              </div>
            </div>

            {/* Pathology description */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono">Clinical Profile</h4>
              <p className="text-xs text-neutral-300 leading-relaxed bg-neutral-950 p-3 rounded-lg border border-neutral-800/50">
                {scanA.description}
              </p>
            </div>

            {/* Symptoms list */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono">Anatomical Symptoms</h4>
              <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-800/50 space-y-1.5">
                {scanA.symptoms && scanA.symptoms.length > 0 ? (
                  scanA.symptoms.map((symptom, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-neutral-300">
                      <span className="text-emerald-500 mt-0.5">•</span>
                      <span>{symptom}</span>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-neutral-500">No observed symptoms recorded.</div>
                )}
              </div>
            </div>

            {/* Recommendations block */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono">Action Prescriptions</h4>
              
              {/* Organic */}
              {scanA.recommendations?.organic && scanA.recommendations.organic.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-emerald-500 font-mono">Organic Protocol:</div>
                  <ul className="list-disc pl-4 text-xs text-neutral-400 space-y-0.5">
                    {scanA.recommendations.organic.slice(0, 2).map((rec, idx) => (
                      <li key={idx}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Chemical */}
              {scanA.recommendations?.chemical && scanA.recommendations.chemical.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-amber-500 font-mono">Chemical Protocol:</div>
                  <ul className="list-disc pl-4 text-xs text-neutral-400 space-y-0.5">
                    {scanA.recommendations.chemical.slice(0, 2).map((rec, idx) => (
                      <li key={idx}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Column B: Scan B */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800/80 rounded-lg text-xs font-bold text-neutral-400 w-fit">
            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
            <span>Scan Specimen B</span>
          </div>

          <Card className="p-5 bg-neutral-900 border border-neutral-800 space-y-5">
            {/* Core diagnostic classification */}
            <div className="space-y-2">
              <span className={`px-2 py-0.5 text-[9px] font-extrabold font-mono tracking-widest uppercase border rounded ${getSeverityColor(scanB.severity)}`}>
                Severity: {scanB.severity}
              </span>
              <h3 className="text-xl font-black text-neutral-100">{scanB.diseaseName}</h3>
              <p className="text-xs text-neutral-400 italic font-mono">{scanB.scientificName}</p>
            </div>

            {/* Diagnostic stats */}
            <div className="grid grid-cols-3 gap-2 py-3 border-y border-neutral-800/60 text-center">
              <div className="space-y-0.5">
                <div className="text-[9px] text-neutral-500 font-mono uppercase font-bold">Crop Type</div>
                <div className="text-xs font-bold text-neutral-300">{scanB.cropType}</div>
              </div>
              <div className="space-y-0.5">
                <div className="text-[9px] text-neutral-500 font-mono uppercase font-bold">Confidence</div>
                <div className="text-xs font-bold text-emerald-400">{scanB.confidence.toFixed(1)}%</div>
              </div>
              <div className="space-y-0.5">
                <div className="text-[9px] text-neutral-500 font-mono uppercase font-bold">Inference</div>
                <div className="text-xs font-bold text-neutral-300">{scanB.stats?.inferenceTimeMs || 0}ms</div>
              </div>
            </div>

            {/* Pathology description */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono">Clinical Profile</h4>
              <p className="text-xs text-neutral-300 leading-relaxed bg-neutral-950 p-3 rounded-lg border border-neutral-800/50">
                {scanB.description}
              </p>
            </div>

            {/* Symptoms list */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono">Anatomical Symptoms</h4>
              <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-800/50 space-y-1.5">
                {scanB.symptoms && scanB.symptoms.length > 0 ? (
                  scanB.symptoms.map((symptom, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-neutral-300">
                      <span className="text-emerald-500 mt-0.5">•</span>
                      <span>{symptom}</span>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-neutral-500">No observed symptoms recorded.</div>
                )}
              </div>
            </div>

            {/* Recommendations block */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono">Action Prescriptions</h4>
              
              {/* Organic */}
              {scanB.recommendations?.organic && scanB.recommendations.organic.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-emerald-500 font-mono">Organic Protocol:</div>
                  <ul className="list-disc pl-4 text-xs text-neutral-400 space-y-0.5">
                    {scanB.recommendations.organic.slice(0, 2).map((rec, idx) => (
                      <li key={idx}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Chemical */}
              {scanB.recommendations?.chemical && scanB.recommendations.chemical.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-amber-500 font-mono">Chemical Protocol:</div>
                  <ul className="list-disc pl-4 text-xs text-neutral-400 space-y-0.5">
                    {scanB.recommendations.chemical.slice(0, 2).map((rec, idx) => (
                      <li key={idx}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
