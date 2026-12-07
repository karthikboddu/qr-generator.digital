import React from 'react';
import { ArrowRight, ScanLine } from 'lucide-react';
import { openQrScanner } from '../QrScannerModal';

function CtaSection() {
  const scrollToGenerator = () => {
    const el = document.getElementById('generator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="py-20 lg:py-24 bg-[#FAFAFA] dark:bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-[#09090B] dark:bg-[#111113] border border-[#09090B] dark:border-white/[0.08] rounded-[20px] px-6 py-14 sm:px-12 sm:py-16 text-center overflow-hidden shadow-card">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#FAFAFA] tracking-tight">
              Generate Your First QR Code Now
            </h2>
            <p className="text-base text-[#A1A1AA] leading-relaxed">
              Create unlimited static QR codes for free with instant SVG and PNG downloads—or upgrade anytime for dynamic redirects and scan analytics.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={scrollToGenerator}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[12px] bg-[#FAFAFA] hover:bg-[#E4E4E7] text-[#09090B] text-sm font-semibold transition-all duration-150"
              >
                Start Free
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={openQrScanner}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[12px] bg-[#18181B] hover:bg-[#27272A] border border-white/[0.1] hover:border-white/[0.2] text-[#FAFAFA] text-sm font-medium transition-all duration-150"
              >
                <ScanLine size={16} className="text-[#A1A1AA]" />
                Scan QR
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaSection;
