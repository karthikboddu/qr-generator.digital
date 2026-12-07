import React, { useEffect, useRef, useState } from 'react';
import { Camera, Check, Copy, ExternalLink, Image as ImageIcon, ScanLine, Upload, X, AlertCircle } from 'lucide-react';

export function openQrScanner() {
  window.dispatchEvent(new CustomEvent('open-qr-scanner'));
}

function QrScannerModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState('upload');
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [previewUrl, setPreviewUrl] = useState('');
  const [cameraActive, setCameraActive] = useState(false);

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(null);

  const stopCamera = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setResult('');
      setError('');
    };
    window.addEventListener('open-qr-scanner', handleOpen);
    return () => {
      window.removeEventListener('open-qr-scanner', handleOpen);
      stopCamera();
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      stopCamera();
      return;
    }
    if (mode !== 'camera') {
      stopCamera();
    }
  }, [isOpen, mode]);

  const startCamera = async () => {
    setError('');
    setResult('');
    if (!navigator.mediaDevices?.getUserMedia) {
      setError('Camera access is not supported in this browser. Try uploading a QR image instead.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      streamRef.current = stream;
      setCameraActive(true);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      if ('BarcodeDetector' in window) {
        const detector = new window.BarcodeDetector({ formats: ['qr_code'] });
        const scanFrame = async () => {
          if (!videoRef.current || !streamRef.current) return;
          try {
            const codes = await detector.detect(videoRef.current);
            if (codes.length > 0 && codes[0].rawValue) {
              setResult(codes[0].rawValue);
              stopCamera();
              return;
            }
          } catch {
            // Ignore transient frame decode errors
          }
          rafRef.current = requestAnimationFrame(scanFrame);
        };
        rafRef.current = requestAnimationFrame(scanFrame);
      } else {
        setError('Live camera decoding requires Chrome, Edge, or Safari with BarcodeDetector support. Use Upload Image to verify files.');
      }
    } catch {
      setError('Camera permission was denied or no camera was detected.');
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setResult('');

    const reader = new FileReader();
    reader.onload = async (ev) => {
      const dataUrl = ev.target?.result;
      if (typeof dataUrl !== 'string') return;
      setPreviewUrl(dataUrl);

      if (!('BarcodeDetector' in window)) {
        setError('Your browser does not support native BarcodeDetector decoding. Open in Chrome or Edge to decode image files.');
        return;
      }

      try {
        const img = new Image();
        img.src = dataUrl;
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
        });
        const detector = new window.BarcodeDetector({ formats: ['qr_code'] });
        const codes = await detector.detect(img);
        if (codes.length > 0 && codes[0].rawValue) {
          setResult(codes[0].rawValue);
        } else {
          setError('No readable QR code was detected in that image. Ensure high contrast and clear quiet zones.');
        }
      } catch {
        setError('Could not decode this image file. Try a clear PNG or JPG QR export.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const isUrl = /^https?:\/\//i.test(result);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeInUp"
      onClick={() => setIsOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-scanner-title"
    >
      <div
        className="w-full max-w-lg bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] shadow-card overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E4E4E7] dark:border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#F4F4F5] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-white/[0.08] flex items-center justify-center text-[#09090B] dark:text-[#FAFAFA]">
              <ScanLine size={18} />
            </div>
            <div>
              <h2 id="qr-scanner-title" className="text-base font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                QR Code Scanner
              </h2>
              <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                Verify any QR code via camera or image upload
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-lg text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] hover:bg-[#F4F4F5] dark:hover:bg-white/[0.06] transition-colors"
            aria-label="Close scanner"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-6 pt-5">
          <div className="grid grid-cols-2 gap-2 p-1 bg-[#F4F4F5] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-xl">
            <button
              onClick={() => setMode('upload')}
              className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                mode === 'upload'
                  ? 'bg-white dark:bg-[#18181B] text-[#09090B] dark:text-[#FAFAFA] shadow-sm border border-[#E4E4E7] dark:border-white/[0.08]'
                  : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA]'
              }`}
            >
              <ImageIcon size={14} />
              Upload QR Image
            </button>
            <button
              onClick={() => setMode('camera')}
              className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                mode === 'camera'
                  ? 'bg-white dark:bg-[#18181B] text-[#09090B] dark:text-[#FAFAFA] shadow-sm border border-[#E4E4E7] dark:border-white/[0.08]'
                  : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA]'
              }`}
            >
              <Camera size={14} />
              Live Camera
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {mode === 'upload' ? (
            <label className="upload-zone flex flex-col items-center justify-center gap-3 min-h-[200px]">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Uploaded QR"
                  className="w-28 h-28 object-contain rounded-lg bg-white p-2 border border-[#E4E4E7]"
                />
              ) : (
                <div className="w-11 h-11 rounded-xl bg-[#F4F4F5] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-white/[0.08] flex items-center justify-center text-[#52525B] dark:text-[#A1A1AA]">
                  <Upload size={20} />
                </div>
              )}
              <div className="text-center">
                <p className="text-sm font-medium text-[#09090B] dark:text-[#FAFAFA]">
                  {previewUrl ? 'Upload a different QR image' : 'Select a QR image to decode'}
                </p>
                <p className="text-xs text-[#71717A] mt-1">
                  Supports PNG, JPG, SVG, and WebP
                </p>
              </div>
            </label>
          ) : (
            <div className="bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-xl overflow-hidden">
              <div className="relative aspect-video flex items-center justify-center">
                <video
                  ref={videoRef}
                  className={`w-full h-full object-cover ${cameraActive ? 'block' : 'hidden'}`}
                  muted
                  playsInline
                />
                {!cameraActive && (
                  <div className="text-center p-6 space-y-3">
                    <div className="w-11 h-11 mx-auto rounded-xl bg-white dark:bg-[#18181B] border border-[#E4E4E7] dark:border-white/[0.08] flex items-center justify-center text-[#52525B] dark:text-[#A1A1AA]">
                      <Camera size={20} />
                    </div>
                    <p className="text-sm text-[#52525B] dark:text-[#A1A1AA]">
                      Point your camera at any QR code to inspect its payload.
                    </p>
                    <button onClick={startCamera} className="btn-primary text-xs px-4 py-2">
                      Enable Camera
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-600 dark:text-red-300">
              <AlertCircle size={15} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {result && (
            <div className="p-4 rounded-xl bg-[#FAFAFA] dark:bg-[#09090B] border border-[#059669]/30 dark:border-[#10B981]/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669] dark:text-[#10B981]">
                  <Check size={14} />
                  QR Decoded Successfully
                </span>
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 text-xs text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors"
                >
                  {copied ? <Check size={13} className="text-[#059669] dark:text-[#10B981]" /> : <Copy size={13} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <p className="text-sm text-[#09090B] dark:text-[#FAFAFA] font-mono break-all bg-white dark:bg-white/[0.03] p-3 rounded-lg border border-[#E4E4E7] dark:border-white/[0.06]">
                {result}
              </p>
              {isUrl && (
                <a
                  href={result}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full text-xs py-2.5"
                >
                  Open Destination
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default QrScannerModal;
