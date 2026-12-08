import React, { useMemo, useState } from 'react';
import QRCode from 'qrcode';
import JSZip from 'jszip';
import { AlertCircle, Check, Download, FileText, Upload } from 'lucide-react';
import Seo from '../components/Seo';
import { useAuth } from '../context/AuthContext';
import { isProUser } from '../lib/plans';
import { UpgradeNotice } from '../components/PlanGate';

const sampleCsv = `name,url
Cafe menu,https://example.com/menu
Instagram profile,https://instagram.com/yourbrand
UPI payment,upi://pay?pa=yourname@upi&pn=Your%20Brand`;

function parseCsvLine(line) {
  const cells = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    const next = line[i + 1];

    if (char === '"' && inQuotes && next === '"') {
      cell += '"';
      i += 1;
    } else if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      cells.push(cell.trim());
      cell = '';
    } else {
      cell += char;
    }
  }

  cells.push(cell.trim());
  return cells;
}

function parseCsv(csvText) {
  const lines = csvText.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  if (lines.length === 0) return [];

  const headers = parseCsvLine(lines[0]).map((header) => header.toLowerCase());
  const hasHeader = headers.includes('url') || headers.includes('link');
  const nameIndex = hasHeader ? Math.max(headers.indexOf('name'), headers.indexOf('title')) : 0;
  const urlIndex = hasHeader ? Math.max(headers.indexOf('url'), headers.indexOf('link')) : 1;
  const dataLines = hasHeader ? lines.slice(1) : lines;

  return dataLines
    .map((line, index) => {
      const cells = parseCsvLine(line);
      const name = cells[nameIndex >= 0 ? nameIndex : 0] || `QR-${index + 1}`;
      const url = cells[urlIndex >= 0 ? urlIndex : 1] || cells[0] || '';
      return {
        name: name.replace(/[^\w.-]+/g, '-').replace(/^-+|-+$/g, '') || `QR-${index + 1}`,
        value: url.trim(),
      };
    })
    .filter((row) => row.value);
}

