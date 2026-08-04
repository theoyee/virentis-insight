'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Cpu, Database, Eye, ShieldAlert, Sparkles } from 'lucide-react';
import { Card } from '@/components/common/Card';

const ROTATING_MESSAGES = [
  'Isolating region of interest (ROI)...',
  'Performing color-histogram segmentation...',
  'Extracting visual leaf features...',
  'Processing image through ResNet-50 network...',
  'Running deep convolutional feature maps...',
  'Calculating disease probability distributions...',
  'Formatting clinical diagnosis summary...',
  'Finalizing treatment recommendations...',
];

const STAGES = [
  { label: 'Image Preprocessing', icon: Eye, duration: 1500 },
  { label: 'Feature Extraction', icon: Cpu, duration: 2500 },
  { label: 'CNN Model Inference', icon: Brain, duration: 3000 },
  { label: 'Knowledge Base Retrieval', icon: Database, duration: 2000 },
];

export function LoadingAnalysis() {
  const [msgIndex, setMsgIndex] = useState(0);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    // Cycle messages
    const msgInterval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % ROTATING_MESSAGES.length);
    }, 1800);

    // Cycle stage states
    const stageInterval = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % STAGES.length);
    }, 2200);

    return () => {
      clearInterval(msgInterval);
      clearInterval(stageInterval);
    };
  }, []);

  return (
    <Card variant="glass" className="p-8 border border-neutral-800 text-center space-y-8 max-w-xl mx-auto">
      {/* Interactive Scanning Graphic */}
      <div className="relative w-28 h-28 mx-auto bg-neutral-950 rounded-full border border-neutral-800 flex items-center justify-center overflow-hidden shadow-inner">
        {/* Sweeping laser line */}
        <motion.div
          className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent z-10 opacity-70"
          animate={{ top: ['0%', '100%', '0%'] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        
        {/* Diagnostic rings */}
        <div className="absolute inset-2 border border-neutral-900 rounded-full animate-spin [animation-duration:8s]" />
        <div className="absolute inset-4 border border-dashed border-emerald-500/20 rounded-full animate-spin [animation-duration:15s]" />
        
        <Brain className="w-10 h-10 text-emerald-400 animate-pulse relative z-20" />
      </div>

      <div className="space-y-2">
        <h3 className="text-base font-bold text-neutral-200 tracking-wider uppercase">
          AI Diagnostic Suite Active
        </h3>
        
        {/* Fading analysis messages */}
        <div className="h-6 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={msgIndex}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.3 }}
              className="text-sm text-emerald-400 font-mono font-medium"
            >
              {ROTATING_MESSAGES[msgIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Progress Stages Checklist */}
      <div className="text-left max-w-sm mx-auto space-y-3.5 pt-4 border-t border-neutral-800/60">
        {STAGES.map((stage, idx) => {
          const StageIcon = stage.icon;
          const isCompleted = idx < activeStage;
          const isActive = idx === activeStage;

          return (
            <div
              key={stage.label}
              className={`flex items-center gap-3 transition-colors duration-300 ${
                isActive ? 'text-neutral-100' : isCompleted ? 'text-neutral-400' : 'text-neutral-600'
              }`}
            >
              <div
                className={`p-1.5 rounded-md border transition-all ${
                  isCompleted
                    ? 'bg-emerald-950/40 border-emerald-900/60 text-emerald-400'
                    : isActive
                    ? 'bg-neutral-800 border-neutral-700 text-emerald-400 animate-pulse'
                    : 'bg-neutral-950 border-neutral-900 text-neutral-700'
                }`}
              >
                <StageIcon className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold">{stage.label}</span>
              {isCompleted && (
                <span className="ml-auto text-[10px] bg-emerald-950 border border-emerald-900 text-emerald-400 px-1.5 py-0.2 rounded font-bold uppercase tracking-wider">
                  Success
                </span>
              )}
              {isActive && (
                <div className="ml-auto flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
