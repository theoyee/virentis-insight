'use client';

import { useState, useRef, useCallback } from 'react';

export function useCamera() {
  const [isActive, setIsActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setIsActive(false);
    setError(null);
  }, [stream]);

  const startCamera = useCallback(async () => {
    setError(null);
    setIsActive(true);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.play().catch((err) => {
          console.error("Error playing camera video stream:", err);
        });
      }
    } catch (err: any) {
      console.error('Error opening camera:', err);
      setError(
        err.name === 'NotAllowedError'
          ? 'Camera access was denied. Please check your browser settings.'
          : 'Could not access the camera. Make sure it is connected and not used by another application.'
      );
      setIsActive(false);
    }
  }, []);

  const capturePhoto = useCallback((): File | null => {
    if (!videoRef.current) return null;

    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Flip horizontally if front facing? No, environment/back facing is preferred for leaves.
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
    const blobBin = atob(dataUrl.split(',')[1]);
    const array = [];
    for (let i = 0; i < blobBin.length; i++) {
      array.push(blobBin.charCodeAt(i));
    }
    const file = new File(
      [new Uint8Array(array)],
      `camera-capture-${Date.now()}.jpg`,
      { type: 'image/jpeg' }
    );

    return file;
  }, []);

  return {
    isActive,
    error,
    videoRef,
    startCamera,
    stopCamera,
    capturePhoto,
  };
}
