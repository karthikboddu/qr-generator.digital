import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import QRCode from 'react-qr-code';
import {
  Download,
  ScanLine,
  Check,
  Save,
  Share2,
  Package,
  ShieldCheck,
  BarChart3,
  Printer,
  X,
  Copy,
  Code2,
  Grid,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { openQrScanner } from '../lib/qrScannerEvents';
import { isProUser } from '../lib/plans';

// Types that hold a link, so a dynamic code could replace them.
const LINK_TABS = ['url', 'menu', 'google-review', 'file', 'app-store', 'resume', 'facebook', 'twitter', 'instagram', 'youtube'];

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : { r: 0, g: 0, b: 0 };
}

function getContrast(c1, c2) {
  const rgb1 = hexToRgb(c1);
  const rgb2 = hexToRgb(c2);
  const diff = Math.abs(rgb1.r - rgb2.r) + Math.abs(rgb1.g - rgb2.g) + Math.abs(rgb1.b - rgb2.b);
  return diff / (255 * 3);
}

function ScannabilityIndicator({ value, customization }) {
  const hasValue = Boolean(value && value.length > 0);
  let score = 96;

  if (!hasValue) {
    score = 0;
  } else {
    const contrast = getContrast(customization.foreground, customization.background);
    if (contrast < 0.2) score -= 70;
    else if (contrast < 0.4) score -= 40;
    else if (contrast < 0.6) score -= 12;

    if (value.length > 200) score -= 12;
    else if (value.length > 100) score -= 6;

    if (customization.logoDataURL) score -= 4;
    if (customization.cornerStyle === 'rounded') score -= 2;
    score = Math.max(8, Math.min(99, score));
  }

  const status = !hasValue
    ? { label: 'Waiting for content', color: 'text-fg-subtle', barColor: 'bg-[#71717A]' }
    : score >= 80
    ? { label: `High Scannability (${score}%)`, color: 'text-success ', barColor: 'bg-success ' }
    : score >= 50
    ? { label: `Moderate Contrast (${score}%)`, color: 'text-amber-600 dark:text-amber-400', barColor: 'bg-amber-500' }
    : { label: `Low Contrast (${score}%)`, color: 'text-red-600 dark:text-red-400', barColor: 'bg-red-500' };

  return (
    <div className="w-full bg-canvas border border-line rounded-xl p-3">
      <div className="flex items-center justify-between text-xs mb-2">
        <span className="text-fg-muted font-medium">Readability Check</span>
        <span className={`font-semibold ${status.color}`}>{status.label}</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-line overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${status.barColor}`}
          style={{ width: `${hasValue ? score : 0}%` }}
        />
      </div>
    </div>
  );
}

function DynamicStyledQr({ value, size, customization }) {
  const containerRef = useRef(null);
  const needsAdvanced =
    (customization.dotStyle && customization.dotStyle !== 'square') ||
    (customization.eyeStyle && customization.eyeStyle !== 'square') ||
    Boolean(customization.useGradient);

  useEffect(() => {
    let active = true;
    if (!needsAdvanced || !value || !containerRef.current) return undefined;

    import('qr-code-styling').then(({ default: QRCodeStyling }) => {
      if (!active || !containerRef.current) return;

      const dotsOptions = {
        type: customization.dotStyle || 'square',
        ...(customization.useGradient
          ? {
              gradient: {
                type: 'linear',
                rotation: 0.78,
                colorStops: [
                  { offset: 0, color: customization.foreground },
                  { offset: 1, color: customization.gradientColor || '#2563EB' },
                ],
              },
            }
          : { color: customization.foreground }),
      };

      const eyeStyle = customization.eyeStyle || 'square';
      const instance = new QRCodeStyling({
        width: size,
        height: size,
        type: 'svg',
        data: value,
        margin: 0,
        qrOptions: { errorCorrectionLevel: 'H' },
        dotsOptions,
        backgroundOptions: { color: 'transparent' },
        cornersSquareOptions: {
          color: customization.foreground,
          type: eyeStyle,
        },
        cornersDotOptions: {
          color: customization.foreground,
          type: eyeStyle === 'dot' ? 'dot' : 'square',
        },
      });

      containerRef.current.innerHTML = '';
      instance.append(containerRef.current);
    });

    return () => {
      active = false;
    };
  }, [
    needsAdvanced,
    value,
    size,
    customization.foreground,
    customization.dotStyle,
    customization.eyeStyle,
    customization.useGradient,
    customization.gradientColor,
  ]);

  if (!needsAdvanced) {
    return (
      <QRCode
        value={value}
        size={size}
        fgColor={customization.foreground}
        bgColor="transparent"
        level="H"
        style={{
          height: 'auto',
          maxWidth: '100%',
          width: '100%',
          borderRadius: customization.cornerStyle === 'rounded' ? 8 : 0,
        }}
      />
    );
  }

  return <div ref={containerRef} style={{ width: size, height: size }} className="flex items-center justify-center" />;
}

const CARD_TEMPLATES = [
  { id: 'general', label: 'General', title: 'Scan to Visit', subtitle: 'Point your phone camera at the code below', footer: 'Verified QR Link' },
  { id: 'wifi', label: 'Wi-Fi Sign', title: 'Guest Wi-Fi', subtitle: 'Scan to connect automatically — no password typing', footer: 'Instant Network Access' },
  { id: 'menu', label: 'Table Menu', title: 'Digital Menu', subtitle: 'Scan to view our menu and daily specials', footer: 'Updated Live' },
  { id: 'pay', label: 'Checkout', title: 'Scan to Pay', subtitle: 'Fast contactless checkout from any mobile app', footer: 'Secure Payment' },
];

function PrintableCardModal({ isOpen, onClose, value, customization }) {
  const cardRef = useRef(null);
  const sheetRef = useRef(null);
  const [tab, setTab] = useState('card'); // 'card' | 'sheet'
  const [preset, setPreset] = useState(CARD_TEMPLATES[0]);
  const [title, setTitle] = useState(CARD_TEMPLATES[0].title);
  const [subtitle, setSubtitle] = useState(CARD_TEMPLATES[0].subtitle);
  const [footerText, setFooterText] = useState(CARD_TEMPLATES[0].footer);
  const [sheetCount, setSheetCount] = useState(12);
  const [stickerLabel, setStickerLabel] = useState('SCAN ME');
  const [exporting, setExporting] = useState(false);

  if (!isOpen) return null;

  const applyPreset = (item) => {
    setPreset(item);
    setTitle(item.title);
    setSubtitle(item.subtitle);
    setFooterText(item.footer);
  };

  const handleExport = async () => {
    const target = tab === 'card' ? cardRef.current : sheetRef.current;
    if (!target || !value) return;
    setExporting(true);
    try {
      const dataUrl = await (await import('html-to-image')).toPng(target, { cacheBust: true, pixelRatio: 3 });
      const link = document.createElement('a');
      link.download = tab === 'card' ? `printable-qr-card-${preset.id}.png` : `qr-sticker-sheet-${sheetCount}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to export print layout:', err);
    } finally {
      setExporting(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-surface border border-line rounded-[20px] shadow-card overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-4 border-b border-line flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div>
              <h2 className="text-base font-semibold text-fg ">
                Print Studio
              </h2>
              <p className="text-xs text-fg-muted ">
                Export a counter display card or multi-sticker print sheet
              </p>
            </div>
            <div className="inline-flex p-1 rounded-xl bg-subtle border border-line ">
              <button
                type="button"
                onClick={() => setTab('card')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  tab === 'card'
                    ? 'bg-surface text-fg shadow-sm'
                    : 'text-fg-muted '
                }`}
              >
                Counter Card
              </button>
              <button
                type="button"
                onClick={() => setTab('sheet')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  tab === 'sheet'
                    ? 'bg-surface text-fg shadow-sm'
                    : 'text-fg-muted '
                }`}
              >
                <Grid size={12} />
                Sticker Sheet
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-fg-muted hover:text-fg "
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {tab === 'card' ? (
            <>
              <div className="md:col-span-5 space-y-4">
                <div>
                  <label className="form-label">Card Preset</label>
                  <div className="grid grid-cols-2 gap-2">
                    {CARD_TEMPLATES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => applyPreset(item)}
                        className={`py-2 px-3 rounded-lg text-xs font-medium border transition-colors ${
                          preset.id === item.id
                            ? 'bg-fg text-canvas border-fg '
                            : 'bg-canvas text-fg-muted border-line '
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="form-label">Headline</label>
                  <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="dark-input text-sm" />
                </div>

                <div>
                  <label className="form-label">Subtitle</label>
                  <input type="text" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} className="dark-input text-sm" />
                </div>

                <div>
                  <label className="form-label">Footer Label</label>
                  <input type="text" value={footerText} onChange={(e) => setFooterText(e.target.value)} className="dark-input text-sm" />
                </div>

                <button type="button" onClick={handleExport} disabled={!value || exporting} className="btn-primary w-full py-3 text-sm">
                  <Download size={16} />
                  {exporting ? 'Exporting Card...' : 'Download Print Card PNG'}
                </button>
              </div>

              <div className="md:col-span-7 bg-subtle border border-line rounded-2xl p-6 flex items-center justify-center">
                <div
                  ref={cardRef}
                  className="w-[270px] bg-white text-[#09090B] rounded-2xl p-6 border border-line shadow-sm text-center space-y-4"
                >
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#09090B]">{title}</h3>
                    <p className="text-xs text-[#52525B] mt-1 leading-relaxed">{subtitle}</p>
                  </div>

                  <div className="inline-flex p-3 rounded-xl border border-line relative" style={{ background: customization.background }}>
                    <DynamicStyledQr value={value || 'https://qr-generator.cloud'} size={152} customization={customization} />
                    {customization.logoDataURL && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          transform: 'translate(-50%, -50%)',
                          padding: 4,
                          background: customization.background,
                          borderRadius: 6,
                        }}
                      >
                        <img src={customization.logoDataURL} alt="Logo" className="w-8 h-8 object-contain" />
                      </div>
                    )}
                  </div>

                  <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-subtle pt-2 border-t border-line">
                    {footerText}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="md:col-span-4 space-y-4">
                <div>
                  <label className="form-label">Stickers per Sheet</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[6, 12, 24].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setSheetCount(count)}
                        className={`py-2 rounded-lg text-xs font-medium border transition-colors ${
                          sheetCount === count
                            ? 'bg-fg text-canvas border-fg '
                            : 'bg-canvas text-fg-muted border-line '
                        }`}
                      >
                        {count}x
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="form-label">Sticker Label</label>
                  <input
                    type="text"
                    value={stickerLabel}
                    onChange={(e) => setStickerLabel(e.target.value)}
                    placeholder="SCAN ME"
                    className="dark-input text-sm"
                  />
                </div>

                <button type="button" onClick={handleExport} disabled={!value || exporting} className="btn-primary w-full py-3 text-sm">
                  <Download size={16} />
                  {exporting ? 'Exporting Sheet...' : 'Download Sticker Sheet PNG'}
                </button>
              </div>

              <div className="md:col-span-8 bg-subtle border border-line rounded-2xl p-4 overflow-auto">
                <div
                  ref={sheetRef}
                  className="bg-white p-5 rounded-xl border border-line grid gap-3"
                  style={{
                    gridTemplateColumns: sheetCount === 6 ? 'repeat(2, 1fr)' : sheetCount === 12 ? 'repeat(3, 1fr)' : 'repeat(4, 1fr)',
                  }}
                >
                  {Array.from({ length: sheetCount }).map((_, idx) => (
                    <div
                      key={idx}
                      className="border border-dashed border-line-strong rounded-lg p-2.5 flex flex-col items-center justify-center gap-1.5"
                      style={{ background: customization.background }}
                    >
                      <QRCode
                        value={value || 'https://qr-generator.cloud'}
                        size={sheetCount === 24 ? 54 : sheetCount === 12 ? 72 : 96}
                        fgColor={customization.foreground}
                        bgColor="transparent"
                        level="H"
                      />
                      {stickerLabel && (
                        <span
                          className="text-[9px] font-bold tracking-wider uppercase truncate max-w-full"
                          style={{ color: customization.foreground }}
                        >
                          {stickerLabel}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

function QrCodePreview({ value, customization, activeTab, onSave, isSaving, savedQrId, savedShortId }) {
  const qrRef = useRef(null);
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);
  const [copiedSvg, setCopiedSvg] = useState(false);
  const [downloadFormat, setDownloadFormat] = useState(null);
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const [downloadedTab, setDownloadedTab] = useState(null);
  const showDynamicPrompt = downloadedTab === activeTab && LINK_TABS.includes(activeTab) && !isProUser(user);

  const downloadFile = (dataUrl, extension) => {
    const link = document.createElement('a');
    link.download = `qr-gen-${activeTab || 'qrcode'}.${extension}`;
    link.href = dataUrl;
    link.click();
  };

  const handleDownloadPNG = async () => {
    if (!qrRef.current || !value) return;
    setDownloadFormat('png');
    try {
      const dataUrl = await (await import('html-to-image')).toPng(qrRef.current, { cacheBust: true, pixelRatio: 4 });
      downloadFile(dataUrl, 'png');
      setDownloadedTab(activeTab);
    } catch (err) {
      console.error('Failed to download PNG', err);
    } finally {
      setDownloadFormat(null);
    }
  };

  const handleDownloadSVG = async () => {
    if (!qrRef.current || !value) return;
    setDownloadFormat('svg');
    try {
      const dataUrl = await (await import('html-to-image')).toSvg(qrRef.current, { cacheBust: true });
      downloadFile(dataUrl, 'svg');
      setDownloadedTab(activeTab);
    } catch (err) {
      console.error('Failed to download SVG', err);
    } finally {
      setDownloadFormat(null);
    }
  };

  const handleCopySvgMarkup = async () => {
    if (!qrRef.current || !value) return;
    const svgEl = qrRef.current.querySelector('svg');
    if (svgEl) {
      await navigator.clipboard.writeText(svgEl.outerHTML);
      setCopiedSvg(true);
      setTimeout(() => setCopiedSvg(false), 1800);
    }
  };

  const handleDownloadMultiResolution = async () => {
    if (!qrRef.current || !value) return;
    setDownloadFormat('zip');
    try {
      const { default: JSZip } = await import('jszip');
      const zip = new JSZip();
      const resolutions = [256, 512, 1024, 2048];

      for (const size of resolutions) {
        const dataUrl = await (await import('html-to-image')).toPng(qrRef.current, {
          width: size,
          height: size,
          cacheBust: true,
          pixelRatio: 2,
        });
        const base64Data = dataUrl.split(',')[1];
        zip.file(`qrcode_${size}x${size}.png`, base64Data, { base64: true });
      }

      const dataUrl = await (await import('html-to-image')).toSvg(qrRef.current, { cacheBust: true });
      // toSvg returns a URL-encoded data URL ("data:image/svg+xml;charset=utf-8,%3Csvg…"),
      // not base64, so atob() threw and the ZIP never downloaded.
      const [header, payload] = dataUrl.split(',');
      const svg = header.includes(';base64') ? atob(payload) : decodeURIComponent(payload);
      zip.file('qrcode.svg', svg);

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(zipBlob);
      const link = document.createElement('a');
      link.download = `qr-gen-${activeTab || 'bundle'}.zip`;
      link.href = url;
      link.click();
      URL.revokeObjectURL(url);
      setDownloadedTab(activeTab);
    } catch (err) {
      console.error('Error generating bundle:', err);
    } finally {
      setDownloadFormat(null);
    }
  };

  const handleCopyShareLink = async () => {
    let qrId = savedQrId;
    if (!qrId) {
      const savedQR = await onSave();
      if (savedQR) {
        qrId = savedShortId || savedQR.short_id || savedQR.id;
      } else {
        return;
      }
    } else {
      qrId = savedShortId || savedQrId;
    }
    const shareUrl = `${window.location.origin}/qr/${qrId}`;
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const hasFrame = Boolean(customization.frameText && customization.frameText.trim() !== '');

  return (
    <div className="bg-surface border border-line rounded-2xl overflow-hidden shadow-xs">
      <div className="px-5 py-4 border-b border-line flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-fg ">Live Preview</h3>
          <p className="text-xs text-fg-muted ">Real-time vector render</p>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success/10 border border-success/20 text-[11px] font-medium text-success ">
          <ShieldCheck size={12} />
          Level H
        </span>
      </div>

      <div className="p-5 flex flex-col items-center gap-4">
        <div className="w-full py-6 px-4 rounded-xl bg-subtle/70 border border-line bg-dots flex items-center justify-center">
          <div
            ref={qrRef}
            className="relative flex flex-col items-center justify-center transition-all duration-200 shadow-sm"
            style={{
              width: 204,
              minHeight: hasFrame ? 228 : 204,
              background: customization.background,
              padding: hasFrame ? '16px 16px 10px' : '16px',
              borderRadius: customization.cornerStyle === 'rounded' ? 14 : 4,
            }}
          >
            {value ? (
              <DynamicStyledQr
                value={value}
                size={hasFrame ? 164 : 172}
                customization={customization}
              />
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 py-8">
                <ScanLine size={64} className="text-black/20" aria-hidden="true" />
                <span className="text-[13px] font-medium text-[#5f5f66]">Enter content to see your QR code</span>
              </div>
            )}

            {value && customization.logoDataURL && (
              <div
                style={{
                  position: 'absolute',
                  top: hasFrame ? '44%' : '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  padding: 4,
                  background: customization.background,
                  borderRadius: 8,
                }}
              >
                <img
                  src={customization.logoDataURL}
                  alt="Logo"
                  className="w-9 h-9 object-contain rounded"
                />
              </div>
            )}

            {value && hasFrame && (
              <div className="w-full pt-2.5 text-center">
                <p
                  className="m-0 font-bold text-xs tracking-widest uppercase truncate"
                  style={{ color: customization.foreground }}
                >
                  {customization.frameText}
                </p>
              </div>
            )}
          </div>
        </div>

        <ScannabilityIndicator value={value} customization={customization} />

        <div className="w-full space-y-2.5">
          <button
            type="button"
            onClick={handleDownloadPNG}
            disabled={!value || downloadFormat === 'png'}
            className="btn-primary w-full py-3 text-sm"
          >
            <Download size={16} />
            {downloadFormat === 'png' ? 'Exporting PNG...' : 'Download PNG'}
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleDownloadSVG}
              disabled={!value || downloadFormat === 'svg'}
              className="btn-secondary py-2.5 text-xs"
            >
              <Download size={14} />
              {downloadFormat === 'svg' ? 'Exporting...' : 'Export SVG'}
            </button>
            <button
              type="button"
              onClick={handleDownloadMultiResolution}
              disabled={!value || downloadFormat === 'zip'}
              className="btn-secondary py-2.5 text-xs"
            >
              <Package size={14} />
              {downloadFormat === 'zip' ? 'Zipping...' : 'All Sizes ZIP'}
            </button>
          </div>

          {showDynamicPrompt && (
            <div role="status" className="relative rounded-xl border border-line bg-canvas p-4 pr-11">
              <p className="text-[13px] font-semibold text-fg">Printing this? Make it editable</p>
              <p className="mt-1 text-xs leading-relaxed text-fg-muted">
                With a dynamic code, a changed link never means a reprint.
              </p>
              <Link
                to="/generator/dynamic-qr-generator"
                className="mt-2 inline-block text-xs font-semibold text-brand-ink hover:underline"
              >
                Get 5 free dynamic codes
              </Link>
              <button
                type="button"
                onClick={() => setDownloadedTab(null)}
                aria-label="Dismiss"
                className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center rounded-lg text-fg-subtle hover:text-fg"
              >
                <X size={14} />
              </button>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setCardModalOpen(true)}
              disabled={!value}
              className="btn-secondary py-2.5 text-xs"
            >
              <Printer size={14} />
              Print Studio
            </button>
            <button
              type="button"
              onClick={handleCopySvgMarkup}
              disabled={!value}
              className="btn-secondary py-2.5 text-xs"
            >
              {copiedSvg ? <Check size={14} className="text-success " /> : <Code2 size={14} />}
              {copiedSvg ? 'Copied SVG' : 'Copy SVG'}
            </button>
          </div>

          {user ? (
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={onSave}
                disabled={isSaving || !!savedQrId || !value}
                className="btn-ghost bg-canvas border border-line py-2 text-xs rounded-[10px]"
              >
                <Save size={13} />
                {savedQrId ? 'Saved' : isSaving ? 'Saving...' : 'Save QR'}
              </button>
              <button
                type="button"
                onClick={handleCopyShareLink}
                disabled={isSaving || !value}
                className="btn-ghost bg-canvas border border-line py-2 text-xs rounded-[10px]"
              >
                {copied ? <Check size={13} className="text-success " /> : <Share2 size={13} />}
                {copied ? 'Copied Link' : 'Share Link'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={openQrScanner}
                className="btn-ghost bg-canvas border border-line py-2 text-xs rounded-[10px]"
              >
                <ScanLine size={13} />
                Test Scan
              </button>
              <Link
                to="/dashboard"
                className="btn-ghost bg-canvas border border-line py-2 text-xs rounded-[10px]"
              >
                <BarChart3 size={13} />
                Analytics
              </Link>
            </div>
          )}
        </div>
      </div>

      <PrintableCardModal
        isOpen={cardModalOpen}
        onClose={() => setCardModalOpen(false)}
        value={value}
        customization={customization}
      />
    </div>
  );
}

export default QrCodePreview;
