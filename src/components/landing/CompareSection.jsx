import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Minus, ArrowRight } from 'lucide-react';
import { Section, SectionHeader } from '../ui';

const ROWS = [
  { label: 'Keeps working without our service', static: true, dynamic: false, note: 'Dynamic codes rely on the short link staying active' },
  { label: 'Edit the destination after printing', static: false, dynamic: true },
  { label: 'Scan counts and device breakdown', static: false, dynamic: true },
  { label: 'Custom colours, shapes and logo', static: true, dynamic: true },
  { label: 'SVG, PNG and print exports', static: true, dynamic: true },
  { label: 'No account needed', static: true, dynamic: false },
];

function Mark({ on, label }) {
  return on ? (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-fg text-canvas">
      <Check size={13} strokeWidth={3} aria-hidden="true" />
      <span className="sr-only">{label}: yes</span>
    </span>
  ) : (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-line text-fg-subtle">
      <Minus size={13} aria-hidden="true" />
      <span className="sr-only">{label}: no</span>
    </span>
  );
}

function CompareSection() {
  return (
    <Section id="static-vs-dynamic">
      <SectionHeader
        eyebrow="Static vs dynamic"
        title="Not sure which one you need?"
        description="Use static for anything that won't change. Choose dynamic when the link might change, or when you want to know how many people scanned."
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <table className="w-full text-left text-[15px]">
          <caption className="sr-only">Comparison of static and dynamic QR codes</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="w-1/2 px-5 py-5 font-normal text-fg-subtle sm:px-7">
                <span className="sr-only">Feature</span>
              </th>
              <th scope="col" className="px-3 py-5 text-center sm:px-6">
                <span className="block text-[15px] font-semibold">Static</span>
                <span className="mt-0.5 block text-[13px] font-normal text-fg-muted">Free, no account</span>
              </th>
              <th scope="col" className="bg-subtle/60 px-3 py-5 text-center sm:px-6">
                <span className="block text-[15px] font-semibold">Dynamic</span>
                <span className="mt-0.5 block text-[13px] font-normal text-fg-muted">5 free, then Pro</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {ROWS.map((row) => (
              <tr key={row.label}>
                <th scope="row" className="px-5 py-4 font-normal text-fg sm:px-7">
                  {row.label}
                  {row.note && <span className="mt-0.5 block text-[13px] text-fg-muted">{row.note}</span>}
                </th>
                <td className="px-3 py-4 text-center sm:px-6">
                  <Mark on={row.static} label="Static" />
                </td>
                <td className="bg-subtle/60 px-3 py-4 text-center sm:px-6">
                  <Mark on={row.dynamic} label="Dynamic" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-col gap-3 border-t border-line px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p className="text-sm text-fg-muted">Every plan includes unlimited static QR codes.</p>
          <div className="flex flex-wrap gap-2">
            <Link to="/pricing" className="btn-secondary btn-sm">See pricing</Link>
            <Link to="/generator/dynamic-qr-generator" className="btn-primary btn-sm">
              Create a dynamic QR
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default CompareSection;
