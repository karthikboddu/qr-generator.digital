import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'react-qr-code';
import { Check, Copy, ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import Accordion from '../components/Accordion';
import { Container, PageHero, Section } from '../components/ui';

const FIELDS = [
  { key: 'utm_source', label: 'Source', required: true, placeholder: 'flyer', help: 'Where the traffic comes from, e.g. flyer, menu, packaging.' },
  { key: 'utm_medium', label: 'Medium', required: true, placeholder: 'qr', help: 'The channel. Use "qr" for every printed code so you can compare them.' },
  { key: 'utm_campaign', label: 'Campaign', required: true, placeholder: 'winter-sale', help: 'The promotion or project name.' },
  { key: 'utm_content', label: 'Content', placeholder: 'table-tent', help: 'Optional. Tells apart two placements in the same campaign.' },
  { key: 'utm_term', label: 'Term', placeholder: '', help: 'Optional. Mostly used for paid search keywords.' },
];

const PRESETS = [
  { label: 'Restaurant table', values: { utm_source: 'table-tent', utm_medium: 'qr', utm_campaign: 'menu' } },
  { label: 'Product packaging', values: { utm_source: 'packaging', utm_medium: 'qr', utm_campaign: 'product-launch' } },
  { label: 'Event poster', values: { utm_source: 'poster', utm_medium: 'qr', utm_campaign: 'event' } },
];

const FAQS = [
  {
    question: 'What are UTM parameters?',
    answer:
      'UTM parameters are tags added to the end of a link. Analytics tools such as Google Analytics read them to show where each visit came from, so you can see exactly how many visitors a printed QR code brought in.',
  },
  {
    question: 'Should I use UTM tags or a dynamic QR code?',
    answer:
      'Both work well together. UTM tags show what visitors do on your website. A dynamic QR code counts every scan, even if the visitor leaves quickly, and lets you change the link after printing.',
  },
  {
    question: 'Do UTM tags make the QR code harder to scan?',
    answer:
      'Longer links create denser QR codes. Keep values short and lowercase, and print the code a little larger. A dynamic QR code keeps the printed link short no matter how many tags you add.',
  },
];

function slugify(v) {
  return v.trim().toLowerCase().replace(/\s+/g, '-');
}

function UtmBuilderPage() {
  const [base, setBase] = useState('');
  const [params, setParams] = useState({ utm_source: '', utm_medium: 'qr', utm_campaign: '' });
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const raw = base.trim();
    if (!raw) return '';
    try {
      const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`);
      FIELDS.forEach(({ key }) => {
        const v = params[key] ? slugify(params[key]) : '';
        if (v) url.searchParams.set(key, v);
        else url.searchParams.delete(key);
      });
      return url.toString();
    } catch {
      return '';
    }
  }, [base, params]);

  const missing = FIELDS.filter((f) => f.required && !params[f.key]?.trim()).map((f) => f.label);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable; the link is still visible to copy manually.
    }
  };

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'UTM Link Builder for QR Codes',
      url: 'https://qr-generator.cloud/utm-builder',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    },
  ];

  return (
    <>
      <Seo
        title="UTM Builder for QR Codes — Track Print Campaigns | QR Gen"
        description="Add UTM tags to any link and turn it into a QR code, so Google Analytics shows exactly which flyer, poster or package brought each visitor."
        path="/utm-builder"
        jsonLd={jsonLd}
      />

      <PageHero
        eyebrow="Free tool"
        title="UTM link builder for QR codes"
        description="Tag your link so analytics can tell which flyer, poster or package each visitor came from, then turn it into a QR code."
      />

      <section className="pb-20">
        <Container>
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="space-y-5 p-5 sm:p-7 lg:col-span-7">
                <div>
                  <label htmlFor="utm-base" className="form-label">Website URL</label>
                  <input id="utm-base" className="dark-input" inputMode="url" placeholder="yourstore.com/offer" value={base} onChange={(e) => setBase(e.target.value)} />
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-[13px] text-fg-subtle">Presets:</span>
                  {PRESETS.map((p) => (
                    <button key={p.label} type="button" onClick={() => setParams((prev) => ({ ...prev, ...p.values }))} className="btn-secondary btn-sm">
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {FIELDS.map((f) => (
                    <div key={f.key}>
                      <label htmlFor={f.key} className="form-label">
                        {f.label} {f.required ? <span className="text-fg-subtle">*</span> : <span className="font-normal text-fg-subtle">(optional)</span>}
                      </label>
                      <input
                        id={f.key}
                        className="dark-input"
                        placeholder={f.placeholder}
                        value={params[f.key] || ''}
                        onChange={(e) => setParams((prev) => ({ ...prev, [f.key]: e.target.value }))}
                        aria-describedby={`${f.key}-help`}
                      />
                      <p id={`${f.key}-help`} className="mt-1.5 text-[12px] leading-snug text-fg-subtle">{f.help}</p>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="flex flex-col gap-4 border-t border-line bg-subtle/50 p-5 sm:p-7 lg:col-span-5 lg:border-l lg:border-t-0" aria-label="Tagged link">
                <div className="bg-dots flex items-center justify-center rounded-xl border border-line p-6">
                  <div className="rounded-xl bg-white p-3">
                    <QRCode value={result || 'https://qr-generator.cloud'} size={168} level="M" className={result ? '' : 'opacity-20'} aria-hidden="true" />
                  </div>
                </div>

                <div className="rounded-xl border border-line bg-surface p-3">
                  <p className="break-all font-mono text-[12px] leading-relaxed text-fg">
                    {result || <span className="text-fg-subtle">Enter a URL to build your link</span>}
                  </p>
                </div>
                {result && missing.length > 0 && (
                  <p className="text-[13px] text-warning">Add {missing.join(', ').toLowerCase()} for reliable reporting.</p>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={copy} disabled={!result} className="btn-secondary">
                    {copied ? <Check size={15} className="text-success" /> : <Copy size={15} />}
                    {copied ? 'Copied' : 'Copy link'}
                  </button>
                  <Link
                    to="/#generator"
                    state={{ initialText: result }}
                    onClick={(e) => !result && e.preventDefault()}
                    aria-disabled={!result}
                    className={`btn-primary ${result ? '' : 'pointer-events-none opacity-40'}`}
                  >
                    Design QR <ArrowRight size={15} />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <h2 className="text-display-md lg:col-span-4">About UTM tags</h2>
          <div className="border-t border-line lg:col-span-8">
            {FAQS.map((f) => (
              <Accordion key={f.question} question={f.question} answer={f.answer} />
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}

export default UtmBuilderPage;
