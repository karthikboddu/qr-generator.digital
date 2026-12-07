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

      <div className="bg-canvas py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto animate-fadeInUp">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-success mb-3">
              Privacy First
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-fg tracking-tight">
              Privacy Policy
            </h1>
            <p className="mt-3 text-sm text-fg-subtle">Last updated: April 23, 2026</p>
          </div>

          <div className="bg-surface border border-line rounded-[20px] p-7 sm:p-10 space-y-8 shadow-card">
            <section className="space-y-3">
              <div className="flex items-center gap-2.5">
                <Lock size={18} className="text-fg " />
                <h2 className="font-display font-semibold text-xl text-fg ">1. Our Commitment</h2>
              </div>
              <p className="text-sm sm:text-base text-fg-muted leading-relaxed">
                At QR Gen, we are committed to protecting your privacy. Our core principle is straightforward: <strong className="text-fg ">your data belongs to you</strong>.
              </p>
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheck size={18} className="text-success" />
                <h2 className="font-display font-semibold text-xl text-fg ">2. Data Collection &amp; Local Processing</h2>
              </div>
              <p className="text-sm sm:text-base text-fg-muted leading-relaxed">
                <strong className="text-fg ">We do not collect, store, or transmit static QR payloads.</strong> All static QR rendering happens client-side inside your browser. Information you enter for URLs, Wi-Fi, contacts, or payments stays on your device unless you explicitly save a dynamic QR code to your account.
              </p>
              <div className="p-5 rounded-xl bg-canvas border border-line ">
                <h3 className="text-sm font-semibold text-fg mb-1.5">2.1 Uploaded Logos</h3>
                <p className="text-xs sm:text-sm text-fg-muted leading-relaxed">
                  Logos uploaded for center embedding are processed directly in your browser using FileReader and Canvas APIs and are never uploaded to third-party servers.
                </p>
              </div>
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2.5">
                <BarChart3 size={18} className="text-fg-subtle" />
                <h2 className="font-display font-semibold text-xl text-fg ">3. Website &amp; Dynamic Scan Analytics</h2>
              </div>
              <p className="text-sm sm:text-base text-fg-muted leading-relaxed">
                We collect aggregated usage metrics to keep the platform reliable. When you create an authenticated Dynamic QR code, scan counts and anonymous device/browser metadata are stored solely to power your analytics dashboard.
              </p>
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2.5">
                <FileText size={18} className="text-fg " />
                <h2 className="font-display font-semibold text-xl text-fg ">4. Cookies &amp; Local Storage</h2>
              </div>
              <p className="text-sm sm:text-base text-fg-muted leading-relaxed">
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
