'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Leaf, 
  RefreshCcw, 
  Sparkles, 
  CheckCircle2, 
  LogIn, 
  LogOut, 
  History, 
  ArrowLeftRight, 
  Trash2, 
  Eye, 
  User as UserIcon 
} from 'lucide-react';

// Common Components
import { Card } from '@/components/common/Card';

// Dashboard Components
import { Hero } from '@/components/dashboard/Hero';
import { UploadCard } from '@/components/dashboard/UploadCard';
import { CameraCapture } from '@/components/dashboard/CameraCapture';
import { AnalyzeButton } from '@/components/dashboard/AnalyzeButton';
import { UploadProgress } from '@/components/dashboard/UploadProgress';
import { LoadingAnalysis } from '@/components/dashboard/LoadingAnalysis';
import { EmptyState } from '@/components/dashboard/EmptyState';
import { ErrorState } from '@/components/dashboard/ErrorState';

// Results Components
import { DiagnosisCard } from '@/components/dashboard/results/DiagnosisCard';
import { ConfidenceCard } from '@/components/dashboard/results/ConfidenceCard';
import { DiseaseInfoCard } from '@/components/dashboard/results/DiseaseInfoCard';
import { SymptomsCard } from '@/components/dashboard/results/SymptomsCard';
import { RecommendationCard } from '@/components/dashboard/results/RecommendationCard';
import { ProbabilityChart } from '@/components/dashboard/results/ProbabilityChart';
import { ImageComparison } from '@/components/dashboard/results/ImageComparison';
import { ScanSummary } from '@/components/dashboard/results/ScanSummary';
import { ActionButtons } from '@/components/dashboard/results/ActionButtons';
import { CompareScans } from '@/components/dashboard/results/CompareScans';

// Types
import { PredictionData, PreprocessStep } from '@/types/prediction';

// Hooks
import { useKeyboardShortcuts } from '@/hooks/use-shortcuts';

// NextAuth Client
import { useSession, signIn, signOut } from 'next-auth/react';

