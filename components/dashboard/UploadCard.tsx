'use client';

import React, { useState, useEffect } from 'react';
import { Upload, X, Image as ImageIcon, Sparkles, CheckCircle2 } from 'lucide-react';
import { useDragDrop } from '@/hooks/useDragDrop';
import { formatBytes, getImageDimensions } from '@/lib/image';

interface UploadCardProps {
  selectedFile: File | null;
  onFileSelect: (file: File | null) => void;
  isUploading: boolean;
  disabled?: boolean;
}

export function UploadCard({
  selectedFile,
  onFileSelect,
  isUploading,
  disabled = false,
}: UploadCardProps) {
  const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedFile) {
      const handle = setTimeout(() => {
        setDimensions(null);
        setPreviewUrl(null);
      }, 0);
      return () => clearTimeout(handle);
    }

    // Generate local preview URL
    const url = URL.createObjectURL(selectedFile);
    const handle = setTimeout(() => {
      setPreviewUrl(url);
    }, 0);

    // Load dimensions
    getImageDimensions(selectedFile).then((dims) => {
      setDimensions(dims);
    });

    return () => {
      clearTimeout(handle);
      URL.revokeObjectURL(url);
    };
  }, [selectedFile]);

  const {
    isDragging,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleInputChange,
  } = useDragDrop({
    onFileSelect,
  });

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const triggerFileBrowser = () => {
    if (disabled || isUploading) return;
    fileInputRef.current?.click();
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileSelect(null);
  };

  return (
    <div className="w-full">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleInputChange}
        className="hidden"
        accept="image/jpeg,image/png,image/webp"
        disabled={disabled || isUploading}
      />

      {!selectedFile ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={triggerFileBrowser}
          className={`relative group border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 min-h-[220px] flex flex-col justify-center items-center ${
            isDragging
              ? 'border-emerald-400 bg-emerald-950/20'
              : 'border-neutral-800 bg-neutral-900/40 hover:border-neutral-700 hover:bg-neutral-900/60'
          } ${disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}
        >
          <div className="p-4 bg-neutral-900 rounded-full border border-neutral-800 text-neutral-400 group-hover:text-emerald-400 group-hover:border-neutral-700 transition-all duration-300 mb-4 shadow-inner">
            <Upload className="w-6 h-6" />
          </div>

          <div className="space-y-1">
            <p className="text-sm font-semibold text-neutral-200">
              Drag & drop plant leaf photo, or <span className="text-emerald-400 underline">browse</span>
            </p>
            <p className="text-xs text-neutral-500">
              Supports JPEG, PNG, or WebP files up to 10MB
            </p>
          </div>
        </div>
      ) : (
        <div className="border border-neutral-800 rounded-xl bg-neutral-900/40 p-4 relative overflow-hidden flex flex-col md:flex-row gap-5 items-center transition-all">
          {/* Main Preview Container */}
          <div className="relative w-32 h-32 md:w-36 md:h-36 flex-shrink-0 bg-neutral-950 rounded-lg overflow-hidden border border-neutral-800 group shadow-md">
            {previewUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={previewUrl}
                alt="Selected plant leaf preview"
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-xs text-neutral-200 font-semibold">Active Leaf Image</span>
            </div>
          </div>

          {/* Details Container */}
          <div className="flex-grow space-y-3 text-center md:text-left w-full">
            <div className="space-y-1">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <p className="text-sm font-bold text-neutral-200 truncate max-w-[200px] sm:max-w-xs">
                  {selectedFile.name}
                </p>
                <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-950 text-emerald-400 text-[10px] font-bold rounded border border-emerald-900/50">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Staged</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 text-xs text-neutral-500">
                <span>Size: <strong className="text-neutral-400">{formatBytes(selectedFile.size)}</strong></span>
                {dimensions && (
                  <>
                    <span className="text-neutral-700">•</span>
                    <span>Dimensions: <strong className="text-neutral-400">{dimensions.width} × {dimensions.height} px</strong></span>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1">
              <button
                type="button"
                onClick={triggerFileBrowser}
                disabled={isUploading || disabled}
                className="px-3 py-1.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 rounded-lg text-xs font-semibold text-neutral-300 transition-colors cursor-pointer"
              >
                Replace Photo
              </button>
              <button
                type="button"
                onClick={handleRemove}
                disabled={isUploading || disabled}
                className="px-3 py-1.5 bg-rose-950/40 hover:bg-rose-950/60 border border-rose-900/40 rounded-lg text-xs font-semibold text-rose-300 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
