import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, X } from 'lucide-react';
import { Container } from '../ui';
import Accordion from '../Accordion';

/**
 * Long-form, type-specific guide for generator pages. FAQ structured data is
 * emitted inline so it is present in the pre-rendered HTML.
 */
function GuideSection({ guide }) {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <section className="border-t border-line py-20 sm:py-24" aria-labelledby="guide-title">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-4">Guide</p>
            <h2 id="guide-title" className="text-display-md text-balance">{guide.title}</h2>
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-fg-muted">
              {guide.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <h3 className="mt-12 text-[19px] font-semibold tracking-[-0.01em]">Step by step</h3>
            <ol className="mt-5 space-y-4">
              {guide.steps.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-line bg-surface font-mono text-[12px] text-fg-muted">
                    {i + 1}
                  </span>
                  <span className="text-[15px] leading-relaxed text-fg">{step}</span>
                </li>
              ))}
            </ol>

            <h3 className="mt-12 text-[19px] font-semibold tracking-[-0.01em]">Print and placement tips</h3>
            <ul className="mt-5 space-y-3">
              {guide.tips.map((tip) => (
                <li key={tip} className="flex gap-3 text-[15px] leading-relaxed text-fg-muted">
                  <Check size={16} className="mt-1 shrink-0 text-success" strokeWidth={2.5} aria-hidden="true" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="text-[15px] font-semibold">Where it works best</h3>
              <ul className="mt-4 divide-y divide-line">
                {guide.useCases.map((u) => (
                  <li key={u} className="py-2.5 text-[15px] text-fg-muted first:pt-0 last:pb-0">{u}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="text-[15px] font-semibold">Common mistakes</h3>
              <ul className="mt-4 space-y-3">
                {guide.mistakes.map((m) => (
                  <li key={m} className="flex gap-3 text-[15px] leading-relaxed text-fg-muted">
                    <X size={16} className="mt-1 shrink-0 text-danger" strokeWidth={2.5} aria-hidden="true" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            {guide.related && (
              <Link
                to={guide.related.to}
                className="group block rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong"
              >
                <span className="text-[13px] text-fg-muted">Read next</span>
                <span className="mt-1.5 flex items-start justify-between gap-4 text-[15px] font-semibold">
                  {guide.related.title}
                  <ArrowRight size={16} className="mt-1 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            )}
          </aside>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
          <h3 className="text-[19px] font-semibold tracking-[-0.01em] lg:col-span-4">Frequently asked questions</h3>
          <div className="border-t border-line lg:col-span-8">
            {guide.faqs.map((f) => (
              <Accordion key={f.question} question={f.question} answer={f.answer} />
            ))}
          </div>
        </div>
      </Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />
    </section>
  );
}

export default GuideSection;