function BulkQRGenerator() {
  const { user } = useAuth();
  const isPro = isProUser(user);
  const [csvText, setCsvText] = useState(sampleCsv);
  const [foreground, setForeground] = useState('#09090B');
  const [background, setBackground] = useState('#FFFFFF');
  const [size, setSize] = useState(1024);
  const [generating, setGenerating] = useState(false);
  const [message, setMessage] = useState('');

  const rows = useMemo(() => parseCsv(csvText), [csvText]);

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setCsvText(text);
  };

  const downloadZip = async () => {
    if (!isPro) return;
    if (rows.length === 0) {
      setMessage('Add at least one CSV row with a name and URL.');
      return;
    }

    setGenerating(true);
    setMessage('');

    try {
      const zip = new JSZip();
      const manifest = [];

      for (const row of rows) {
        const dataUrl = await QRCode.toDataURL(row.value, {
          width: Number(size),
          margin: 2,
          errorCorrectionLevel: 'H',
          color: {
            dark: foreground,
            light: background,
          },
        });

        const base64 = dataUrl.split(',')[1];
        zip.file(`${row.name || 'qr-code'}.png`, base64, { base64: true });
        manifest.push({ file: `${row.name || 'qr-code'}.png`, value: row.value });
      }

      zip.file('manifest.json', JSON.stringify(manifest, null, 2));
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'bulk-qr-codes.zip';
      link.click();
      URL.revokeObjectURL(url);
      setMessage(`Generated ${rows.length} QR codes successfully.`);
    } catch (err) {
      console.error(err);
      setMessage('Could not generate the ZIP. Please check your CSV data.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <>
      <Seo
        title="Bulk QR Code Generator | QR Gen"
        description="Upload CSV data and generate hundreds of high-resolution QR codes in a single ZIP archive."
        path="/bulk"
      />
      <main className="bg-canvas py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-8 animate-fadeInUp">
          {/* Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-9 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-fg-subtle">
                Batch Export
              </p>
              <h1 className="font-display font-bold text-3xl sm:text-5xl text-fg tracking-tight">
                Bulk QR Generator for campaigns and inventory
              </h1>
              <p className="text-base text-fg-muted max-w-2xl leading-relaxed">
                Upload a CSV file or paste rows below, configure print resolution and colors, and export all QR codes with a manifest in one ZIP.
              </p>
            </div>

            <div className="lg:col-span-3 bg-surface border border-line rounded-[20px] p-6 flex flex-col items-center justify-center text-center">
              <FileText size={22} className="text-fg-subtle mb-2" />
              <span className="font-display font-bold text-4xl text-fg ">{rows.length}</span>
              <span className="text-xs text-fg-muted mt-1">QR rows detected</span>
            </div>
          </div>

          {/* Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 bg-surface border border-line rounded-[20px] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display font-semibold text-lg text-fg ">1. CSV Input</h2>
                  <p className="text-xs text-fg-muted mt-0.5">
                    Include columns named <code className="text-fg ">name</code> and <code className="text-fg ">url</code>.
                  </p>
                </div>
                <label className="btn-secondary text-xs px-3.5 py-2 cursor-pointer">
                  <Upload size={14} />
                  Upload CSV
                  <input type="file" accept=".csv,text/csv" onChange={handleFile} className="hidden" />
                </label>
              </div>
              <textarea
                className="dark-textarea min-h-[320px] font-mono text-xs"
                value={csvText}
                onChange={(e) => setCsvText(e.target.value)}
                spellCheck={false}
              />
            </div>

            <div className="lg:col-span-4 bg-surface border border-line rounded-[20px] p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div>
                  <h2 className="font-display font-semibold text-lg text-fg ">2. Export Settings</h2>
                  <p className="text-xs text-fg-muted mt-0.5">Keep high contrast for print.</p>
                </div>

                <div>
                  <label className="form-label">Foreground Color</label>
                  <input
                    type="color"
                    value={foreground}
                    onChange={(e) => setForeground(e.target.value)}
                    className="w-full h-11 rounded-xl bg-canvas border border-line p-1 cursor-pointer"
                  />
                </div>

                <div>
                  <label className="form-label">Background Color</label>
                  <input
                    type="color"
                    value={background}
                    onChange={(e) => setBackground(e.target.value)}
                    className="w-full h-11 rounded-xl bg-canvas border border-line p-1 cursor-pointer"
                  />
                </div>

                <div>
                  <label className="form-label">PNG Resolution</label>
                  <select className="dark-select" value={size} onChange={(e) => setSize(e.target.value)}>
                    <option value={512}>512 × 512 px</option>
                    <option value={1024}>1024 × 1024 px</option>
                    <option value={2048}>2048 × 2048 px</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                {!isPro ? (
                  <UpgradeNotice title={user ? 'Bulk export is part of Pro' : 'Bulk export is a Pro feature'}>
                    {user
                      ? 'You can preview your rows here. Upgrade to Pro to download them all as one ZIP.'
                      : 'Sign in with a Pro account to download every row as one ZIP. You can preview your rows here first.'}
                  </UpgradeNotice>
                ) : (
                <button
                  type="button"
                  onClick={downloadZip}
                  disabled={generating || rows.length === 0}
                  className="btn-primary w-full py-3 text-sm"
                >
                  <Download size={16} />
                  {generating ? 'Generating ZIP...' : `Download ${rows.length} QR Codes`}
                </button>
                )}

                {message && (
                  <div
                    className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${
                      message.includes('success')
                        ? 'bg-[#10B981]/10 border-[#10B981]/25 text-[#34D399]'
                        : 'bg-red-500/10 border-red-500/25 text-red-400'
                    }`}
                  >
                    {message.includes('success') ? <Check size={14} /> : <AlertCircle size={14} />}
                    <span>{message}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Preview Rows */}
          <div className="bg-surface border border-line rounded-[20px] p-6">
            <h2 className="font-display font-semibold text-base text-fg mb-4">Preview Rows</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {rows.slice(0, 12).map((row, index) => (
                <article
                  key={`${row.name}-${index}`}
                  className="bg-canvas border border-line rounded-xl p-4 min-w-0"
                >
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-subtle text-fg text-[11px] font-semibold mb-2">
                    {index + 1}
                  </span>
                  <strong className="block text-sm font-medium text-fg truncate">{row.name}</strong>
                  <p className="text-xs text-fg-subtle truncate mt-0.5">{row.value}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default BulkQRGenerator;
