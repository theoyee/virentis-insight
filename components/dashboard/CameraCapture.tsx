'use client';

import React, { useState } from 'react';
import { Camera, RefreshCcw, Check, X, AlertCircle } from 'lucide-react';
import { useCamera } from '@/hooks/useCamera';

interface CameraCaptureProps {
  onPhotoCaptured: (file: File) => void;
  disabled?: boolean;
}

export function CameraCapture({
  onPhotoCaptured,
  disabled = false,
}: CameraCaptureProps) {
  const {
    isActive,
    error,
    videoRef,
    startCamera,
    stopCamera,
    capturePhoto,
  } = useCamera();

  const [capturedFile, setCapturedFile] = useState<File | null>(null);
  const [capturedUrl, setCapturedUrl] = useState<string | null>(null);

  const handleStart = async () => {
    setCapturedFile(null);
    setCapturedUrl(null);
    await startCamera();
  };

  const handleCapture = () => {
    const file = capturePhoto();
    if (file) {
      setCapturedFile(file);
      setCapturedUrl(URL.createObjectURL(file));
      // Turn off camera video stream to save battery and resource use
      stopCamera();
    }
  };

  const handleRetake = async () => {
    if (capturedUrl) {
      URL.revokeObjectURL(capturedUrl);
    }
    setCapturedFile(null);
    setCapturedUrl(null);
    await startCamera();
  };

  const handleUsePhoto = () => {
    if (capturedFile) {
      onPhotoCaptured(capturedFile);
      handleCancel();
    }
  };

  const handleCancel = () => {
    if (capturedUrl) {
      URL.revokeObjectURL(capturedUrl);
    }
    setCapturedFile(null);
    setCapturedUrl(null);
    stopCamera();
  };

  return (
    <div className="w-full">
      {!isActive && !capturedFile ? (
        <button
          type="button"
          onClick={handleStart}
          disabled={disabled}
          className="w-full py-4 px-6 border border-neutral-800 hover:border-neutral-700 bg-neutral-900/40 hover:bg-neutral-900/60 rounded-xl text-sm font-semibold text-neutral-200 transition-all flex items-center justify-center gap-2 shadow-inner group cursor-pointer"
        >
          <Camera className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
          <span>Launch Camera Viewfinder</span>
        </button>
      ) : (
        <div className="border border-neutral-800 bg-neutral-900/60 rounded-xl overflow-hidden p-4 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-neutral-800/60">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-semibold text-neutral-300">
                {capturedFile ? 'Verification Preview' : 'Interactive Viewfinder'}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCancel}
              className="text-neutral-500 hover:text-neutral-300 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {error && (
            <div className="bg-rose-950/30 border border-rose-900/40 p-3 rounded-lg flex items-start gap-2.5 text-rose-300 text-xs">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Video / Snapshot Viewport */}
          <div className="relative aspect-video w-full bg-neutral-950 rounded-lg overflow-hidden border border-neutral-800 shadow-md">
            {!capturedFile ? (
              <video
                ref={videoRef}
                playsInline
                muted
                className="w-full h-full object-cover transform -scale-x-100"
              />
            ) : (
              capturedUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={capturedUrl}
                  alt="Snapshot"
                  className="w-full h-full object-cover"
                />
              )
            )}

            {/* Target Reticle Overlay for Leaf Positioning */}
            {!capturedFile && isActive && (
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-40 h-40 border-2 border-dashed border-emerald-400/40 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-emerald-400/60 rounded-full" />
                </div>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/60 px-2.5 py-1 rounded text-[10px] text-neutral-300 tracking-wide">
                  Position leaf inside the circle
                </div>
              </div>
            )}
          </div>

          {/* Capture Controls */}
          <div className="flex items-center justify-center gap-3">
            {!capturedFile ? (
              <button
                type="button"
                onClick={handleCapture}
                className="px-5 py-2 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                Capture Photo
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleRetake}
                  className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-semibold rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RefreshCcw className="w-3.5 h-3.5" />
                  Retake
                </button>
                <button
                  type="button"
                  onClick={handleUsePhoto}
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  Use Staged Photo
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
