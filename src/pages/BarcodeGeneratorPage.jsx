import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, AlertCircle, ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import Accordion from '../components/Accordion';
import { Container, PageHero, Section, SectionHeader } from '../components/ui';

const FORMATS = [
  { id: 'CODE128', label: 'Code 128', sample: 'QRGEN-2026', hint: 'Letters, numbers and symbols. The general-purpose choice for shipping, inventory and labels.' },
  { id: 'EAN13', label: 'EAN-13', sample: '5901234123457', hint: '12 or 13 digits. Retail products sold outside North America.' },
  { id: 'UPC', label: 'UPC-A', sample: '036000291452', hint: '11 or 12 digits. Retail products in the US and Canada.' },
  { id: 'EAN8', label: 'EAN-8', sample: '96385074', hint: '7 or 8 digits. Small retail packages.' },
  { id: 'CODE39', label: 'Code 39', sample: 'ABC-1234', hint: 'Uppercase letters, digits and - . $ / + %. Common in automotive and defence.' },
  { id: 'ITF14', label: 'ITF-14', sample: '15400141288763', hint: '13 or 14 digits. Outer cartons and shipping cases.' },
];

const FAQS = [
  {
    question: 'Which barcode type should I use?',
    answer:
      'For products sold in shops, use EAN-13 (or UPC-A in the US and Canada) with a number issued by GS1. For your own inventory, shelf labels or shipping, Code 128 is the most flexible choice because it supports letters and numbers.',
  },
  {
    question: 'Can I use these barcodes on products in stores?',
    answer:
      'The barcode image is valid, but retailers require the number itself to be registered with GS1. Generate the barcode here once you have your official GS1 number.',
  },
  {
    question: 'Should I download SVG or PNG?',
    answer:
      'SVG is a vector file that stays sharp at any size, so use it for packaging and labels. PNG works for documents and screens. Always print at 100% scale and test with a scanner before a large print run.',
  },
  {
    question: 'Is the barcode generator free?',
    answer: 'Yes. It is free with no sign-up and no watermark, and barcodes are generated in your browser.',
  },
];

