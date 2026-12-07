import React from 'react';
import { Section, SectionHeader, Reveal } from '../ui';
import { HOW_IT_WORKS_STEPS } from '../../data/landing';

function HowItWorksSection() {
  return (
    <Section id="how-it-works">
      <SectionHeader
        eyebrow="How it works"
        title="From link to print-ready file in under a minute."
      />
      <ol className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
        {HOW_IT_WORKS_STEPS.map((step, index) => (
          <Reveal as="li" key={step.title} delay={index * 80} className="relative border-t border-line pt-6">
            <span
              className="absolute -top-px left-0 h-px w-12 bg-fg"
              aria-hidden="true"
            />
            <span className="font-mono text-[12px] text-fg-subtle">{String(index + 1).padStart(2, '0')}</span>
            <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.02em]">{step.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">{step.description}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

export default HowItWorksSection;
