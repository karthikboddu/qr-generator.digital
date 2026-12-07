import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { Container } from '../components/ui';

/*
 * Starting-point terms of service. Have them reviewed by a lawyer for your
 * jurisdiction before you start taking payments.
 */
const SECTIONS = [
  {
    title: 'Using QR Gen',
    body: [
      'QR Gen lets you create, customise and download QR codes, and, with an account, save codes and create dynamic links. You can use QR Gen for personal and commercial purposes as long as you follow these terms.',
      'You must be old enough to form a binding contract where you live, or have permission from a parent or guardian.',
    ],
  },
  {
    title: 'Your content',
    body: [
      'You own the content you put into your QR codes, including links, text, logos and files. You are responsible for making sure you have the right to use it.',
      'You may not use QR Gen to link to or distribute malware, phishing pages, illegal content, or content that infringes the rights of others. We may disable dynamic codes or accounts that are used this way.',
    ],
  },
  {
    title: 'Static and dynamic QR codes',
    body: [
      'Static QR codes contain their content directly and do not depend on our service to work. They keep working for as long as the destination they point to exists.',
      'Dynamic QR codes point to a short link hosted by QR Gen, which lets you change the destination and see scan statistics. They depend on your account and our service being available.',
    ],
  },
  {
    title: 'Accounts',
    body: [
      'Keep your login details secure and tell us promptly if you think your account has been accessed without permission. You are responsible for activity on your account.',
      'You can stop using QR Gen at any time. To delete your account and saved data, contact us.',
    ],
  },
  {
    title: 'Paid plans',
    body: [
      'Some features require a paid plan. Prices, billing periods and included features are shown on the pricing page at the time you subscribe. We will give you notice before changing the price of an active subscription.',
    ],
  },
  {
    title: 'Availability and changes',
    body: [
      'We work to keep QR Gen fast and reliable, but we cannot guarantee it will always be available or error-free. We may change or discontinue features, and we will give reasonable notice of changes that significantly affect paid features.',
    ],
  },
  {
    title: 'Liability',
    body: [
      'QR Gen is provided "as is". To the extent permitted by law, we are not liable for indirect or consequential losses, including printing costs from codes that were not tested before printing. Always scan-test a code before you print it.',
    ],
  },
  {
    title: 'Contact',
    body: ['Questions about these terms? Reach us through the contact page.'],
  },
];

function TermsPage() {
  return (
    <>
      <Seo
        title="Terms of Service | QR Gen"
        description="The terms that apply when you use QR Gen to create static and dynamic QR codes."
        path="/terms"
      />
      <article className="py-16 sm:py-24">
        <Container size="narrow">
          <p className="eyebrow mb-4">Legal</p>
          <h1 className="text-display-lg">Terms of Service</h1>
          <p className="mt-4 text-sm text-fg-subtle">Last updated: December 7, 2026</p>

          <div className="article mt-12">
            {SECTIONS.map((section, i) => (
              <section key={section.title}>
                <h2>
                  {i + 1}. {section.title}
                </h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>

          <p className="mt-12 text-[15px] text-fg-muted">
            See also our{' '}
            <Link to="/privacy-policy" className="font-medium text-fg underline underline-offset-4">
              Privacy Policy
            </Link>{' '}
            or{' '}
            <Link to="/contact" className="font-medium text-fg underline underline-offset-4">
              contact us
            </Link>
            .
          </p>
        </Container>
      </article>
    </>
  );
}

export default TermsPage;
