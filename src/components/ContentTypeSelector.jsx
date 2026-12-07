import React, { useRef, useEffect } from 'react';

function ContentTypeSelector({ selected, onSelect, activeTab, setActiveTab, qrTypes }) {
  const scrollRef = useRef(null);
  const activeTabRef = useRef(null);

  useEffect(() => {
    if (activeTabRef.current && scrollRef.current) {
      activeTabRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [activeTab]);

  return (
    <div
      ref={scrollRef}
      className="content-type-scroll flex items-center gap-1.5 overflow-x-auto pb-2"
      role="tablist"
      aria-label="QR Code Types"
    >
      {qrTypes.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            ref={isActive ? activeTabRef : null}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => {
              setActiveTab(tab.id);
              onSelect(tab.id);
            }}
            className={`inline-flex items-center gap-2 px-3 py-2 rounded-[10px] text-xs font-medium whitespace-nowrap transition-all duration-150 shrink-0 border ${
              isActive
                ? 'bg-[#09090B] text-white border-[#09090B] dark:bg-[#FAFAFA] dark:text-[#09090B] dark:border-[#FAFAFA]'
                : 'bg-[#FAFAFA] text-[#52525B] border-[#E4E4E7] hover:text-[#09090B] hover:border-[#D4D4D8] dark:bg-[#09090B] dark:text-[#A1A1AA] dark:border-white/[0.08] dark:hover:text-[#FAFAFA] dark:hover:border-white/[0.16]'
            }`}
          >
            <span className="shrink-0 opacity-90">{tab.icon}</span>
            <span>{tab.name}</span>
          </button>
        );
      })}
    </div>
  );
}

export default ContentTypeSelector;