export default function DashboardPage() {
  // Main State
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [predictionData, setPredictionData] = useState<PredictionData | null>(null);
  const [selectedPreprocessStep, setSelectedPreprocessStep] = useState<PreprocessStep>('original');
  const [scanError, setScanError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  // Authentication & History State using NextAuth
  const { data: session, status } = useSession();
  const user = session?.user;
  const [history, setHistory] = useState<any[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState<boolean>(false);
  const [comparedScanIds, setComparedScanIds] = useState<number[]>([]);
  const [showComparison, setShowComparison] = useState<boolean>(false);

  // Toast State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const fetchHistory = async () => {
    setIsLoadingHistory(true);
    try {
      const res = await fetch('/api/history');
      if (res.ok) {
        const data = await res.json();
        setHistory(data.scans || []);
      }
    } catch (err) {
      console.error('Error fetching scan history:', err);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  // Auth Subscription & History fetch
  useEffect(() => {
    if (status === 'authenticated') {
      const loadHistory = async () => {
        await fetchHistory();
      };
      loadHistory();
    } else if (status === 'unauthenticated') {
      // Defer updates to avoid synchronous setState inside render effect
      Promise.resolve().then(() => {
        setHistory([]);
        setComparedScanIds([]);
        setShowComparison(false);
      });
    }
  }, [status]);

  const handleSignOut = async () => {
    try {
      await signOut({ redirect: false });
      triggerToast('Signed out successfully');
    } catch (error) {
      console.error('Sign-out error:', error);
      triggerToast('Sign-out failed');
    }
  };

  const handleDeleteScan = async (scanId: number) => {
    if (!user) return;
    try {
      const res = await fetch(`/api/history/${scanId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setHistory((prev) => prev.filter((s) => s.id !== scanId));
        setComparedScanIds((prev) => prev.filter((id) => id !== scanId));
        triggerToast('Scan deleted from history');
      } else {
        triggerToast('Failed to delete scan');
      }
    } catch (err) {
      console.error('Failed to delete scan:', err);
      triggerToast('Failed to delete scan');
    }
  };

  const handleSelectScan = (scan: any) => {
    const formattedPrediction: PredictionData = {
      diseaseName: scan.diseaseName,
      scientificName: scan.scientificName,
      cropType: scan.cropType,
      severity: scan.severity,
      confidence: scan.confidence,
      description: scan.description,
      symptoms: scan.symptoms,
      recommendations: scan.recommendations,
      probabilities: scan.probabilities,
      preprocessedUrls: scan.preprocessedUrls || undefined,
      stats: scan.stats,
    };
    
    setPredictionData(formattedPrediction);
    setSelectedPreprocessStep('original');
    setSelectedFile(null); // Loaded historic scan, no active file upload needed
    triggerToast(`Loaded historic scan: ${scan.diseaseName}`);
  };

  const handleToggleCompare = (scanId: number) => {
    setComparedScanIds((prev) => {
      if (prev.includes(scanId)) {
        return prev.filter((id) => id !== scanId);
      }
      if (prev.length >= 2) {
        triggerToast('Comparison slate limited to 2 specimens');
        return [prev[1], scanId];
      }
      return [...prev, scanId];
    });
  };

  // Main API Uplink & Analysis Trigger
  const handleUploadAndAnalyze = async () => {
    if (!selectedFile) return;

    // Reset old stats
    setScanError(null);
    setPredictionData(null);
    setIsUploading(true);
    setUploadProgress(0);

    // Simulate clean visual progress feedback
    const progressInterval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setIsUploading(false);
          setIsAnalyzing(true);
          return 100;
        }
        return prev + 10;
      });
    }, 80);

    try {
      // Create body payload
      const formData = new FormData();
      formData.append('file', selectedFile);

      // Call server route
      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Diagnostic network uplink failed');
      }

      const payload = await response.json();

      // Ensure upload progress clears nicely before resolving
      clearInterval(progressInterval);
      setUploadProgress(100);
      
      // Delay slightly for natural UI rhythm
      setTimeout(async () => {
        setIsUploading(false);
        setIsAnalyzing(false);
        setPredictionData(payload.data);
        setSelectedPreprocessStep('original');
        triggerToast('Diagnostic pathology complete!');

        // Auto-save scan history if authenticated
        if (status === 'authenticated') {
          try {
            const saveRes = await fetch('/api/history', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ prediction: payload.data }),
            });
            if (saveRes.ok) {
              fetchHistory();
            }
          } catch (saveErr) {
            console.error('Failed to auto-save scan to history:', saveErr);
          }
        }
      }, 1000);

    } catch (err: any) {
      clearInterval(progressInterval);
      setIsUploading(false);
      setIsAnalyzing(false);
      setScanError(err.message || 'Intermittent deep learning pipeline failure.');
      triggerToast('Pipeline classification error');
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPredictionData(null);
    setSelectedPreprocessStep('original');
    setScanError(null);
    setUploadProgress(0);
    setIsUploading(false);
    setIsAnalyzing(false);
  };

  // Global Keyboard Shortcuts
  useKeyboardShortcuts([
    {
      key: 'Enter',
      ctrlKey: true,
      action: () => {
        if (selectedFile && !predictionData && !isUploading && !isAnalyzing) {
          handleUploadAndAnalyze();
        }
      },
      preventDefault: true,
    },
    {
      key: 'r',
      ctrlKey: true,
      altKey: true,
      action: () => {
        handleReset();
        triggerToast('Dashboard reset completed');
      },
      preventDefault: true,
    }
  ]);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-300">
      
      {/* Premium Navigation Header */}
      <header className="border-b border-neutral-900 bg-neutral-950/60 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-neutral-950 shadow-md">
              <Leaf className="w-4.5 h-4.5 font-bold" />
            </div>
            <span className="text-base font-extrabold tracking-tight text-neutral-100">
              VIRENTIS <span className="text-emerald-400 font-medium">INSIGHT</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-neutral-500 font-mono hidden md:inline-block">PRESET: RESNET-50-EVAL</span>
            <div className="h-4 w-px bg-neutral-800 hidden md:inline-block" />
            
            {user ? (
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-2 px-2.5 py-1 bg-neutral-900 border border-neutral-850 rounded-full text-xs text-neutral-300">
                  {user.image ? (
                    <img 
                      src={user.image} 
                      alt={user.name || 'Profile'} 
                      className="w-4 h-4 rounded-full"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <UserIcon className="w-3.5 h-3.5 text-neutral-400" />
                  )}
                  <span className="max-w-[100px] truncate font-medium hidden sm:inline">{user.name || user.email}</span>
                </div>
                
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="px-3 py-1.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => signIn('credentials', { callbackUrl: '/', email: 'farmer@example.com', name: 'Demo Farmer' })}
                  className="hidden px-2.5 py-1.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                >
                  Demo Sign-In
                </button>
                <button
                  type="button"
                  onClick={() => signIn('google')}
                  className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer shadow-lg shadow-emerald-500/15"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Google Sign-In</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <Hero />

      {/* Main Content Dashboard Layout */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        
        {showComparison && history.filter((s) => comparedScanIds.includes(s.id)).length === 2 ? (
          <CompareScans 
            scanA={history.filter((s) => comparedScanIds.includes(s.id))[0]} 
            scanB={history.filter((s) => comparedScanIds.includes(s.id))[1]} 
            onClose={() => setShowComparison(false)} 
          />
        ) : !predictionData ? (
          /* Staged Input / Active Standby Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Intake Controls (Files, Camera, Analysis Action) */}
            <div className="lg:col-span-5 space-y-6">
              <Card className="p-5 bg-neutral-900 border border-neutral-800 space-y-5 shadow-2xl">
                <div className="space-y-1">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400">
                    Specimen Intake
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Feed leaf imagery into the diagnostic pipeline
                  </p>
                </div>

                {/* Upload Card */}
                <UploadCard
                  selectedFile={selectedFile}
                  onFileSelect={(file) => {
                    setSelectedFile(file);
                    setScanError(null);
                    setPredictionData(null);
                  }}
                  isUploading={isUploading || isAnalyzing}
                />

                {/* Camera Capture Option */}
                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-neutral-800" />
                  <span className="flex-shrink mx-4 text-xs font-bold font-mono text-neutral-600 uppercase">OR</span>
                  <div className="flex-grow border-t border-neutral-800" />
                </div>

                <CameraCapture
                  onPhotoCaptured={(file) => {
                    setSelectedFile(file);
                    setScanError(null);
                    setPredictionData(null);
                  }}
                  disabled={isUploading || isAnalyzing}
                />

                {/* Analyze Button Container */}
                {selectedFile && !predictionData && !isUploading && !isAnalyzing && (
                  <div className="pt-2 animate-fade-in">
                    <AnalyzeButton
                      onAnalyze={handleUploadAndAnalyze}
                      hasFile={!!selectedFile}
                      isLoading={isUploading || isAnalyzing}
                    />
                  </div>
                )}

                {/* Keyboard Shortcuts Hint */}
                <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between text-[10px] text-neutral-500 font-mono">
                  <span>Power Shortcuts:</span>
                  <div className="flex gap-2">
                    <span><kbd className="px-1 py-0.5 bg-neutral-950 border border-neutral-800 rounded text-neutral-400 font-sans">Ctrl</kbd>+<kbd className="px-1 py-0.5 bg-neutral-950 border border-neutral-800 rounded text-neutral-400 font-sans">Enter</kbd> Scan</span>
                    <span><kbd className="px-1 py-0.5 bg-neutral-950 border border-neutral-800 rounded text-neutral-400 font-sans">Ctrl</kbd>+<kbd className="px-1 py-0.5 bg-neutral-950 border border-neutral-800 rounded text-neutral-400 font-sans">Alt</kbd>+<kbd className="px-1 py-0.5 bg-neutral-950 border border-neutral-800 rounded text-neutral-400 font-sans">R</kbd> Reset</span>
                  </div>
                </div>
              </Card>

              {/* Display active uploads progress bar */}
              {isUploading && (
                <UploadProgress progress={uploadProgress} />
              )}

              {/* Scan History Card */}
              {user && (
                <Card className="p-5 bg-neutral-900 border border-neutral-800 space-y-4 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-neutral-800/60 pb-3">
                    <div className="flex items-center gap-2">
                      <History className="w-4 h-4 text-emerald-400" />
                      <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-200">
                        Historical Scans
                      </h3>
                    </div>
                    <span className="px-2 py-0.5 bg-neutral-950 border border-neutral-800 rounded text-[10px] font-mono text-neutral-400">
                      {history.length} Saved
                    </span>
                  </div>

                  {isLoadingHistory ? (
                    <div className="py-8 text-center text-xs text-neutral-500 animate-pulse">
                      Retrieving pathology archives...
                    </div>
                  ) : history.length === 0 ? (
                    <div className="py-6 text-center text-xs text-neutral-500 space-y-1">
                      <p>No historical scans found.</p>
                      <p className="text-[10px] text-neutral-600">Your diagnostics will auto-save here.</p>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                      {history.map((scan) => {
                        const isChecked = comparedScanIds.includes(scan.id);
                        const formattedDate = new Date(scan.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        });
                        
                        return (
                          <div 
                            key={scan.id}
                            className="p-3 bg-neutral-950 border border-neutral-850 hover:border-neutral-800 rounded-lg flex items-center justify-between gap-3 transition-all"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              {/* Compare Checkbox */}
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => handleToggleCompare(scan.id)}
                                className="w-3.5 h-3.5 accent-emerald-500 border-neutral-800 bg-neutral-900 rounded cursor-pointer"
                                title="Select for comparison"
                              />
                              
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-neutral-200 truncate" title={scan.diseaseName}>
                                  {scan.diseaseName}
                                </div>
                                <div className="flex items-center gap-1.5 text-[10px] text-neutral-500 mt-0.5 font-mono">
                                  <span className="truncate">{scan.cropType}</span>
                                  <span>•</span>
                                  <span className="shrink-0">{formattedDate}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleSelectScan(scan)}
                                className="p-1.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 rounded transition-colors cursor-pointer"
                                title="View full diagnosis"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteScan(scan.id)}
                                className="p-1.5 bg-neutral-900 hover:bg-rose-950 hover:border-rose-900 hover:text-rose-400 border border-neutral-800 text-neutral-500 rounded transition-colors cursor-pointer"
                                title="Delete record"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Comparison trigger */}
                  {comparedScanIds.length > 0 && (
                    <div className="pt-3 border-t border-neutral-800/80 space-y-2">
                      <div className="text-[10px] text-neutral-400 flex items-center justify-between font-mono">
                        <span>Comparison Slate:</span>
                        <span className="font-bold text-emerald-400">{comparedScanIds.length} / 2 selected</span>
                      </div>
                      
                      {comparedScanIds.length === 2 ? (
                        <button
                          type="button"
                          onClick={() => {
                            setShowComparison(true);
                            setTimeout(() => {
                              document.getElementById('comparison-view')?.scrollIntoView({ behavior: 'smooth' });
                            }, 100);
                          }}
                          className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-emerald-500/10"
                        >
                          <ArrowLeftRight className="w-3.5 h-3.5" />
                          <span>Compare Selected Side-by-Side</span>
                        </button>
                      ) : (
                        <div className="p-2.5 bg-neutral-950 border border-neutral-800/60 rounded-lg text-[10px] text-neutral-500 text-center">
                          Select exactly 2 scans to unlock compare view
                        </div>
                      )}
                    </div>
                  )}
                </Card>
              )}
            </div>

            {/* Right Column: Active States / Feedback panels */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Loading Phase */}
              {isAnalyzing && (
                <div className="py-12 animate-pulse">
                  <LoadingAnalysis />
                </div>
              )}

              {/* 2. Error Phase */}
              {scanError && (
                <div className="py-6">
                  <ErrorState scanError={scanError} onRetry={handleReset} />
                </div>
              )}

              {/* 3. Empty Phase */}
              {!isAnalyzing && !scanError && (
                <div className="py-8">
                  <EmptyState />
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Premium Bento Grid Results Dashboard Layout */
          <div className="space-y-6 animate-fade-in">
            
            {/* Bento Grid Top Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Box 1: Specimen Overview / Diagnosis */}
              <div className="lg:col-span-8 flex flex-col justify-between">
                <DiagnosisCard
                  diseaseName={predictionData.diseaseName}
                  confidence={predictionData.confidence}
                  severity={predictionData.severity}
                  scientificName={predictionData.scientificName}
                />
              </div>

              {/* Box 2: Accuracy Margin Widget */}
              <div className="lg:col-span-4 flex flex-col">
                <ConfidenceCard confidence={predictionData.confidence} />
              </div>

            </div>

            {/* Bento Grid Mid Section - Layout Arrangement */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Box 3: Image Comparison Visualizer Pipeline (Center Stage) */}
              <div className="lg:col-span-8 flex flex-col h-full">
                <ImageComparison
                  selectedFile={selectedFile}
                  selectedStep={selectedPreprocessStep}
                  onStepSelect={setSelectedPreprocessStep}
                />
              </div>

              {/* Box 4: Probabilities & Classification candidates */}
              <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
                <div className="flex-1">
                  <ProbabilityChart probabilities={predictionData.probabilities} />
                </div>
                <div>
                  <Card className="p-4 bg-neutral-900 border border-neutral-800 text-center space-y-2">
                    <p className="text-[10px] uppercase font-bold text-neutral-500 font-mono tracking-wider">Diagnostic Engine Status</p>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950 border border-emerald-900/50 rounded-full text-[11px] font-mono text-emerald-400">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                      <span>Verified Residual Maps</span>
                    </div>
                  </Card>
                </div>
              </div>

            </div>

            {/* Bento Grid Bottom Section - Diagnostic details cards */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Box 5: Pathology Summary details */}
              <div className="lg:col-span-4 flex flex-col">
                <DiseaseInfoCard
                  scientificName={predictionData.scientificName}
                  description={predictionData.description}
                  cropType={predictionData.cropType}
                  severity={predictionData.severity}
                />
              </div>

              {/* Box 6: Symptoms Checkpoints checklist */}
              <div className="lg:col-span-4 flex flex-col">
                <SymptomsCard symptoms={predictionData.symptoms} />
              </div>

              {/* Box 7: Action plan / Recommendations */}
              <div className="lg:col-span-4 flex flex-col">
                <RecommendationCard recommendations={predictionData.recommendations} />
              </div>

            </div>

            {/* System Diagnostic Telemetry stats */}
            <ScanSummary
              predictionId={predictionData.stats.predictionId}
              timestamp={predictionData.stats.timestamp}
              inferenceTimeMs={predictionData.stats.inferenceTimeMs}
              modelVersion={predictionData.stats.modelVersion}
              resolution={predictionData.stats.resolution}
            />

            {/* Action control bar */}
            <ActionButtons
              onReset={handleReset}
              predictionData={predictionData}
              triggerToast={triggerToast}
            />

          </div>
        )}
      </main>

      {/* Micro Footer */}
      <footer className="border-t border-neutral-900 bg-neutral-950 py-6 mt-12 text-center text-xs text-neutral-600">
        <div className="max-w-7xl mx-auto px-4">
          <p>© {new Date().getFullYear()} Virentis Insight AI, Inc. Systems Certified for Professional Crop Assessment.</p>
        </div>
      </footer>

      {/* Floating Interactive Toast Alerts */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 bg-neutral-900 border border-neutral-800 px-4.5 py-3 rounded-xl flex items-center gap-2.5 shadow-2xl text-xs font-semibold text-neutral-200"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
