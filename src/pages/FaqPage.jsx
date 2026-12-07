import React from 'react';
import Seo from '../components/Seo';
import Accordion from '../components/Accordion';
import { HelpCircle, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqItems = [
  {
    question: 'Are the QR codes generated here free to use?',
    answer:
      'Yes. All static QR codes you create are completely free for both personal and commercial use with no limits or watermarks.',
  },
  {
    question: 'What types of content can I create QR codes for?',
    answer:
      'You can create QR codes for website URLs, plain text, email addresses, phone numbers, SMS messages, WhatsApp chats, Wi-Fi network credentials, vCard contact details, map coordinates, UPI payments, and dynamic links.',
  },
  {
    question: 'Do static QR codes expire?',
    answer:
      'No. Static QR codes encode your payload directly and never expire as long as the destination link remains active.',
  },
  {
    question: 'Is my data safe?',
    answer:
      'Yes. All static QR codes and uploaded logos are processed directly in your browser. Your data is never sent to our servers unless you choose to save a dynamic QR code.',
  },
  {
    question: 'Can I use my own logo in the QR code?',
    answer:
      'Yes. In the customization panel, upload your PNG, JPG, or SVG logo and it will be centered cleanly using Level-H error correction.',
  },
  {
    question: 'What export formats are supported?',
    answer:
      'You can download high-resolution PNG files, crisp scalable SVG vectors, or a multi-resolution ZIP bundle (256px to 2048px + SVG) for print.',
  },
  {
    question: "What is 'Error Correction Level H'?",
    answer:
      'Error correction allows a QR code to remain readable even if up to 30% of the surface is covered or damaged—allowing embedded center logos without sacrificing scan reliability.',
  },
];

function FaqPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <Seo
        title="FAQ | QR Gen"
        description="Find answers about QR code usage, privacy, vector downloads, customization, and supported QR types on QR Gen."
        path="/faq"
        jsonLd={faqJsonLd}
      />

      <div className="bg-[#FAFAFA] dark:bg-[#09090B] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto animate-fadeInUp">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">
              Support Center
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A1AA]">
              Everything you need to know about generating, customizing, and exporting QR codes.
            </p>
          </div>

          <div className="space-y-3 mb-14">
            {faqItems.map((item, index) => (
              <Accordion key={index} question={item.question} answer={item.answer} />
            ))}
          </div>

          <div className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-8 sm:p-10 text-center">
            <div className="w-12 h-12 rounded-xl bg-[#F4F4F5] dark:bg-[#18181B] border border-[#D4D4D8] dark:border-white/[0.12] flex items-center justify-center mx-auto mb-4 text-[#09090B] dark:text-[#FAFAFA]">
              <HelpCircle size={22} />
            </div>
            <h2 className="font-display font-bold text-2xl text-[#09090B] dark:text-[#FAFAFA] mb-2">
              Still have questions?
            </h2>
            <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] max-w-md mx-auto mb-6">
              Need help with dynamic campaigns, bulk generation, or custom integrations? Reach out to our team.
            </p>
            <Link to="/contact" className="btn-primary px-6 py-3">
              Contact Support
              <MessageCircle size={16} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default FaqPage;
