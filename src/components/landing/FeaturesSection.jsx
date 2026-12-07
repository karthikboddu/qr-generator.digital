import React from 'react';
import { Link } from 'react-router-dom';
import {
  Palette,
  Image,
  Maximize2,
  BarChart3,
  Zap,
  ScanLine,
  ArrowRight,
  Wifi,
  CreditCard,
  Utensils,
  Heart,
  Star,
  Package,
} from 'lucide-react';
import { openQrScanner } from '../QrScannerModal';

const features = [
  {
    icon: Palette,
    title: 'Custom Colors',
    description:
      'Match your brand identity with precise foreground, background, and corner geometry controls plus live contrast verification.',
  },
  {
    icon: Image,
    title: 'Logo Embedding',
    description:
      'Upload PNG, SVG, or JPG brand marks directly into the center of your QR code using Level-H error correction.',
  },
  {
    icon: Maximize2,
    title: 'High Resolution Export',
    description:
      'Download crisp print-ready PNG files up to 2048px, scalable SVG vectors, or multi-size ZIP bundles in one click.',
  },
  {
    icon: BarChart3,
    title: 'QR Analytics',
    description:
      'Track total scans, device breakdown, browser mix, and campaign performance with editable dynamic redirects.',
  },
  {
    icon: Zap,
    title: 'Instant Download',
    description:
      'Render and export directly in your browser in milliseconds with zero queues, watermarks, or forced signups.',
  },
  {
    icon: ScanLine,
    title: 'Mobile Scanner',
    description:
      'Verify every QR code before sending to print using our built-in camera and image upload scanner.',
    actionLabel: 'Open scanner',
    onAction: openQrScanner,
  },
];

const quickTools = [
  { icon: Wifi, label: 'Wi-Fi QR', to: '/generator/wifi-qr-generator' },
  { icon: CreditCard, label: 'UPI Payment', to: '/generator/upi-qr-generator' },
  { icon: Utensils, label: 'PDF Menu', to: '/generator/menu-qr-code-generator' },
  { icon: Heart, label: 'Wedding RSVP', to: '/wedding-rsvp-qr-code-generator' },
  { icon: Star, label: 'Google Review', to: '/generator/google-review-qr-code-generator' },
  { icon: Package, label: 'Bulk CSV', to: '/bulk' },
];

function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-24 border-b border-[#E4E4E7] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium uppercase tracking-widest text-[#71717A] mb-3">
            Platform Features
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
            Built for precision, speed, and brand control
          </h2>
          <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
            Everything required to design, verify, and track production QR codes across print, packaging, and digital campaigns.
          </p>
        </div>

        {/* 6 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] hover:border-[#D4D4D8] dark:hover:border-white/[0.16] rounded-[20px] p-7 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between shadow-card"
              >
                <div>
                  <div className="w-11 h-11 rounded-[12px] bg-[#F4F4F5] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-white/[0.08] flex items-center justify-center text-[#52525B] dark:text-[#A1A1AA] group-hover:text-[#09090B] dark:group-hover:text-[#FAFAFA] transition-colors mb-6">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-[#09090B] dark:text-[#FAFAFA] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {item.actionLabel && (
                  <button
                    type="button"
                    onClick={item.onAction}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#09090B] dark:text-[#FAFAFA] hover:text-[#2563EB] dark:hover:text-[#A1A1AA] transition-colors w-fit"
                  >
                    {item.actionLabel}
                    <ArrowRight size={13} />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Analytics + Specialized Generators Strip */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-7 flex flex-col justify-between shadow-card">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#059669] dark:text-[#10B981] mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#059669] dark:bg-[#10B981]" />
                  Dynamic Redirects &amp; Telemetry
                </span>
                <h3 className="font-display font-semibold text-xl text-[#09090B] dark:text-[#FAFAFA]">
                  Update destinations without reprinting
                </h3>
                <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-1">
                  Monitor real-time scan activity, device distribution, and campaign links from your dashboard.
                </p>
              </div>
              <Link
                to="/generator/dynamic-qr-generator"
                className="btn-secondary text-xs py-2 px-3.5 shrink-0"
              >
                Create Dynamic QR
                <ArrowRight size={13} />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-5">
              <div className="bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-xl p-4">
                <p className="text-xs text-[#71717A]">Total Scans</p>
                <p className="text-xl sm:text-2xl font-display font-bold text-[#09090B] dark:text-[#FAFAFA] mt-1">12,840</p>
              </div>
              <div className="bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-xl p-4">
                <p className="text-xs text-[#71717A]">Unique Users</p>
                <p className="text-xl sm:text-2xl font-display font-bold text-[#09090B] dark:text-[#FAFAFA] mt-1">8,412</p>
              </div>
              <div className="bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-xl p-4">
                <p className="text-xs text-[#71717A]">Mobile Share</p>
                <p className="text-xl sm:text-2xl font-display font-bold text-[#059669] dark:text-[#10B981] mt-1">78.4%</p>
              </div>
            </div>

            <div className="bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-xl p-4 h-24 flex items-end gap-2">
              {[38, 52, 44, 68, 60, 84, 56, 92, 74, 64, 88, 79].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm bg-[#D4D4D8] hover:bg-[#09090B] dark:bg-[#3F3F46] dark:hover:bg-[#FAFAFA] transition-colors"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-7 flex flex-col justify-between shadow-card">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#71717A] mb-2">
                Specialized Workflows
              </p>
              <h3 className="font-display font-semibold text-xl text-[#09090B] dark:text-[#FAFAFA] mb-2">
                Dedicated QR Generators
              </h3>
              <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mb-6">
                Jump straight into pre-configured formats for menus, payments, events, or CSV batches.
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                {quickTools.map(({ icon: Icon, label, to }) => (
                  <Link
                    key={label}
                    to={to}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] hover:border-[#D4D4D8] dark:hover:border-white/[0.18] text-sm font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-all"
                  >
                    <Icon size={15} className="shrink-0" />
                    <span className="truncate">{label}</span>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/templates"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#09090B] dark:text-[#FAFAFA] hover:text-[#2563EB] dark:hover:text-[#A1A1AA] transition-colors"
            >
              Browse all templates
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
