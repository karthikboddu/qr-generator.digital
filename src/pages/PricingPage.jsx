import React from 'react';
import Seo from '../components/Seo';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Starter',
    badge: 'Free Forever',
    price: '$0',
    period: '/month',
    description: 'Ideal for individuals, creators, and small print runs.',
    features: [
      'Unlimited static QR codes',
      '5 editable dynamic QR codes',
      'Custom colors & logo embedding',
      'High-resolution PNG & SVG export',
      'Basic scan analytics',
    ],
    cta: 'Start Free',
    to: '/#generator',
    highlighted: false,
  },
  {
    name: 'Pro',
    badge: 'Most Popular',
    price: '$19',
    period: '/month',
    description: 'Built for growing teams, agencies, and marketing campaigns.',
    features: [
      'Unlimited dynamic QR codes',
      'Full scan analytics & CSV export',
      'Device & geo routing rules',
      'Bulk CSV batch generation',
      'Lead-capture & password-gated QR',
    ],
    cta: 'Upgrade to Pro',
    to: '/register',
    highlighted: true,
  },
];

function PricingPage() {
  return (
    <>
      <Seo
        title="Pricing Plans | QR Gen"
        description="Simple, transparent pricing for creators and businesses. Start generating custom static and dynamic QR codes for free."
        path="/pricing"
      />
      <div className="bg-[#FAFAFA] dark:bg-[#09090B] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto animate-fadeInUp">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">
              Transparent Pricing
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
              Simple pricing for every stage
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
              Generate unlimited static QR codes at no cost, or unlock unlimited dynamic redirects and team analytics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-white dark:bg-[#111113] rounded-[20px] p-8 sm:p-10 flex flex-col justify-between transition-all ${
                  plan.highlighted
                    ? 'border border-[#09090B] dark:border-white/30 shadow-card'
                    : 'border border-[#E4E4E7] dark:border-white/[0.08]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display font-bold text-2xl text-[#09090B] dark:text-[#FAFAFA]">{plan.name}</h2>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        plan.highlighted
                          ? 'bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B]'
                          : 'bg-[#F4F4F5] dark:bg-[#18181B] text-[#52525B] dark:text-[#A1A1AA] border border-[#E4E4E7] dark:border-white/[0.08]'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mb-6">{plan.description}</p>

                  <div className="flex items-baseline gap-1 mb-8 pb-8 border-b border-[#E4E4E7] dark:border-white/[0.08]">
                    <span className="font-display font-bold text-5xl text-[#09090B] dark:text-[#FAFAFA]">{plan.price}</span>
                    <span className="text-sm text-[#71717A]">{plan.period}</span>
                  </div>

                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                        <Check
                          size={16}
                          className={plan.highlighted ? 'text-[#09090B] dark:text-[#FAFAFA] shrink-0' : 'text-[#10B981] shrink-0'}
                        />
                        <span className="text-[#09090B] dark:text-[#FAFAFA]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={plan.to}
                  className={plan.highlighted ? 'btn-primary w-full py-3' : 'btn-secondary w-full py-3'}
                >
                  {plan.cta}
                  <ArrowRight size={15} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default PricingPage;
