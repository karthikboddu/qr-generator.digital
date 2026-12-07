import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Camera,
  Check,
  Copy,
  ExternalLink,
  Image as ImageIcon,
  Upload,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import Seo from '../components/Seo';
import Accordion from '../components/Accordion';
import PrintSizeCalculator from '../components/PrintSizeCalculator';

function parsePayloadType(raw) {
  if (!raw) return { kind: 'Text', summary: '' };
  if (/^https?:\/\//i.test(raw)) return { kind: 'Website URL', summary: raw };
  if (/^WIFI:/i.test(raw)) return { kind: 'Wi-Fi Credentials', summary: raw };
  if (/^BEGIN:VCARD/i.test(raw)) return { kind: 'Contact vCard', summary: raw };
  if (/^upi:\/\/pay/i.test(raw)) return { kind: 'UPI Payment', summary: raw };
  if (/^mailto:/i.test(raw)) return { kind: 'Email Address', summary: raw.replace(/^mailto:/i, '') };
  if (/^tel:/i.test(raw)) return { kind: 'Phone Number', summary: raw.replace(/^tel:/i, '') };
  return { kind: 'Plain Text', summary: raw };
}

const scannerFaqs = [
  {
    question: 'How do I scan a QR code from an image or screenshot?',
    answer:
      'Select Upload QR Image above and choose any PNG, JPG, SVG, or WebP screenshot. Your browser decodes the QR payload locally without uploading the image to external servers.',
  },
  {
    question: 'Can I scan a QR code using my laptop or phone camera?',
    answer:
      'Yes. Switch to the Live Camera tab, grant camera permission, and hold the QR code steady inside the frame to inspect its URL or payload.',
  },
  {
    question: 'Is the online QR scanner private?',
    answer:
      'Yes. Camera frames and uploaded images are decoded locally on your device using the browser BarcodeDetector API.',
  },
];

function QrScannerPage() {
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
    return () => stopCamera();
  }, []);

  useEffect(() => {
    if (mode !== 'camera') {
      stopCamera();
    }
  }, [mode]);

  const startCamera = async () => {
    setError('');
    setResult('');
    if (!navigator.mediaDevices?.getUserMedia) {
      setError('Camera access is not supported in this browser. Use Upload QR Image instead.');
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
            // Ignore transient frame errors
          }
          rafRef.current = requestAnimationFrame(scanFrame);
        };
        rafRef.current = requestAnimationFrame(scanFrame);
      } else {
        setError('Live camera decoding requires Chrome, Edge, or Safari with BarcodeDetector support.');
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
        setError('Your browser does not support native BarcodeDetector decoding. Open in Chrome or Edge to decode files.');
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
          setError('No readable QR code was detected in that image.');
        }
      } catch {
        setError('Could not decode this image file. Try a clear PNG or JPG export.');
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

  const parsed = parsePayloadType(result);
  const isUrl = /^https?:\/\//i.test(result);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Online QR Code Scanner',
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'Web',
      url: 'https://qr-generator.cloud/qr-scanner',
      description: 'Scan and decode QR codes online from an uploaded image or webcam directly in your browser.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: scannerFaqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ];

  return (
    <>
      <Seo
        title="Online QR Code Scanner — Read QR from Image or Camera | QR Gen"
        description="Scan and decode QR codes online from any image, screenshot, or camera feed. Instant, private, and free in your browser."
        path="/qr-scanner"
        jsonLd={jsonLd}
      />

      <div className="bg-canvas py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-12 animate-fadeInUp">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-medium uppercase tracking-widest text-fg-subtle mb-3">
              Online QR Reader
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-fg tracking-tight">
              Scan &amp; Verify QR Codes Online
            </h1>
            <p className="mt-4 text-base text-fg-muted leading-relaxed">
              Decode any QR code from an image screenshot or live camera feed directly in your browser before printing.
            </p>
          </div>

          {/* Scanner Card */}
          <div className="bg-surface border border-line rounded-[20px] p-6 sm:p-8 shadow-card">
            <div className="grid grid-cols-2 gap-2 p-1 bg-subtle border border-line rounded-xl max-w-md mx-auto mb-6">
              <button
                type="button"
                onClick={() => setMode('upload')}
                className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                  mode === 'upload'
                    ? 'bg-surface text-fg shadow-sm border border-line '
                    : 'text-fg-muted '
                }`}
              >
                <ImageIcon size={14} />
                Upload QR Image
              </button>
              <button
                type="button"
                onClick={() => setMode('camera')}
                className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                  mode === 'camera'
                    ? 'bg-surface text-fg shadow-sm border border-line '
                    : 'text-fg-muted '
                }`}
              >
                <Camera size={14} />
                Live Camera
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              <div className="md:col-span-7">
                {mode === 'upload' ? (
                  <label className="upload-zone flex flex-col items-center justify-center gap-3 min-h-[260px]">
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt="Uploaded QR code"
                        className="w-36 h-36 object-contain rounded-xl bg-white p-2 border border-line"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-subtle border border-line flex items-center justify-center text-fg-muted ">
                        <Upload size={22} />
                      </div>
                    )}
                    <div className="text-center">
                      <p className="text-sm font-medium text-fg ">
                        {previewUrl ? 'Choose a different QR image' : 'Upload a QR image or screenshot'}
                      </p>
                      <p className="text-xs text-fg-subtle mt-1">PNG, JPG, SVG, or WebP</p>
                    </div>
                  </label>
                ) : (
                  <div className="bg-canvas border border-line rounded-xl overflow-hidden min-h-[260px] flex items-center justify-center">
                    <video
                      ref={videoRef}
                      className={`w-full h-full max-h-[300px] object-cover ${cameraActive ? 'block' : 'hidden'}`}
                      muted
                      playsInline
                    />
                    {!cameraActive && (
                      <div className="text-center p-6 space-y-3">
                        <Camera size={24} className="mx-auto text-fg-subtle" />
                        <p className="text-sm text-fg-muted ">
                          Enable your camera to decode QR codes in real time.
                        </p>
                        <button type="button" onClick={startCamera} className="btn-primary text-xs px-5 py-2.5">
                          Enable Camera
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Result Inspector */}
              <div className="md:col-span-5 bg-canvas border border-line rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-line ">
                    <span className="text-xs font-semibold uppercase tracking-wider text-fg-subtle">
                      Decoded Output
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-success ">
                      <ShieldCheck size={13} />
                      Local Decode
                    </span>
                  </div>

                  {error && (
                    <div className="flex items-start gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-600 dark:text-red-300">
                      <AlertCircle size={15} className="shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  {result ? (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="badge badge-purple">{parsed.kind}</span>
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="inline-flex items-center gap-1 text-xs font-medium text-fg-muted hover:text-fg "
                        >
                          {copied ? <Check size={13} className="text-success" /> : <Copy size={13} />}
                          {copied ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <p className="text-xs font-mono break-all text-fg bg-surface p-3.5 rounded-xl border border-line ">
                        {result}
                      </p>
                      {isUrl && (
                        <a
                          href={result}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary w-full text-xs py-2.5"
                        >
                          Open Link
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  ) : (
                    !error && (
                      <p className="text-sm text-fg-subtle py-8 text-center">
                        Upload an image or scan with your camera to inspect the QR payload.
                      </p>
                    )
                  )}
                </div>

                <Link
                  to="/#generator"
                  className="mt-6 pt-4 border-t border-line inline-flex items-center justify-between text-xs font-medium text-fg hover:text-brand "
                >
                  <span>Need to create a new QR code?</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Print Size & Distance Calculator */}
          <PrintSizeCalculator />

          {/* FAQ */}
          <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="font-display font-bold text-2xl text-fg text-center mb-6">
              QR Scanner FAQ
            </h2>
            {scannerFaqs.map((faq) => (
              <Accordion key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default QrScannerPage;
