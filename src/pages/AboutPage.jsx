import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import { Container, PageHero, Section } from '../components/ui';
import CtaSection from '../components/landing/CtaSection';

const PRINCIPLES = [
  {
    title: 'Free where it should be',
    description: 'Static QR codes are free, high-resolution and watermark-free. You only pay for things that cost us to run, like dynamic links and analytics.',
  },
  {
    title: 'Fast by default',
    description: 'Codes render in your browser as you type, and downloads start immediately. No queues, no email gates.',
  },
  {
    title: 'Private by design',
    description: 'Static QR content and uploaded logos stay on your device. Nothing is stored unless you sign in and choose to save it.',
  },
  {
    title: 'Built for print',
    description: 'Level H error correction, vector exports and a readability check, so the code that leaves your screen is the code that scans.',
  },
];

function AboutPage() {
  return (
    <>
      <Seo
        title="About QR Gen — A Faster, Privacy-First QR Code Generator"
        description="QR Gen is a privacy-first QR code generator for creators and businesses. Free static codes, dynamic links and print-ready exports."
        path="/about"
      />

      <PageHero
        eyebrow="About"
        title="A QR code generator that respects your time."
        description="Most QR tools hide basic exports behind paywalls or fill the screen with ads. We built QR Gen to be the opposite: fast, honest and good enough to put on your packaging."
      />

      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">What we believe</p>
            <h2 className="text-display-md text-balance">Four principles behind every feature.</h2>
          </div>
          <dl className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {PRINCIPLES.map((item, i) => (
              <div key={item.title} className="border-t border-line pt-5">
                <dt className="flex items-baseline gap-3 text-[17px] font-semibold tracking-[-0.01em]">
                  <span className="font-mono text-[12px] font-normal text-fg-subtle">0{i + 1}</span>
                  {item.title}
                </dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-fg-muted">{item.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section>
        <Container size="narrow" className="px-0 sm:px-0 lg:px-0">
          <h2 className="text-display-md">Who uses QR Gen</h2>
          <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-fg-muted">
            <p>
              Restaurants putting menus on every table. Shops taking UPI payments at the counter. Couples collecting RSVPs
              from printed invitations. Marketing teams who need to change a campaign link after ten thousand flyers have
              already been printed.
            </p>
            <p>
              Whatever the job, the workflow is the same: add your content, make it look right, check it scans, and export
              the file you need.
            </p>
          </div>
          <Link to="/contact" className="tap-target mt-8 inline-flex items-center gap-1.5 text-[15px] font-medium text-fg hover:text-brand">
            Talk to us <ArrowRight size={15} />
          </Link>
        </Container>
      </Section>

      <CtaSection />
    </>
  );
}

export default AboutPage;
