import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';
import Seo from '../components/Seo';
import { useAuth } from '../context/AuthContext';
import { isProUser, PRO_PRICING } from '../lib/plans';
import { startProCheckout } from '../lib/razorpay';
import { Container, PageHero, Section, cn } from '../components/ui';
import CompareSection from '../components/landing/CompareSection';
import FaqSection from '../components/landing/FaqSection';
import CtaSection from '../components/landing/CtaSection';

const PLANS = [
  {
    id: 'free',
    name: 'Starter',
    price: '₹0',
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
    price: PRO_PRICING.monthly.label,
    period: PRO_PRICING.monthly.period,
    description: 'For growing teams, agencies and marketing campaigns.',
    features: [
      'Everything in Starter',
      'Unlimited dynamic QR codes',
      'Full scan analytics and CSV export',
      'Device and location routing rules',
      'Bulk CSV generation',
      'Lead capture and password-protected QR codes',
    ],
    cta: 'Upgrade to Pro',
    to: '/pricing',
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
    answer: 'Sign in, choose monthly or yearly on this page and pay with UPI, card, net banking or a wallet through Razorpay. Pro turns on as soon as the payment goes through.',
  },
  {
    question: 'Does Pro renew automatically?',
    answer: 'No. You pay for one month or one year at a time, and we never charge you again without asking. When Pro ends, your account moves to the Free plan and nothing is deleted.',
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
  const { user, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const currentPlan = user ? (isProUser(user) ? 'pro' : 'free') : null;
  const [period, setPeriod] = useState('monthly');
  const [paying, setPaying] = useState(false);
  const [payMessage, setPayMessage] = useState(null); // { kind: 'success' | 'error', text }
  const proPrice = PRO_PRICING[period];

  const handleUpgrade = async () => {
    setPayMessage(null);
    if (!user) {
      navigate('/login', { state: { from: '/pricing' } });
      return;
    }
    setPaying(true);
    try {
      const result = await startProCheckout({ period, user });
      if (result) {
        await refreshProfile();
        const until = result.plan_expires_at
          ? ` until ${new Date(result.plan_expires_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}`
          : '';
        setPayMessage({ kind: 'success', text: `Payment received. You're on Pro${until}.` });
      }
    } catch (err) {
      setPayMessage({ kind: 'error', text: err.message });
    } finally {
      setPaying(false);
    }
  };
  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'QR Gen',
    description: 'QR code generator with dynamic QR codes, scan analytics and bulk generation.',
    image: ['https://qr-generator.cloud/og-image.png', 'https://qr-generator.cloud/web-app-manifest-512x512.png'],
    brand: { '@type': 'Brand', name: 'QR Gen' },
    offers: PLANS.map((plan) => ({
      '@type': 'Offer',
      name: plan.name,
      price: plan.id === 'pro' ? String(PRO_PRICING.monthly.amount / 100) : '0',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: 'https://qr-generator.cloud/pricing',
    })),
  };

  return (
    <>
      <Seo
        title="Pricing — Free QR Codes, Pro for Teams | QR Gen"
        description="Static QR codes are free forever. Pro adds unlimited dynamic QR codes, full scan analytics and bulk generation from ₹499 a month, paid with UPI or card."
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

                {plan.id === 'pro' && (
                  <div className="mt-6 inline-flex rounded-lg border border-line bg-subtle p-0.5 text-[13px]" role="group" aria-label="Billing period">
                    {['monthly', 'yearly'].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPeriod(p)}
                        aria-pressed={period === p}
                        className={cn('rounded-md px-3 py-1 font-medium transition-colors', period === p ? 'bg-surface text-fg shadow-xs' : 'text-fg-muted hover:text-fg')}
                      >
                        {p === 'monthly' ? 'Monthly' : 'Yearly · 2 months free'}
                      </button>
                    ))}
                  </div>
                )}

                <p className={cn('flex items-baseline gap-2', plan.id === 'pro' ? 'mt-4' : 'mt-8')}>
                  <span className="text-5xl font-semibold tracking-[-0.04em]">{plan.id === 'pro' ? proPrice.label : plan.price}</span>
                  <span className="text-sm text-fg-subtle">{plan.id === 'pro' ? proPrice.period : plan.period}</span>
                </p>
                {plan.id === 'pro' && <p className="mt-1 text-[13px] text-fg-subtle">{proPrice.note}</p>}

                {plan.id === 'pro' ? (
                  <>
                    <button
                      type="button"
                      onClick={handleUpgrade}
                      disabled={paying}
                      className={cn('mt-8 w-full', currentPlan === 'pro' ? 'btn-secondary btn-lg' : 'btn-primary btn-lg')}
                    >
                      {paying ? 'Opening payment…' : currentPlan === 'pro' ? `Extend Pro by a ${period === 'yearly' ? 'year' : 'month'}` : 'Upgrade to Pro'}
                      {!paying && <ArrowRight size={16} />}
                    </button>
                    {currentPlan === 'pro' && <p className="mt-2 text-center text-[13px] text-fg-muted">You're on Pro.</p>}
                    {payMessage && (
                      <p
                        role={payMessage.kind === 'error' ? 'alert' : 'status'}
                        className={cn('mt-3 rounded-lg border px-3 py-2 text-[13px]', payMessage.kind === 'error' ? 'border-danger/30 bg-danger/10 text-danger' : 'border-success/30 bg-success/10 text-success')}
                      >
                        {payMessage.text}
                      </p>
                    )}
                    <p className="mt-3 text-center text-[12px] text-fg-subtle">Secure payment by Razorpay · UPI, cards, net banking, wallets</p>
                  </>
                ) : currentPlan === plan.id ? (
                  <Link to="/dashboard" className="btn-secondary btn-lg mt-8 w-full">
                    Your current plan
                    <ArrowRight size={16} />
                  </Link>
                ) : (
                  <Link
                    to={plan.to}
                    className={cn('mt-8 w-full', plan.highlighted ? 'btn-primary btn-lg' : 'btn-secondary btn-lg')}
                  >
                    {plan.cta}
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