function BarcodeGeneratorPage() {
  const svgRef = useRef(null);
  const [format, setFormat] = useState(FORMATS[0]);
  const [value, setValue] = useState(FORMATS[0].sample);
  const [height, setHeight] = useState(80);
  const [barWidth, setBarWidth] = useState(2);
  const [showText, setShowText] = useState(true);
  const [fg, setFg] = useState('#0B0B0C');
  const [bg, setBg] = useState('#FFFFFF');
  const [valid, setValid] = useState(true);

  useEffect(() => {
    let cancelled = false;
    import('jsbarcode').then(({ default: JsBarcode }) => {
      if (cancelled || !svgRef.current) return;
      let ok = true;
      try {
        JsBarcode(svgRef.current, value || ' ', {
          format: format.id,
          height,
          width: barWidth,
          displayValue: showText,
          lineColor: fg,
          background: bg,
          margin: 12,
          font: 'Geist Mono, ui-monospace, monospace',
          fontSize: 16,
          valid: (v) => {
            ok = v;
          },
        });
      } catch {
        ok = false;
      }
      setValid(ok && Boolean(value));
    });
    return () => {
      cancelled = true;
    };
  }, [value, format, height, barWidth, showText, fg, bg]);

  const chooseFormat = (next) => {
    setFormat(next);
    setValue(next.sample);
  };

  const fileName = `barcode-${format.id.toLowerCase()}-${(value || 'code').replace(/[^a-z0-9-]/gi, '')}`;

  const downloadSvg = () => {
    const blob = new Blob([new XMLSerializer().serializeToString(svgRef.current)], { type: 'image/svg+xml' });
    triggerDownload(URL.createObjectURL(blob), `${fileName}.svg`);
  };

  const downloadPng = () => {
    const svg = svgRef.current;
    const scale = 4;
    const w = svg.width.baseVal.value;
    const h = svg.height.baseVal.value;
    const img = new Image();
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' }));
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = w * scale;
      canvas.height = h * scale;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      triggerDownload(canvas.toDataURL('image/png'), `${fileName}.png`);
    };
    img.src = url;
  };

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Free Barcode Generator',
      url: 'https://qr-generator.cloud/barcode-generator',
      applicationCategory: 'DesignApplication',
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
        title="Free Barcode Generator — EAN-13, UPC, Code 128 | QR Gen"
        description="Create EAN-13, UPC-A, Code 128, Code 39, EAN-8 and ITF-14 barcodes online. Free, no sign-up. Download print-ready SVG or high-resolution PNG."
        path="/barcode-generator"
        jsonLd={jsonLd}
      />

      <PageHero
        eyebrow="Free tool"
        title="Barcode generator"
        description="Create retail and inventory barcodes in seconds. Download print-ready SVG or PNG, free and without signing up."
      />

      <section className="pb-20">
        <Container>
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="space-y-6 p-5 sm:p-7 lg:col-span-7">
                <div>
                  <p className="form-label">Barcode type</p>
                  <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Barcode type">
                    {FORMATS.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        role="radio"
                        aria-checked={f.id === format.id}
                        onClick={() => chooseFormat(f)}
                        className={`h-9 rounded-[10px] border px-3 text-[13px] font-medium transition-colors ${
                          f.id === format.id ? 'border-fg bg-fg text-canvas' : 'border-line bg-surface text-fg-muted hover:border-line-strong hover:text-fg'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2.5 text-[13px] text-fg-subtle">{format.hint}</p>
                </div>

                <div>
                  <label htmlFor="barcode-value" className="form-label">
                    Value
                  </label>
                  <input
                    id="barcode-value"
                    className={`dark-input font-mono ${valid ? '' : 'border-danger/60'}`}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    spellCheck={false}
                    aria-invalid={!valid}
                    aria-describedby="barcode-error"
                  />
                  {!valid && (
                    <p id="barcode-error" className="mt-1.5 flex items-center gap-1.5 text-[13px] text-danger">
                      <AlertCircle size={13} /> This value isn't valid for {format.label}. {format.hint.split('.')[0]}.
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="bar-height" className="form-label">
                      Height <span className="font-mono text-fg-subtle">{height}px</span>
                    </label>
                    <input id="bar-height" type="range" min="30" max="160" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="h-6 w-full accent-fg" />
                  </div>
                  <div>
                    <label htmlFor="bar-width" className="form-label">
                      Bar width <span className="font-mono text-fg-subtle">{barWidth}</span>
                    </label>
                    <input id="bar-width" type="range" min="1" max="4" step="0.5" value={barWidth} onChange={(e) => setBarWidth(Number(e.target.value))} className="h-6 w-full accent-fg" />
                  </div>
                  <div>
                    <label htmlFor="bar-fg" className="form-label">Bar colour</label>
                    <input id="bar-fg" type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-10 w-full cursor-pointer rounded-[10px] border border-line bg-surface p-1" />
                  </div>
                  <div>
                    <label htmlFor="bar-bg" className="form-label">Background</label>
                    <input id="bar-bg" type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-10 w-full cursor-pointer rounded-[10px] border border-line bg-surface p-1" />
                  </div>
                </div>

                <label className="flex items-center gap-2.5 text-sm">
                  <input type="checkbox" checked={showText} onChange={(e) => setShowText(e.target.checked)} className="h-4 w-4 accent-fg" />
                  Show the number under the barcode
                </label>
              </div>

              <aside className="flex flex-col gap-4 border-t border-line bg-subtle/50 p-5 sm:p-7 lg:col-span-5 lg:border-l lg:border-t-0" aria-label="Preview and download">
                <div className="bg-dots flex min-h-[220px] flex-1 items-center justify-center overflow-hidden rounded-xl border border-line p-4">
                  <svg ref={svgRef} role="img" aria-label={`${format.label} barcode for ${value}`} className={`max-w-full ${valid ? '' : 'opacity-30'}`} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={downloadSvg} disabled={!valid} className="btn-primary">
                    <Download size={15} /> SVG
                  </button>
                  <button type="button" onClick={downloadPng} disabled={!valid} className="btn-secondary">
                    <Download size={15} /> PNG
                  </button>
                </div>
                <p className="text-[13px] text-fg-muted">Print at 100% scale and test with a scanner before a large run.</p>
              </aside>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <SectionHeader eyebrow="Barcode or QR code?" title="Need more than a number?" description="Barcodes hold a short ID that a till or warehouse system looks up. A QR code can hold a full link, Wi-Fi details, a contact card or a payment request, and can be scanned by any phone camera." />
        <Link to="/" className="btn-secondary">
          Create a QR code instead <ArrowRight size={15} />
        </Link>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <h2 className="text-display-md lg:col-span-4">Barcode questions</h2>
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

function triggerDownload(href, name) {
  const a = document.createElement('a');
  a.href = href;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export default BarcodeGeneratorPage;
