import React from 'react';
import { FileEdit, SlidersHorizontal, Download } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: FileEdit,
    title: 'Enter content',
    description:
      'Select your QR format—URL, Wi-Fi, vCard, UPI, or Dynamic link—and enter your destination details.',
  },
  {
    number: '02',
    icon: SlidersHorizontal,
    title: 'Customize QR',
    description:
      'Set foreground and background colors, pick corner geometry, add frame text, and embed your brand logo.',
  },
  {
    number: '03',
    icon: Download,
    title: 'Download & Share',
    description:
      'Export print-ready PNG, SVG, or multi-resolution ZIP files, or save dynamic links to track scans.',
  },
];

function HowItWorksSection() {
  return (
    <section className="py-20 lg:py-24 border-b border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-medium uppercase tracking-widest text-[#71717A] mb-3">
            Workflow
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
            From link to print-ready QR in 3 steps
          </h2>
          <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A1AA]">
            No complex setup. Generate, style, and verify your QR codes in under a minute.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            className="hidden md:block absolute top-11 left-[16%] right-[16%] h-px bg-[#E4E4E7] dark:bg-white/[0.08] z-0"
            aria-hidden="true"
          />

          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative z-10 bg-[#FAFAFA] dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-7 text-left shadow-card"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-[12px] bg-white dark:bg-[#18181B] border border-[#E4E4E7] dark:border-white/[0.08] flex items-center justify-center text-[#09090B] dark:text-[#FAFAFA]">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#71717A]">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-lg text-[#09090B] dark:text-[#FAFAFA] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;
