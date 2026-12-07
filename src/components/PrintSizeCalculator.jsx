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
    <div className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-6 sm:p-8 shadow-card">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F4F4F5] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-white/[0.08] flex items-center justify-center text-[#09090B] dark:text-[#FAFAFA] shrink-0">
            <Ruler size={18} />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-[#09090B] dark:text-[#FAFAFA]">
              QR Print Size &amp; Distance Calculator
            </h2>
            <p className="text-sm text-[#52525B] dark:text-[#A1A1AA]">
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
                  ? 'bg-[#09090B] text-white border-[#09090B] dark:bg-[#FAFAFA] dark:text-[#09090B] dark:border-[#FAFAFA]'
                  : 'bg-[#FAFAFA] text-[#52525B] border-[#E4E4E7] hover:text-[#09090B] dark:bg-[#09090B] dark:text-[#A1A1AA] dark:border-white/[0.08] dark:hover:text-[#FAFAFA]'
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
            <span className="text-[#52525B] dark:text-[#A1A1AA]">Expected Scanning Distance</span>
            <span className="font-mono font-semibold text-[#09090B] dark:text-[#FAFAFA]">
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
            className="w-full accent-[#09090B] dark:accent-[#FAFAFA] cursor-pointer"
            aria-label="Scanning distance in centimeters"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-xl p-4">
            <p className="text-xs text-[#71717A]">Minimum Print Width</p>
            <p className="font-display font-bold text-2xl text-[#09090B] dark:text-[#FAFAFA] mt-1">
              {minQrCm} cm <span className="text-sm font-normal text-[#71717A]">({minQrIn} in)</span>
            </p>
          </div>
          <div className="bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-xl p-4">
            <p className="text-xs text-[#71717A]">Minimum Quiet Zone</p>
            <p className="font-display font-bold text-2xl text-[#09090B] dark:text-[#FAFAFA] mt-1">
              {quietZoneMm} mm
            </p>
          </div>
          <div className="bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-xl p-4">
            <p className="text-xs text-[#71717A]">Recommended Export</p>
            <p className="font-display font-bold text-lg text-[#059669] dark:text-[#10B981] mt-1.5">
              {recommendedExport}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PrintSizeCalculator;
