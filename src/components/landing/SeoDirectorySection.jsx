import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Section, SectionHeader } from '../ui';
import { USE_CASES } from '../../data/landing';

/**
 * Use-case directory. A hairline grid of links to every dedicated generator,
 * which gives search engines a crawlable path to each landing page.
 */
function SeoDirectorySection() {
  return (
    <Section id="use-cases">
      <SectionHeader
        eyebrow="Use cases"
        title="A generator for every job."
        description="Each type opens the studio with the right fields already set up, from restaurant menus to UPI payments."
        action={
          <Link to="/templates" className="btn-secondary">
            Browse templates
          </Link>
        }
      />

      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
        {USE_CASES.map(({ icon: Icon, title, description, to }) => (
          <li key={to} className="bg-surface">
            <Link
              to={to}
              className="group flex h-full flex-col gap-3 p-4 transition-colors duration-150 hover:bg-subtle/70 focus-visible:bg-subtle/70 sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-fg-muted transition-colors group-hover:text-fg">
                  <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <ArrowUpRight
                  size={16}
                  className="text-fg-subtle opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="text-[15px] font-semibold tracking-[-0.01em]">
                  {title} <span className="sr-only">QR code generator</span>
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-fg-muted sm:text-[14px]">{description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default SeoDirectorySection;
