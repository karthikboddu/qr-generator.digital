import React, { useId, useState } from 'react';
import { Plus } from 'lucide-react';

/**
 * Disclosure row with hairline dividers. Height animates via the
 * grid-template-rows trick, so content is never clipped mid-transition.
 */
function Accordion({ question, answer, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <div className="border-b border-line">
      <h3 className="m-0 text-base font-medium tracking-normal">
        <button
          type="button"
          id={`${id}-button`}
          aria-controls={`${id}-panel`}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className="group flex w-full items-center justify-between gap-6 py-5 text-left text-[16px] font-medium text-fg"
        >
          <span>{question}</span>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-fg-muted transition-colors group-hover:border-line-strong group-hover:text-fg">
            <Plus
              size={14}
              className={`transition-transform duration-200 ease-out ${isOpen ? 'rotate-45' : ''}`}
              aria-hidden="true"
            />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        className={`grid transition-[grid-template-rows] duration-200 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <div className="max-w-2xl pb-6 pr-12 text-[15px] leading-relaxed text-fg-muted">{answer}</div>
        </div>
      </div>
    </div>
  );
}

export default Accordion;
