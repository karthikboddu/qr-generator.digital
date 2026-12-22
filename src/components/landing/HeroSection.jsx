import React, { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'react-qr-code';
import { ArrowRight, Check, Link2, ScanLine } from 'lucide-react';
import { Container } from '../ui';
import { openQrScanner } from '../../lib/qrScannerEvents';

const SWATCHES = [
  { name: 'Ink', fg: '#0B0B0C', bg: '#FFFFFF' },
  { name: 'Cobalt', fg: '#2338B8', bg: '#FFFFFF' },
  { name: 'Forest', fg: '#14532D', bg: '#F6F7F2' },
  { name: 'Wine', fg: '#6B1D2F', bg: '#FBF7F4' },
];

const FACTS = ['No sign-up', 'No watermark', 'Static codes never expire'];

function normaliseUrl(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  return /^[a-z][a-z0-9+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

/**
 * Landing hero. The input is live: typing updates the preview on the right,
 * and submitting hands the URL to the studio below via `onCreate`.
 *
 * On type-specific generator pages pass `customHeading` / `customDescription`
 * (and `customEyebrow` to keep the page's keyword above a benefit headline);
 * the input is hidden there because the studio is already set to that type.
 */
function HeroSection({ customHeading, customEyebrow, customDescription, onCreate }) {
  const inputId = useId();
  const [url, setUrl] = useState('');
  const [swatch, setSwatch] = useState(SWATCHES[0]);
  const isHome = !customHeading;

  const previewValue = useMemo(() => normaliseUrl(url) || 'https://qr-generator.cloud', [url]);
  const displayUrl = previewValue.replace(/^https?:\/\//, '').replace(/\/$/, '');

  const handleSubmit = (event) => {
    event.preventDefault();
    onCreate?.(normaliseUrl(url));
  };

  const scrollToStudio = () => {
    document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative overflow-hidden">
      <Container className="grid grid-cols-1 items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-24">
        {/* Copy + input */}
        <div className="lg:col-span-7 animate-fadeInUp">
          {isHome && (
            <Link
              to="/generator/dynamic-qr-generator"
              className="group mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1 pl-1 pr-3 text-[13px] text-fg-muted shadow-xs transition-colors hover:border-line-strong hover:text-fg"
            >
              <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[12px] font-medium text-brand-ink">New</span>
              Dynamic QR codes with scan analytics
              <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          )}

          <h1 className="text-display-xl text-balance">
            {isHome ? (
              <>
                <span className="eyebrow mb-5 block normal-case tracking-[0.02em] text-[13px]">Free QR code generator</span>
                Branded QR codes, <span className="text-fg-subtle">ready to print in seconds.</span>
              </>
            ) : (
              <>
                {customEyebrow && (
                  <span className="eyebrow mb-5 block normal-case tracking-[0.02em] text-[13px]">{customEyebrow}</span>
                )}
                {customHeading}
              </>
            )}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted text-pretty">
            {customDescription ||
              'Add your logo and colours, check that it scans, and export print-ready SVG or PNG. Switch to a dynamic code when you need to edit the link after printing.'}
          </p>

          {isHome ? (
            <form onSubmit={handleSubmit} className="mt-9 max-w-xl" role="search" aria-label="Create a QR code">
              <label htmlFor={inputId} className="sr-only">
                Website URL
              </label>
              <div className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-2 shadow-soft transition-[border-color,box-shadow] focus-within:border-brand focus-within:shadow-[0_0_0_4px_rgb(var(--brand)/0.12)] sm:flex-row sm:items-center">
                <div className="flex flex-1 items-center gap-2.5 px-3">
                  <Link2 size={18} className="shrink-0 text-fg-subtle" aria-hidden="true" />
                  <input
                    id={inputId}
                    type="text"
                    inputMode="url"
                    autoComplete="url"
                    spellCheck={false}
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Paste a link, e.g. yourstore.com/menu"
                    className="h-11 w-full bg-transparent text-[15px] text-fg outline-none placeholder:text-fg-subtle focus-visible:outline-none"
                  />
                </div>
                <button type="submit" className="btn-primary btn-lg w-full sm:w-auto">
                  Create QR code
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>
          ) : (
            <div className="mt-9 flex flex-wrap gap-3">
              <button type="button" onClick={scrollToStudio} className="btn-primary btn-lg">
                Start designing
                <ArrowRight size={16} />
              </button>
              <button type="button" onClick={openQrScanner} className="btn-secondary btn-lg">
                <ScanLine size={16} />
                Scan a QR code
              </button>
            </div>
          )}

          <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-fg-muted">
            {FACTS.map((fact) => (
              <li key={fact} className="inline-flex items-center gap-1.5">
                <Check size={14} className="text-success" strokeWidth={2.5} aria-hidden="true" />
                {fact}
              </li>
            ))}
          </ul>
        </div>

        {/* Product shot: the live preview, set on a printed card */}
        <div className="lg:col-span-5 animate-fadeInUp [animation-delay:120ms]">
          <div className="relative mx-auto max-w-[440px] rounded-3xl border border-line bg-subtle/60 p-6 sm:p-8">
            <div className="bg-dots pointer-events-none absolute inset-0 rounded-3xl opacity-70" aria-hidden="true" />

            {/* Printed card */}
            <figure
              className="relative mx-auto w-full max-w-[300px] rounded-2xl border border-black/[0.06] p-6 shadow-float transition-colors duration-300"
              style={{ backgroundColor: swatch.bg }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-[0.14em]" style={{ color: swatch.fg }}>
                  Scan me
                </span>
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: swatch.fg }} />
              </div>
              <div className="mt-5 flex justify-center">
                <QRCode
                  value={previewValue}
                  size={196}
                  fgColor={swatch.fg}
                  bgColor={swatch.bg}
                  level="H"
                  title={`QR code for ${displayUrl}`}
                  style={{ width: '100%', height: 'auto', maxWidth: 196 }}
                />
              </div>
              <figcaption className="mt-5 border-t pt-4" style={{ borderColor: `${swatch.fg}1f` }}>
                <p className="truncate font-mono text-[12px]" style={{ color: swatch.fg }} title={previewValue}>
                  {displayUrl}
                </p>
              </figcaption>
            </figure>

            {/* Controls strip */}
            <div className="relative mt-6 flex items-center justify-between gap-3 rounded-xl border border-line bg-surface px-3 py-2.5 shadow-xs">
              <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Preview colour">
                {SWATCHES.map((item) => {
                  const active = item.name === swatch.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      aria-label={item.name}
                      title={item.name}
                      onClick={() => setSwatch(item)}
                      className={`h-6 w-6 rounded-full border transition-[box-shadow,transform] duration-150 hover:scale-110 ${
                        active ? 'border-transparent shadow-[0_0_0_2px_rgb(var(--surface)),0_0_0_3.5px_rgb(var(--fg))]' : 'border-black/10'
                      }`}
                      style={{ backgroundColor: item.fg }}
                    />
                  );
                })}
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-fg-subtle">
                <span className="rounded border border-line px-1.5 py-0.5">SVG</span>
                <span className="rounded border border-line px-1.5 py-0.5">ECC H</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default HeroSection;
