import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Accordion from '../components/Accordion';
import { Container, PageHero } from '../components/ui';
import { HOME_FAQS } from '../data/landing';

const GROUPS = [
  {
    title: 'Getting started',
    items: [
      HOME_FAQS[0],
      {
        question: 'What types of content can I put in a QR code?',
        answer:
          'Website links, plain text, email, phone, SMS, WhatsApp chats, Wi-Fi credentials, vCard contact details, map locations, UPI payments, calendar events, crypto addresses, social profiles and files.',
      },
      HOME_FAQS[1],
      HOME_FAQS[2],
    ],
  },
  {
    title: 'Design and printing',
    items: [
      HOME_FAQS[3],
      HOME_FAQS[4],
      {
        question: "What does 'error correction level H' mean?",
        answer:
          'Error correction lets a QR code stay readable when part of it is covered or damaged. Level H recovers up to 30% of the pattern, which is what makes centre logos possible.',
      },
      {
        question: 'Which colours scan best?',
        answer:
          'Dark foreground on a light background with strong contrast. Avoid light-on-dark inverted codes for print, and check the readability score before downloading.',
      },
    ],
  },
  {
    title: 'Privacy and accounts',
    items: [HOME_FAQS[5]],
  },
];

function FaqPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: GROUPS.flatMap((g) => g.items).map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <>
      <Seo
        title="QR Code FAQ — Free, Static vs Dynamic, Printing | QR Gen"
        description="Answers to common questions about free QR codes, static vs dynamic codes, logos, print sizes, file formats and privacy."
        path="/faq"
        jsonLd={faqJsonLd}
      />

      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Everything you need to know about creating, customising and printing QR codes."
      />

      <section className="pb-24">
        <Container size="narrow">
          <div className="space-y-14">
            {GROUPS.map((group) => (
              <div key={group.title}>
                <h2 className="mb-2 text-[13px] font-medium text-fg-subtle">{group.title}</h2>
                <div className="border-t border-line">
                  {group.items.map((item) => (
                    <Accordion key={item.question} question={item.question} answer={item.answer} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-lg font-semibold">Still have a question?</h2>
              <p className="mt-1 text-[15px] text-fg-muted">Ask about dynamic campaigns, bulk generation or integrations.</p>
            </div>
            <Link to="/contact" className="btn-primary shrink-0">
              Contact support
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}

export default FaqPage;
