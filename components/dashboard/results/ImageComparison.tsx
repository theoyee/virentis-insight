'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/common/Card';
import { SectionTitle } from '@/components/common/SectionTitle';
import { Image as ImageIcon, Sliders, Eye, HelpCircle } from 'lucide-react';
import { PreprocessStep } from '@/types/prediction';

interface ImageComparisonProps {
  selectedFile: File | null;
  selectedStep: PreprocessStep;
  onStepSelect: (step: PreprocessStep) => void;
}

export function ImageComparison({
  selectedFile,
  selectedStep,
  onStepSelect,
}: ImageComparisonProps) {
  const [imgUrl, setImgUrl] = useState<string>('');

  useEffect(() => {
    if (!selectedFile) return;
    const url = URL.createObjectURL(selectedFile);
    const handle = setTimeout(() => {
      setImgUrl(url);
    }, 0);
    return () => {
      clearTimeout(handle);
      URL.revokeObjectURL(url);
    };
  }, [selectedFile]);

  const steps: { id: PreprocessStep; label: string; desc: string }[] = [
    {
      id: 'original',
      label: 'Original',
      desc: 'Raw RGB input image',
    },
    {
      id: 'preprocessed',
      label: 'High-Contrast',
      desc: 'Luminance balancing & contrast stretch',
    },
    {
      id: 'segmented',
      label: 'Segmented',
      desc: 'Otsu color thresholding (ROI isolated)',
    },
    {
      id: 'heatmap',
      label: 'Activation Heatmap',
      desc: 'Grad-CAM convolutional network focus points',
    },
    {
      id: 'overlay',
      label: 'Bounding Overlay',
      desc: 'Diagnosed lesion segmentation mask',
    },
  ];

  // Dynamically select filter classes for simulation
  const getFilterClass = () => {
    switch (selectedStep) {
      case 'preprocessed':
        return 'contrast-125 brightness-105 saturate-110';
      case 'segmented':
        return 'contrast-150 saturate-150 brightness-75 grayscale sepia hue-rotate-60';
      case 'heatmap':
        return 'blur-[1px] saturate-125';
      case 'overlay':
        return 'brightness-90';
      default:
        return '';
    }
  };

  return (
    <Card className="p-6 bg-neutral-900 border border-neutral-800 space-y-5 shadow-lg h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <SectionTitle
          title="Image Preprocessing Pipeline"
          subtitle="Explore deep learning feature maps and input modifications"
          icon={<Sliders className="w-4 h-4" />}
        />
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-neutral-800/60">
        {steps.map((step) => (
          <button
            type="button"
            key={step.id}
            onClick={() => onStepSelect(step.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
              selectedStep === step.id
                ? 'bg-emerald-500 text-neutral-950 font-bold shadow-md'
                : 'bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-neutral-200 hover:border-neutral-700'
            }`}
          >
            {step.label}
          </button>
        ))}
      </div>

      {/* Main Comparative Viewport */}
      <div className="relative aspect-video w-full bg-neutral-950 rounded-xl overflow-hidden border border-neutral-800 shadow-md flex items-center justify-center">
        {imgUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imgUrl}
            alt={`Plant leaf: ${selectedStep}`}
            className={`w-full h-full object-cover transition-all duration-500 ${getFilterClass()}`}
          />
        ) : (
          <div className="text-center p-8 text-neutral-500 flex flex-col items-center gap-2">
            <ImageIcon className="w-8 h-8 opacity-40 text-emerald-400" />
            <span className="text-xs">No active leaf image staged for preprocessing.</span>
          </div>
        )}

        {/* Dynamic Overlay simulation layers */}
        {selectedStep === 'heatmap' && imgUrl && (
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/30 via-red-600/50 to-yellow-400/20 mix-blend-color-dodge animate-pulse pointer-events-none" />
        )}

        {selectedStep === 'overlay' && imgUrl && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            {/* Custom SVG/HTML diagnostic bounding box */}
            <div className="w-[180px] h-[150px] border-2 border-rose-500 rounded-lg absolute top-[25%] left-[30%] shadow-[0_0_15px_rgba(239,68,68,0.5)]">
              <span className="absolute -top-6 left-0 bg-rose-500 text-neutral-950 px-2 py-0.5 text-[9px] font-black rounded uppercase tracking-wider">
                Lesion Cluster [Match: 94%]
              </span>
            </div>
          </div>
        )}

        {/* Floating Step Tag */}
        <div className="absolute bottom-3 left-3 bg-neutral-950/80 backdrop-blur border border-neutral-800/80 px-2.5 py-1 rounded-lg text-[10px] text-neutral-400 font-mono tracking-wide">
          Layer: <span className="text-emerald-400 font-bold">{selectedStep.toUpperCase()}</span>
        </div>
      </div>

      {/* Pipeline Legend / Explainer */}
      <div className="p-3 bg-neutral-950 border border-neutral-800/60 rounded-xl flex items-start gap-2.5">
        <Eye className="w-4.5 h-4.5 text-emerald-400 mt-0.5 flex-shrink-0" />
        <div className="space-y-0.5">
          <h5 className="text-xs font-bold text-neutral-300">
            {steps.find((s) => s.id === selectedStep)?.label} Layer Explainer
          </h5>
          <p className="text-[11px] text-neutral-500 leading-normal">
            {steps.find((s) => s.id === selectedStep)?.desc}. Useful for verifying automated segment contours.
          </p>
        </div>
      </div>
    </Card>
  );
}
