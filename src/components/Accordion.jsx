import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

function Accordion({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] hover:border-[#D4D4D8] dark:hover:border-white/[0.14] rounded-[16px] overflow-hidden transition-colors shadow-sm">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex justify-between items-center gap-4 px-6 py-4 text-left font-medium text-sm sm:text-base text-[#09090B] dark:text-[#FAFAFA]"
        aria-expanded={isOpen}
      >
        <span>{question}</span>
        <ChevronDown
          size={18}
          className={`text-[#71717A] dark:text-[#A1A1AA] shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#09090B] dark:text-[#FAFAFA]' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-6 pb-5 pt-1 border-t border-[#E4E4E7] dark:border-white/[0.06] text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
          {answer}
        </div>
      )}
    </div>
  );
}

export default Accordion;
