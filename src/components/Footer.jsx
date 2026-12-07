import React from 'react';
import { Link } from 'react-router-dom';
import { QrCode } from 'lucide-react';

const footerColumns = [
  {
    title: 'Product',
    links: [
      { to: '/#generator', label: 'Generate QR' },
      { to: '/qr-scanner', label: 'QR Scanner' },
      { to: '/generator/dynamic-qr-generator', label: 'Dynamic QR' },
      { to: '/features', label: 'Features' },
      { to: '/pricing', label: 'Pricing' },
      { to: '/bulk', label: 'Bulk CSV' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { to: '/templates', label: 'Templates' },
      { to: '/wedding-rsvp-qr-code-generator', label: 'Wedding RSVP' },
      { to: '/developers', label: 'Developers' },
      { to: '/blog', label: 'Blog' },
      { to: '/faq', label: 'FAQ' },
    ],
  },
  {
    title: 'Privacy',
    links: [
      { to: '/privacy-policy', label: 'Privacy Policy' },
      { to: '/about', label: 'About' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { to: '/contact', label: 'Contact Support' },
      { to: '/login', label: 'Sign In' },
    ],
  },
];

function Footer() {
  return (
    <footer className="border-t border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#09090B] mt-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-[9px] bg-[#09090B] dark:bg-[#FAFAFA] flex items-center justify-center text-white dark:text-[#09090B]">
                <QrCode size={17} strokeWidth={2.2} />
              </div>
              <span className="font-display font-bold text-[16px] tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
                QR Gen
              </span>
            </Link>
            <p className="mt-4 text-sm text-[#52525B] dark:text-[#A1A1AA] max-w-xs leading-relaxed">
              Modern QR code infrastructure for creators, teams, and growing businesses.
            </p>
          </div>

          {/* 4 Columns: Product, Resources, Privacy, Contact */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#09090B] dark:text-[#FAFAFA] mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-sm text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors duration-150"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[#E4E4E7] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#71717A]">
            © {new Date().getFullYear()} QR Gen. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-[#71717A]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#059669] dark:bg-[#10B981]" />
              Client-side generation &amp; privacy first
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
