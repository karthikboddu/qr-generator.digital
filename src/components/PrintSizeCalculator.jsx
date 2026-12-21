import React, { useState } from 'react';
import { Ruler } from 'lucide-react';

const PRESETS = [
  { label: 'Business Card', cm: 25 },
  { label: 'Table Menu', cm: 45 },
  { label: 'Poster / Flyer', cm: 120 },
  { label: 'Storefront', cm: 250 },
];

function PrintSizeCalculator() {
  const [distanceCm, setDistanceCm] = useState(45);

  const minQrCm = Math.max(2, +(distanceCm / 10).toFixed(1));
  const minQrIn = +(minQrCm / 2.54).toFixed(2);
  const quietZoneMm = Math.max(2, +(minQrCm * 1.2).toFixed(1));
  const recommendedExport = minQrCm >= 12 ? 'SVG Vector' : minQrCm >= 5 ? '1024px+ PNG / SVG' : '512px+ PNG';

  return (
    <div className="bg-surface border border-line rounded-[20px] p-6 sm:p-8 shadow-card">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-subtle border border-line flex items-center justify-center text-fg shrink-0">
            <Ruler size={18} />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-fg ">
              QR Print Size &amp; Distance Calculator
            </h2>
            <p className="text-sm text-fg-muted ">
              Calculate the minimum scannable print width using the 10:1 distance ratio.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setDistanceCm(p.cm)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                distanceCm === p.cm
                  ? 'bg-fg text-canvas border-fg '
                  : 'bg-canvas text-fg-muted border-line hover:text-fg '
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-fg-muted ">Expected Scanning Distance</span>
            <span className="font-mono font-semibold text-fg ">
              {distanceCm} cm ({(distanceCm / 100).toFixed(2)} m)
            </span>
          </div>
          <input
            type="range"
            min={20}
            max={500}
            step={5}
            value={distanceCm}
            onChange={(e) => setDistanceCm(Number(e.target.value))}
            className="h-6 w-full cursor-pointer accent-[#09090B] dark:accent-[#FAFAFA]"
            aria-label="Scanning distance in centimeters"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-canvas border border-line rounded-xl p-4">
            <p className="text-xs text-fg-subtle">Minimum Print Width</p>
            <p className="font-display font-bold text-2xl text-fg mt-1">
              {minQrCm} cm <span className="text-sm font-normal text-fg-subtle">({minQrIn} in)</span>
            </p>
          </div>
          <div className="bg-canvas border border-line rounded-xl p-4">
            <p className="text-xs text-fg-subtle">Minimum Quiet Zone</p>
            <p className="font-display font-bold text-2xl text-fg mt-1">
              {quietZoneMm} mm
            </p>
          </div>
          <div className="bg-canvas border border-line rounded-xl p-4">
            <p className="text-xs text-fg-subtle">Recommended Export</p>
            <p className="font-display font-bold text-lg text-success mt-1.5">
              {recommendedExport}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PrintSizeCalculator;
