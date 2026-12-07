import React, { useState } from 'react';
import QRCode from 'react-qr-code';
import { ArrowRight, CheckCircle2, ScanLine, ShieldCheck, Smartphone, Wifi, Globe, CreditCard, User } from 'lucide-react';
import { openQrScanner } from '../QrScannerModal';

const HERO_PRESETS = [
  {
    id: 'url',
    label: 'Website',
    icon: Globe,
    value: 'https://qr-generator.digital',
    domain: 'qr-generator.digital',
    title: 'Product Launch Page',
    fg: '#09090B',
    tag: 'HTTPS • Dynamic',
  },
  {
    id: 'wifi',
    label: 'Wi-Fi',
    icon: Wifi,
    value: 'WIFI:T:WPA;S:Studio_Guest;P:welcome2026;;',
    domain: 'Studio_Guest',
    title: 'Instant Guest Wi-Fi',
    fg: '#09090B',
    tag: 'WPA2 • Auto-Join',
  },
  {
    id: 'vcard',
    label: 'vCard',
    icon: User,
    value: 'BEGIN:VCARD\nVERSION:3.0\nFN:Alex Rivera\nTEL:+14155550192\nEMAIL:alex@acme.io\nEND:VCARD',
    domain: 'Alex Rivera • Product Lead',
    title: 'Digital Contact Card',
    fg: '#18181B',
    tag: 'vCard 3.0',
  },
  {
    id: 'upi',
    label: 'Payment',
    icon: CreditCard,
    value: 'upi://pay?pa=studio@okaxis&pn=QR%20Studio&cu=INR',
    domain: 'studio@okaxis',
    title: 'Instant Checkout QR',
    fg: '#09090B',
    tag: 'Verified Payee',
  },
];

function HeroSection({ customHeading, customDescription }) {
  const [selectedPreset, setSelectedPreset] = useState(HERO_PRESETS[0]);

  const scrollToGenerator = () => {
    const el = document.getElementById('generator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative border-b border-[#E4E4E7] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#09090B] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-8 animate-fadeInUp">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#059669] dark:bg-[#10B981]" />
              <span>Instant QR Studio • Dynamic &amp; Static</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[56px] tracking-[-0.03em] leading-[1.06] text-[#09090B] dark:text-[#FAFAFA]">
                {customHeading || 'Create Beautiful QR Codes in Seconds'}
              </h1>
              <p className="text-base sm:text-lg text-[#52525B] dark:text-[#A1A1AA] leading-relaxed max-w-xl">
                {customDescription ||
                  'Generate crisp, custom-branded QR codes with embedded logos, live scan analytics, and instant high-resolution SVG or PNG exports.'}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToGenerator}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[12px] bg-[#09090B] hover:bg-[#27272A] dark:bg-[#FAFAFA] dark:hover:bg-[#E4E4E7] text-white dark:text-[#09090B] text-sm font-semibold transition-all duration-150 shadow-sm"
              >
                Generate QR
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={openQrScanner}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[12px] bg-white hover:bg-[#F4F4F5] dark:bg-[#111113] dark:hover:bg-[#18181B] border border-[#E4E4E7] dark:border-white/[0.08] text-[#09090B] dark:text-[#FAFAFA] text-sm font-medium transition-all duration-150 shadow-sm"
              >
                <ScanLine size={16} className="text-[#52525B] dark:text-[#A1A1AA]" />
                Scan QR
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-[#52525B] dark:text-[#A1A1AA]">
              {['Free', 'No Signup', 'Instant Download'].map((item) => (
                <div key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#059669] dark:text-[#10B981] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Product Showcase */}
          <div className="lg:col-span-6">
            <div className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-5 sm:p-6 shadow-card">
              {/* Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#E4E4E7] dark:border-white/[0.08]">
                <div className="flex items-center gap-1.5">
                  {HERO_PRESETS.map((preset) => {
                    const Icon = preset.icon;
                    const active = selectedPreset.id === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setSelectedPreset(preset)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          active
                            ? 'bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B]'
                            : 'bg-[#F4F4F5] text-[#52525B] hover:text-[#09090B] dark:bg-[#09090B] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] border border-[#E4E4E7] dark:border-white/[0.08]'
                        }`}
                      >
                        <Icon size={13} />
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#059669] dark:text-[#10B981]">
                  <ShieldCheck size={14} />
                  99% Scannable
                </span>
              </div>

              {/* Dual Preview Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
                {/* Realistic QR Card */}
                <div className="sm:col-span-7 bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[16px] p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-medium text-[#71717A] uppercase tracking-wider">
                      Print Ready Export
                    </span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-white dark:bg-[#18181B] text-[#52525B] dark:text-[#A1A1AA] border border-[#E4E4E7] dark:border-white/[0.08]">
                      SVG • 2048px
                    </span>
                  </div>

                  <div className="flex items-center justify-center py-3">
                    <div className="bg-white p-4 rounded-2xl border border-[#E4E4E7] dark:border-transparent shadow-sm">
                      <QRCode
                        value={selectedPreset.value}
                        size={156}
                        fgColor={selectedPreset.fg}
                        bgColor="#FFFFFF"
                        level="H"
                      />
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-[#E4E4E7] dark:border-white/[0.08] flex items-center justify-between text-xs">
                    <span className="text-[#09090B] dark:text-[#FAFAFA] font-medium truncate pr-2">
                      {selectedPreset.title}
                    </span>
                    <span className="text-[#71717A] shrink-0">Level H</span>
                  </div>
                </div>

                {/* Mobile Mockup Preview */}
                <div className="sm:col-span-5 bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[16px] p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[10px] text-[#71717A] pb-3 border-b border-[#E4E4E7] dark:border-white/[0.06]">
                    <span>9:41</span>
                    <div className="w-12 h-3 rounded-full bg-[#E4E4E7] dark:bg-[#18181B]" />
                    <span className="inline-flex items-center gap-1">
                      <Smartphone size={11} />
                      iOS
                    </span>
                  </div>

                  <div className="my-4 space-y-3">
                    <div className="w-9 h-9 rounded-xl bg-white dark:bg-[#18181B] border border-[#E4E4E7] dark:border-white/[0.08] flex items-center justify-center text-[#09090B] dark:text-[#FAFAFA]">
                      <selectedPreset.icon size={17} />
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-[#71717A] uppercase tracking-wider">
                        {selectedPreset.tag}
                      </p>
                      <h3 className="text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA] mt-0.5">
                        {selectedPreset.title}
                      </h3>
                      <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] mt-1 truncate font-mono">
                        {selectedPreset.domain}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={scrollToGenerator}
                    className="w-full py-2 px-3 rounded-lg bg-white hover:bg-[#F4F4F5] dark:bg-[#18181B] dark:hover:bg-[#27272A] border border-[#E4E4E7] dark:border-white/[0.08] text-xs font-medium text-[#09090B] dark:text-[#FAFAFA] transition-colors shadow-sm"
                  >
                    Customize This Type
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
