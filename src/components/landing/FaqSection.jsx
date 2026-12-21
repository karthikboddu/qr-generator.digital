import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Section } from '../ui';
import Accordion from '../Accordion';
import { HOME_FAQS } from '../../data/landing';

function FaqSection({ items = HOME_FAQS }) {
  return (
    <Section id="faq">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow mb-4">FAQ</p>
            <h2 className="text-display-lg text-balance">Questions, answered.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-fg-muted">
              Can't find what you're looking for? Browse the full FAQ or get in touch.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
              <Link to="/faq" className="tap-target inline-flex items-center gap-1 text-fg hover:text-brand">
                All FAQs <ArrowRight size={14} />
              </Link>
              <Link to="/contact" className="tap-target inline-flex items-center gap-1 text-fg hover:text-brand">
                Contact support <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
        <div className="lg:col-span-8">
          <div className="border-t border-line">
            {items.map((item, index) => (
              <Accordion key={item.question} question={item.question} answer={item.answer} defaultOpen={index === 0} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export default FaqSection;
