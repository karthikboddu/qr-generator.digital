import React, { useState } from 'react';
import QRCode from 'react-qr-code';
import { Check, Code2, Copy, Terminal, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

function DevelopersPage() {
  const [url, setUrl] = useState('https://qr-generator.digital');
  const [fgColor, setFgColor] = useState('#09090B');
  const [size, setSize] = useState(256);
  const [lang, setLang] = useState('react');
  const [copied, setCopied] = useState(false);

  const snippets = {
    react: `import QRCode from "react-qr-code";

export function ProductQR() {
  return (
    <div style={{ background: "#FFFFFF", padding: 16, display: "inline-block" }}>
      <QRCode
        value="${url}"
        size={${size}}
        fgColor="${fgColor}"
        bgColor="#FFFFFF"
        level="H"
      />
    </div>
  );
}`,
    node: `import QRCode from "qrcode";

const svg = await QRCode.toString("${url}", {
  type: "svg",
  width: ${size},
  errorCorrectionLevel: "H",
  color: {
    dark: "${fgColor}",
    light: "#FFFFFF",
  },
});

console.log(svg);`,
    html: `<div id="qr"></div>
<script src="https://cdn.jsdelivr.net/npm/qrcode/build/qrcode.min.js"></script>
<script>
  QRCode.toCanvas(document.createElement("canvas"), "${url}", {
    width: ${size},
    errorCorrectionLevel: "H",
    color: { dark: "${fgColor}", light: "#FFFFFF" }
  }, (err, canvas) => {
    if (!err) document.getElementById("qr").appendChild(canvas);
  });
</script>`,
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(snippets[lang]);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      <Seo
        title="Developers & QR Code Embed Playground | QR Gen"
        description="Generate copy-ready React, Node.js, and HTML QR code snippets with Level-H error correction and live SVG preview."
        path="/developers"
      />

      <div className="bg-[#FAFAFA] dark:bg-[#09090B] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12 animate-fadeInUp">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-widest text-[#71717A] mb-3">
              Developers
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
              QR Code Snippet &amp; Embed Playground
            </h1>
            <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
              Configure your payload and size below to generate clean, production-ready React, Node.js, or Vanilla HTML QR code snippets.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Controls + Code */}
            <div className="lg:col-span-8 bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-6 sm:p-7 space-y-6 shadow-card">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="form-label">Payload URL or Text</label>
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="dark-input text-sm"
                  />
                </div>
                <div>
                  <label className="form-label">Size (px)</label>
                  <select
                    value={size}
                    onChange={(e) => setSize(Number(e.target.value))}
                    className="dark-select text-sm"
                  >
                    <option value={128}>128 × 128</option>
                    <option value={256}>256 × 256</option>
                    <option value={512}>512 × 512</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E4E4E7] dark:border-white/[0.08]">
                <div className="inline-flex p-1 rounded-xl bg-[#F4F4F5] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08]">
                  {[
                    { id: 'react', label: 'React', icon: Code2 },
                    { id: 'node', label: 'Node.js', icon: Terminal },
                    { id: 'html', label: 'HTML / CDN', icon: Code2 },
                  ].map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setLang(id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        lang === id
                          ? 'bg-white dark:bg-[#18181B] text-[#09090B] dark:text-[#FAFAFA] shadow-sm'
                          : 'text-[#52525B] dark:text-[#A1A1AA]'
                      }`}
                    >
                      <Icon size={13} />
                      {label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <label className="text-xs text-[#52525B] dark:text-[#A1A1AA] flex items-center gap-2">
                    Foreground
                    <input
                      type="color"
                      value={fgColor}
                      onChange={(e) => setFgColor(e.target.value)}
                      className="w-7 h-7 rounded border border-[#E4E4E7] cursor-pointer"
                    />
                  </label>
                  <button type="button" onClick={handleCopy} className="btn-secondary text-xs py-2 px-3">
                    {copied ? <Check size={13} className="text-[#059669]" /> : <Copy size={13} />}
                    {copied ? 'Copied' : 'Copy Code'}
                  </button>
                </div>
              </div>

              <pre className="p-5 rounded-2xl bg-[#09090B] text-[#FAFAFA] border border-[#E4E4E7] dark:border-white/[0.08] overflow-x-auto text-xs font-mono leading-relaxed">
                <code>{snippets[lang]}</code>
              </pre>
            </div>

            {/* Live Preview */}
            <div className="lg:col-span-4 bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-6 space-y-5 shadow-card">
              <div>
                <h2 className="text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA]">Output Preview</h2>
                <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">Level-H SVG render</p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F4F4F5] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] flex items-center justify-center">
                <div className="bg-white p-4 rounded-xl border border-[#E4E4E7]">
                  <QRCode
                    value={url || 'https://qr-generator.digital'}
                    size={172}
                    fgColor={fgColor}
                    bgColor="#FFFFFF"
                    level="H"
                  />
                </div>
              </div>

              <Link to="/#generator" className="btn-primary w-full text-xs py-2.5">
                Open Visual QR Studio
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default DevelopersPage;
