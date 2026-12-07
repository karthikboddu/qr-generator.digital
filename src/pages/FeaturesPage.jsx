import React from 'react';
import Seo from '../components/Seo';
import FeaturesSection from '../components/landing/FeaturesSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import PrintSizeCalculator from '../components/PrintSizeCalculator';
import CtaSection from '../components/landing/CtaSection';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

function FeaturesPage() {
  return (
    <>
      <Seo
        title="Features | QR Gen"
        description="Explore the capabilities of QR Gen: custom colors, logo embedding, high-resolution SVG/PNG export, dynamic QR redirects, and real-time analytics."
        path="/features"
      />
      <div className="bg-[#FAFAFA] dark:bg-[#09090B]">
        <section className="pt-16 pb-12 border-b border-[#E4E4E7] dark:border-white/[0.08]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fadeInUp">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">
              Platform Capabilities
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
              Everything you need to build and track QR campaigns
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#52525B] dark:text-[#A1A1AA] max-w-2xl mx-auto leading-relaxed">
              From client-side static vector generation to editable dynamic redirects and scan analytics, built with startup-grade speed and reliability.
            </p>
            <div className="mt-8 flex justify-center gap-3">
              <Link to="/#generator" className="btn-primary px-6 py-3">
                Open QR Studio
                <ArrowRight size={16} />
              </Link>
              <Link to="/pricing" className="btn-secondary px-6 py-3">
                View Pricing
              </Link>
            </div>
          </div>
        </section>

        <FeaturesSection />
        <HowItWorksSection />
        <section className="py-16 border-b border-[#E4E4E7] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#09090B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <PrintSizeCalculator />
          </div>
        </section>
        <CtaSection />
      </div>
    </>
  );
}

export default FeaturesPage;
