import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';
import Seo from '../components/Seo';
import { useAuth } from '../context/AuthContext';
import { isProUser } from '../lib/plans';
import { Container, PageHero, Section, cn } from '../components/ui';
import CompareSection from '../components/landing/CompareSection';
import FaqSection from '../components/landing/FaqSection';
import CtaSection from '../components/landing/CtaSection';

const PLANS = [
  {
    id: 'free',
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'For individuals, creators and small print runs.',
    features: [
      'Unlimited static QR codes',
      '5 editable dynamic QR codes',
      'Custom colours and logo',
      'High-resolution PNG and SVG export',
      'Basic scan analytics',
    ],
    cta: 'Start for free',
    to: '/#generator',
    highlighted: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$19',
    period: 'per month',
    description: 'For growing teams, agencies and marketing campaigns.',
    features: [
      'Everything in Starter',
      'Unlimited dynamic QR codes',
      'Full scan analytics and CSV export',
      'Device and location routing rules',
      'Bulk CSV generation',
      'Lead capture and password-protected QR codes',
    ],
    cta: 'Talk to us about Pro',
    to: '/contact',
    highlighted: true,
  },
];

const PROMISES = [
  {
    title: 'Static codes never expire',
    body: 'Static codes store your content in the pattern itself. They keep working whether or not you have an account, or ever use QR Gen again.',
  },
  {
    title: 'No watermarks, ever',
    body: 'Free downloads are full resolution with no branding added to your code.',
  },
  {
    title: 'No sign-up wall',
    body: 'Create and download static codes without an account. Sign up only when you want to save or track codes.',
  },
];

const PRICING_FAQS = [
  {
    question: 'Do I need an account for the free plan?',
    answer: 'No. You can create and download static QR codes without signing up. An account is only needed to save codes and create dynamic links.',
  },
  {
    question: 'How do I upgrade to Pro?',
    answer: 'Send us a message from the contact page and we will set up Pro on your account.',
  },
  {
    question: 'Can I use the QR codes commercially?',
    answer: 'Yes. QR codes created on any plan can be used on products, packaging, menus and marketing materials.',
  },
  {
    question: 'Do static QR codes ever stop working?',
    answer: 'No. Static codes store their content in the pattern itself, so they keep working regardless of your plan.',
  },
];

function PricingPage() {
  const { user } = useAuth();
  const currentPlan = user ? (isProUser(user) ? 'pro' : 'free') : null;
  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'QR Gen',
    description: 'QR code generator with dynamic QR codes, scan analytics and bulk generation.',
    brand: { '@type': 'Brand', name: 'QR Gen' },
    offers: PLANS.map((plan) => ({
      '@type': 'Offer',
      name: plan.name,
      price: plan.price.replace('$', ''),
      priceCurrency: 'USD',
      url: 'https://qr-generator.cloud/pricing',
    })),
  };

  return (
    <>
      <Seo
        title="Pricing — Free QR Codes, Pro for Teams | QR Gen"
        description="Static QR codes are free forever. Pro adds unlimited dynamic QR codes, full scan analytics and bulk generation for $19 per month."
        path="/pricing"
        jsonLd={productJsonLd}
      />

      <PageHero
        eyebrow="Pricing"
        title="Free to start. Simple when you grow."
        description="Static QR codes are free forever. Upgrade when you need editable links, analytics and bulk tools."
      />

      <section className="pb-20 sm:pb-24">
        <Container>
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
            {PLANS.map((plan) => (
              <article
                key={plan.name}
                className={cn(
                  'relative flex flex-col rounded-2xl border bg-surface p-7 sm:p-8',
                  plan.highlighted ? 'border-fg shadow-float' : 'border-line'
                )}
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">{plan.name}</h2>
                  {plan.highlighted && <span className="badge badge-brand">Most popular</span>}
                </div>
                <p className="mt-2 text-[15px] text-fg-muted">{plan.description}</p>

                <p className="mt-8 flex items-baseline gap-2">
                  <span className="text-5xl font-semibold tracking-[-0.04em]">{plan.price}</span>
                  <span className="text-sm text-fg-subtle">{plan.period}</span>
                </p>

                {currentPlan === plan.id ? (
                  <Link to="/dashboard" className="btn-secondary btn-lg mt-8 w-full">
                    Your current plan
                    <ArrowRight size={16} />
                  </Link>
                ) : (
                  <Link
                    to={plan.to}
                    className={cn('mt-8 w-full', plan.highlighted ? 'btn-primary btn-lg' : 'btn-secondary btn-lg')}
                  >
                    {plan.id === 'pro' && currentPlan === 'free' ? 'Upgrade to Pro' : plan.cta}
                    <ArrowRight size={16} />
                  </Link>
                )}

                <ul className="mt-8 space-y-3 border-t border-line pt-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-[15px]">
                      <Check size={16} className="mt-0.5 shrink-0 text-fg" strokeWidth={2.5} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-fg-subtle">
            Need volume pricing or an API?{' '}
            <Link to="/contact" className="font-medium text-fg underline-offset-4 hover:underline">
              Get in touch
            </Link>
            .
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">Our promise</p>
            <h2 className="text-display-md text-balance">No bait and switch.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-fg-muted">
              Some QR generators make a "free" code, then break it until you pay. We don't work that way.
            </p>
          </div>
          <dl className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
            {PROMISES.map((p) => (
              <div key={p.title} className="border-t border-line pt-5">
                <dt className="flex items-center gap-2 text-[16px] font-semibold">
                  <ShieldCheck size={16} className="text-success" aria-hidden="true" />
                  {p.title}
                </dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-fg-muted">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <CompareSection />
      <FaqSection items={PRICING_FAQS} />
      <CtaSection />
    </>
  );
}

export default PricingPage;
