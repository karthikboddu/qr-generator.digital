import React from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'react-qr-code';
import { ArrowRight } from 'lucide-react';
import { Container } from '../ui';

function CtaSection() {
  const scrollToGenerator = () => {
    const el = document.getElementById('generator');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else window.location.assign('/#generator');
  };

  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-[#0B0B0C] px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16 dark:border dark:border-line dark:bg-surface">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="text-display-lg text-balance text-white">Your next QR code is one link away.</h2>
              <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/60">
                Free for static codes, forever. No account, no watermark. Upgrade only when you need dynamic links and analytics.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={scrollToGenerator}
                  className="btn btn-lg bg-white text-[#0B0B0C] hover:bg-white/90"
                >
                  Create a QR code
                  <ArrowRight size={16} />
                </button>
                <Link
                  to="/pricing"
                  className="btn btn-lg border border-white/15 text-white hover:border-white/30 hover:bg-white/[0.06]"
                >
                  View pricing
                </Link>
              </div>
            </div>
            <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
              <figure className="flex flex-col items-center gap-3">
                <div className="rounded-2xl bg-white p-4">
                  <QRCode value="https://qr-generator.cloud" size={132} level="M" fgColor="#0B0B0C" aria-hidden="true" />
                </div>
                <figcaption className="font-mono text-[12px] text-white/50">Scan to open on your phone</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default CtaSection;
