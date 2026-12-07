import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Accordion from '../Accordion';

export const HOME_FAQS = [
  {
    question: 'Are static QR codes really free and permanent?',
    answer:
      'Yes. Static QR codes encode your URL, Wi-Fi, vCard, or payment details directly into the QR matrix, never expire, and have no scan limits or watermarks.',
  },
  {
    question: 'Can I embed my logo and still keep the QR code scannable?',
    answer:
      'Yes. We generate codes with Level-H (30%) error correction and run a live contrast readability check so embedded logos scan reliably on iOS and Android.',
  },
  {
    question: 'Which export format should I use for printing?',
    answer:
      'Use SVG for large signage, posters, and packaging because vectors scale infinitely without blur, or export our multi-resolution ZIP bundle (up to 2048px PNG).',
  },
  {
    question: 'What is the difference between Static and Dynamic QR codes?',
    answer:
      'Static QR codes are fixed forever once printed. Dynamic QR codes let you edit the destination URL later, track total scans and devices, and add access controls.',
  },
];

const directoryGroups = [
  {
    heading: 'Business & Payments',
    links: [
      { label: 'UPI Payment QR', to: '/generator/upi-qr-generator' },
      { label: 'Digital Business Card (vCard)', to: '/generator/digital-business-card-qr' },
      { label: 'Google Review QR', to: '/generator/google-review-qr-code-generator' },
      { label: 'Resume & Portfolio QR', to: '/generator/resume-qr-code-generator' },
      { label: 'Bank Account QR', to: '/generator/bank-account-qr-generator' },
      { label: 'Bulk CSV Generator', to: '/bulk' },
    ],
  },
  {
    heading: 'Hospitality & Events',
    links: [
      { label: 'Restaurant PDF Menu QR', to: '/generator/restaurant-menu-qr-code' },
      { label: 'Guest Wi-Fi QR', to: '/generator/wifi-qr-code-generator' },
      { label: 'Wedding RSVP QR Suite', to: '/wedding-rsvp-qr-code-generator' },
      { label: 'Event & Calendar QR', to: '/generator/event-ticket-qr-code' },
      { label: 'Map Location QR', to: '/generator/map-qr-generator' },
      { label: 'Online QR Scanner', to: '/qr-scanner' },
    ],
  },
  {
    heading: 'Social & Marketing',
    links: [
      { label: 'Dynamic Editable QR', to: '/generator/dynamic-qr-generator' },
      { label: 'Social Media Hub QR', to: '/generator/social-hub-qr-generator' },
      { label: 'WhatsApp Chat QR', to: '/generator/whatsapp-qr-code-generator' },
      { label: 'Instagram Profile QR', to: '/generator/instagram-qr-code-generator' },
      { label: 'YouTube Channel QR', to: '/generator/youtube-qr-generator' },
      { label: 'All QR Templates', to: '/templates' },
    ],
  },
];

function SeoDirectorySection() {
  return (
    <section className="py-20 lg:py-24 border-b border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Internal Linking Directory */}
        <div>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium uppercase tracking-widest text-[#71717A] mb-2">
              Use-Case Directory
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
              Specialized QR tools for every workflow
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {directoryGroups.map((group) => (
              <div
                key={group.heading}
                className="bg-[#FAFAFA] dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-6"
              >
                <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[#71717A] mb-4">
                  {group.heading}
                </h3>
                <ul className="space-y-2.5">
                  {group.links.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="group flex items-center justify-between text-sm font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors py-1"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight
                          size={14}
                          className="text-[#71717A] opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Homepage FAQ */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-medium uppercase tracking-widest text-[#71717A] mb-2">
              FAQ
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
              Common questions
            </h2>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((faq) => (
              <Accordion key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SeoDirectorySection;
