import React from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'react-qr-code';
import { ArrowRight, ArrowDown, FileCode2, FileImage, FileText, FolderArchive, ScanLine, Check } from 'lucide-react';
import { Section, SectionHeader, Reveal, LogoMark, cn } from '../ui';
import { openQrScanner } from '../../lib/qrScannerEvents';

const BRAND_SAMPLES = [
  { fg: '#0B0B0C', bg: '#FFFFFF', label: '#0B0B0C' },
  { fg: '#2338B8', bg: '#F3F5FF', label: '#2338B8' },
  { fg: '#9A3412', bg: '#FFF7ED', label: '#9A3412' },
];

const EXPORTS = [
  { icon: FileCode2, name: 'SVG', detail: 'Vector · any size' },
  { icon: FileImage, name: 'PNG', detail: 'Up to 2048 px' },
  { icon: FileText, name: 'Print sheet', detail: 'Counter card' },
  { icon: FolderArchive, name: 'ZIP', detail: 'All sizes + SVG' },
];

function Cell({ className, eyebrow, title, description, children, footer }) {
  return (
    <Reveal
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-200 hover:border-line-strong',
        className
      )}
    >
      <div className="p-6 sm:p-7">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{title}</h3>
        <p className="mt-2 max-w-md text-[15px] leading-relaxed text-fg-muted">{description}</p>
      </div>
      <div className="mt-auto">{children}</div>
      {footer}
    </Reveal>
  );
}

/** Insets inside feature cells share one look: subtle surface, top hairline. */
function Stage({ className, children }) {
  return <div className={cn('border-t border-line bg-subtle/50 px-6 py-7 sm:px-7', className)}>{children}</div>;
}

