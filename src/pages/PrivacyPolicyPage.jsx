import React from 'react';
import Seo from '../components/Seo';
import { ShieldCheck, Lock, FileText, BarChart3 } from 'lucide-react';

function PrivacyPolicyPage() {
  return (
    <>
      <Seo
        title="Privacy Policy | QR Gen"
        description="Read the QR Gen privacy policy to understand how QR code data, uploaded logos, analytics, and local storage are handled."
        path="/privacy-policy"
      />

      <div className="bg-[#FAFAFA] dark:bg-[#09090B] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto animate-fadeInUp">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#10B981] mb-3">
              Privacy First
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
              Privacy Policy
            </h1>
            <p className="mt-3 text-sm text-[#71717A]">Last updated: April 23, 2026</p>
          </div>

          <div className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-7 sm:p-10 space-y-8 shadow-card">
            <section className="space-y-3">
              <div className="flex items-center gap-2.5">
                <Lock size={18} className="text-[#09090B] dark:text-[#FAFAFA]" />
                <h2 className="font-display font-semibold text-xl text-[#09090B] dark:text-[#FAFAFA]">1. Our Commitment</h2>
              </div>
              <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                At QR Gen, we are committed to protecting your privacy. Our core principle is straightforward: <strong className="text-[#09090B] dark:text-[#FAFAFA]">your data belongs to you</strong>.
              </p>
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheck size={18} className="text-[#10B981]" />
                <h2 className="font-display font-semibold text-xl text-[#09090B] dark:text-[#FAFAFA]">2. Data Collection &amp; Local Processing</h2>
              </div>
              <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                <strong className="text-[#09090B] dark:text-[#FAFAFA]">We do not collect, store, or transmit static QR payloads.</strong> All static QR rendering happens client-side inside your browser. Information you enter for URLs, Wi-Fi, contacts, or payments stays on your device unless you explicitly save a dynamic QR code to your account.
              </p>
              <div className="p-5 rounded-xl bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08]">
                <h3 className="text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA] mb-1.5">2.1 Uploaded Logos</h3>
                <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                  Logos uploaded for center embedding are processed directly in your browser using FileReader and Canvas APIs and are never uploaded to third-party servers.
                </p>
              </div>
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2.5">
                <BarChart3 size={18} className="text-[#71717A]" />
                <h2 className="font-display font-semibold text-xl text-[#09090B] dark:text-[#FAFAFA]">3. Website &amp; Dynamic Scan Analytics</h2>
              </div>
              <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                We collect aggregated usage metrics to keep the platform reliable. When you create an authenticated Dynamic QR code, scan counts and anonymous device/browser metadata are stored solely to power your analytics dashboard.
              </p>
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2.5">
                <FileText size={18} className="text-[#09090B] dark:text-[#FAFAFA]" />
                <h2 className="font-display font-semibold text-xl text-[#09090B] dark:text-[#FAFAFA]">4. Cookies &amp; Local Storage</h2>
              </div>
              <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                We do not use advertising or third-party tracking cookies. Essential session storage is used only to keep signed-in users authenticated.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}

export default PrivacyPolicyPage;
