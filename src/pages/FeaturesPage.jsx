import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import { PageHero, Section, SectionHeader } from '../components/ui';
import FeaturesSection from '../components/landing/FeaturesSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import SeoDirectorySection from '../components/landing/SeoDirectorySection';
import CompareSection from '../components/landing/CompareSection';
import PrintSizeCalculator from '../components/PrintSizeCalculator';
import CtaSection from '../components/landing/CtaSection';

function FeaturesPage() {
  return (
    <>
      <Seo
        title="Features — Logo QR Codes, Dynamic Links & Analytics | QR Gen"
        description="Custom colours, logo embedding, SVG and PNG export, dynamic QR codes with scan analytics, bulk CSV generation and a built-in scanner."
        path="/features"
      />

      <PageHero
        eyebrow="Features"
        title="Everything you need to design, print and track QR codes."
        description="From a quick Wi-Fi code to thousands of tracked labels, every tool is built for print quality and real-world scanning."
      >
        <Link to="/#generator" className="btn-primary btn-lg">
          Open the studio
          <ArrowRight size={16} />
        </Link>
        <Link to="/pricing" className="btn-secondary btn-lg">
          See pricing
        </Link>
      </PageHero>

      <FeaturesSection />
      <HowItWorksSection />

      <Section id="print-size">
        <SectionHeader
          eyebrow="Print size"
          title="How big should your QR code be?"
          description="A good rule of thumb is a minimum size of one tenth of the scanning distance. Enter your distance to get a recommended size."
        />
        <PrintSizeCalculator />
      </Section>

      <CompareSection />
      <SeoDirectorySection />
      <CtaSection />
    </>
  );
}

export default FeaturesPage;
