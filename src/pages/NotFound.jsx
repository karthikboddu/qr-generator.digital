import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Seo from '../components/Seo';
import { Container } from '../components/ui';

const SUGGESTIONS = [
  { to: '/', label: 'QR code generator' },
  { to: '/qr-scanner', label: 'QR scanner' },
  { to: '/templates', label: 'Templates' },
  { to: '/faq', label: 'FAQ' },
];

function NotFound() {
  return (
    <>
      <Seo title="Page not found | QR Gen" description="The page you were looking for could not be found." robots="noindex,nofollow" />
      <Container size="narrow" className="flex flex-1 flex-col items-center justify-center py-28 text-center">
        <p className="font-mono text-sm text-fg-subtle">404</p>
        <h1 className="mt-3 text-display-lg">This page doesn't exist.</h1>
        <p className="mt-4 max-w-md text-[17px] text-fg-muted">
          The link may be broken, or the page may have moved. Try one of these instead.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {SUGGESTIONS.map((s) => (
            <Link key={s.to} to={s.to} className="btn-secondary btn-sm">
              {s.label}
            </Link>
          ))}
        </div>
        <Link to="/" className="tap-target mt-10 inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted hover:text-fg">
          <ArrowLeft size={14} />
          Back to home
        </Link>
      </Container>
    </>
  );
}

export default NotFound;