function FeaturesSection() {
  return (
    <Section id="features">
      <SectionHeader
        eyebrow="Features"
        title="Everything a QR code needs to work in the real world."
        description="Designed for print, packaging and screens. Make it look like your brand, check it scans, and export the right file for the job."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Brand colours */}
        <Cell
          className="md:col-span-2"
          eyebrow="Brand styling"
          title="Your colours, not ours"
          description="Set foreground, background, dot shape and corner style. A live contrast check warns you before a low-contrast code goes to print."
        >
          <Stage className="flex flex-wrap items-end justify-center gap-5 sm:justify-start">
            {BRAND_SAMPLES.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-2.5">
                <div className="rounded-xl border border-black/[0.06] p-3 shadow-xs" style={{ backgroundColor: s.bg }}>
                  <QRCode value="https://qr-generator.cloud" size={92} fgColor={s.fg} bgColor={s.bg} level="M" aria-hidden="true" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-fg-subtle">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.fg }} />
                  {s.label}
                </span>
              </div>
            ))}
          </Stage>
        </Cell>

        {/* Logo */}
        <Cell
          eyebrow="Logo"
          title="Your logo in the centre"
          description="Upload a PNG, JPG or SVG. Level H error correction keeps the code readable."
        >
          <Stage className="flex justify-center">
            <div className="relative rounded-xl border border-black/[0.06] bg-white p-3 shadow-xs">
              <QRCode value="https://qr-generator.cloud/?logo" size={124} level="H" fgColor="#0B0B0C" aria-hidden="true" />
              <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg bg-white p-1 text-[#0B0B0C]">
                <LogoMark size={26} />
              </div>
            </div>
          </Stage>
        </Cell>

        {/* Exports */}
        <Cell
          eyebrow="Export"
          title="The right file for the job"
          description="Vector for print, PNG for screens, or everything at once."
        >
          <Stage className="py-4">
            <ul className="divide-y divide-line">
              {EXPORTS.map(({ icon: Icon, name, detail }) => (
                <li key={name} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="inline-flex items-center gap-2.5 font-medium">
                    <Icon size={16} className="text-fg-subtle" aria-hidden="true" />
                    {name}
                  </span>
                  <span className="font-mono text-[12px] text-fg-subtle">{detail}</span>
                </li>
              ))}
            </ul>
          </Stage>
        </Cell>

        {/* Dynamic */}
        <Cell
          className="md:col-span-2"
          eyebrow="Dynamic QR"
          title="Change the link after it's printed"
          description="Dynamic codes point to a short link you control. Update the destination at any time and see how many people scanned, with no reprint."
          footer={
            <Link
              to="/generator/dynamic-qr-generator"
              className="absolute right-6 top-6 hidden items-center gap-1 text-[13px] font-medium text-fg-muted transition-colors hover:text-fg sm:inline-flex"
            >
              Create one
              <ArrowRight size={14} />
            </Link>
          }
        >
          <Stage>
            <div className="mx-auto max-w-lg rounded-xl border border-line bg-surface shadow-xs">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <span className="font-mono text-[12px] text-fg">qr-generator.cloud/r/menu</span>
                <span className="badge badge-green">Live</span>
              </div>
              <div className="space-y-2 px-4 py-4">
                <p className="text-[12px] font-medium text-fg-subtle">Destination</p>
                <div className="flex items-center gap-2 rounded-lg border border-line bg-subtle px-3 py-2 font-mono text-[12px] text-fg-subtle line-through decoration-fg-subtle/60">
                  cafe.com/menu-summer.pdf
                </div>
                <div className="flex justify-center text-fg-subtle" aria-hidden="true">
                  <ArrowDown size={14} />
                </div>
                <div className="flex items-center justify-between gap-2 rounded-lg border border-brand/40 bg-brand-soft px-3 py-2 font-mono text-[12px] text-brand-ink">
                  cafe.com/menu-winter.pdf
                  <Check size={14} aria-hidden="true" />
                </div>
              </div>
            </div>
          </Stage>
        </Cell>

        {/* Bulk */}
        <Cell
          className="md:col-span-2"
          eyebrow="Bulk"
          title="Hundreds of codes from one spreadsheet"
          description="Upload a CSV with a name and link per row and download every code in a single ZIP, ready for labels or name badges."
          footer={
            <Link
              to="/bulk"
              className="absolute right-6 top-6 hidden items-center gap-1 text-[13px] font-medium text-fg-muted transition-colors hover:text-fg sm:inline-flex"
            >
              Try bulk
              <ArrowRight size={14} />
            </Link>
          }
        >
          <Stage className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
            <table className="w-full flex-1 overflow-hidden rounded-xl border border-line bg-surface text-left font-mono text-[12px] shadow-xs">
              <thead className="bg-subtle text-fg-subtle">
                <tr>
                  <th className="px-3 py-2 font-medium">name</th>
                  <th className="px-3 py-2 font-medium">url</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-fg-muted">
                {[
                  ['table-01', 'cafe.com/t/01'],
                  ['table-02', 'cafe.com/t/02'],
                  ['table-03', 'cafe.com/t/03'],
                ].map(([n, u]) => (
                  <tr key={n}>
                    <td className="px-3 py-2">{n}</td>
                    <td className="px-3 py-2">{u}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ArrowRight size={16} className="mx-auto shrink-0 rotate-90 text-fg-subtle sm:rotate-0" aria-hidden="true" />
            <div className="flex shrink-0 justify-center gap-2">
              {['01', '02', '03'].map((n) => (
                <div key={n} className="rounded-lg border border-black/[0.06] bg-white p-1.5 shadow-xs">
                  <QRCode value={`https://cafe.com/t/${n}`} size={52} level="L" aria-hidden="true" />
                </div>
              ))}
            </div>
          </Stage>
        </Cell>

        {/* Scanner */}
        <Cell
          eyebrow="Scanner"
          title="Test before you print"
          description="Scan with your camera or upload an image to check any QR code, yours or someone else's."
        >
          <Stage>
            <button type="button" onClick={openQrScanner} className="btn-secondary w-full">
              <ScanLine size={16} />
              Open scanner
            </button>
          </Stage>
        </Cell>
      </div>
    </Section>
  );
}

export default FeaturesSection;
