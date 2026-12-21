import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Logo } from './ui';

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { to: '/#generator', label: 'QR code generator' },
      { to: '/generator/dynamic-qr-generator', label: 'Dynamic QR codes' },
      { to: '/qr-scanner', label: 'QR scanner' },
      { to: '/barcode-generator', label: 'Barcode generator' },
      { to: '/utm-builder', label: 'UTM link builder' },
      { to: '/bulk', label: 'Bulk generator' },
      { to: '/templates', label: 'Templates' },
      { to: '/pricing', label: 'Pricing' },
    ],
  },
  {
    title: 'Generators',
    links: [
      { to: '/generator/wifi-qr-code-generator', label: 'Wi-Fi QR code' },
      { to: '/generator/menu-qr-code-generator', label: 'Menu QR code' },
      { to: '/generator/vcard-qr-code-generator', label: 'vCard QR code' },
      { to: '/generator/upi-qr-code-generator', label: 'UPI QR code' },
      { to: '/generator/whatsapp-qr-code-generator', label: 'WhatsApp QR code' },
      { to: '/generator/google-review-qr-code-generator', label: 'Google review QR' },
      { to: '/generator/pdf-qr-code-generator', label: 'PDF QR code' },
      { to: '/generator/youtube-qr-code-generator', label: 'YouTube QR code' },
      { to: '/generator/app-store-qr-code-generator', label: 'App download QR' },
      { to: '/generator/event-qr-code-generator', label: 'Event QR code' },
      { to: '/wedding-rsvp-qr-code-generator', label: 'Wedding RSVP QR' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { to: '/blog', label: 'Blog' },
      { to: '/developers', label: 'Developers' },
      { to: '/inspiration', label: 'Inspiration' },
      { to: '/features', label: 'Features' },
      { to: '/faq', label: 'FAQ' },
    ],
  },
  {
    title: 'Company',
    links: [
      { to: '/about', label: 'About' },
      { to: '/contact', label: 'Contact' },
      { to: '/privacy-policy', label: 'Privacy policy' },
      { to: '/terms', label: 'Terms of service' },
      { to: '/delete-account', label: 'Delete account' },
    ],
  },
];

function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-4">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-muted">
              Free QR code generator with logos, brand colours, dynamic links and print-ready exports.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title} className="md:col-span-2">
              <h2 className="text-[13px] font-medium text-fg">{col.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-sm text-fg-muted transition-colors duration-150 hover:text-fg">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-[13px] text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} QR Gen. All rights reserved.</p>
          <p className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
            Static codes are generated in your browser.
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
