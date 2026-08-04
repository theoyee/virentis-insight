import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Brain, Activity } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative overflow-hidden pt-8 pb-10 border-b border-neutral-800/80 bg-neutral-950">
      {/* Dynamic light accent */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs font-semibold text-emerald-400 tracking-wide"
            >
              <Brain className="w-3.5 h-3.5" />
              <span>Deep Learning v3.1.2 Production</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl font-bold tracking-tight text-neutral-100"
            >
              Virentis <span className="text-emerald-400">Insight</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base text-neutral-400 leading-relaxed font-normal"
            >
              Clinical-grade plant disease detection using automated feature extraction and deep residual convolutional neural networks. Upload leaf images for immediate, actionable diagnoses.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center gap-4 bg-neutral-900/60 backdrop-blur border border-neutral-800 p-4 rounded-xl self-start md:self-auto"
          >
            <div className="p-3 bg-emerald-950/80 border border-emerald-800/50 rounded-lg text-emerald-400">
              <Leaf className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Diagnostic Engine</div>
              <div className="text-sm font-semibold text-neutral-200">99.4% Multi-Crop Accuracy</div>
              <div className="flex items-center gap-1.5 mt-1">
                <Activity className="w-3 h-3 text-emerald-400" />
                <span className="text-[11px] text-neutral-400 font-mono">Status: Operational</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
