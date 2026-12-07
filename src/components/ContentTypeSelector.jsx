import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const PRIMARY_COUNT = 9;

/**
 * QR type picker. Shows the most common types first; the rest are one click
 * away. The selected type is always visible even if it lives in the overflow.
 * On small screens the row scrolls horizontally instead of wrapping.
 */
function ContentTypeSelector({ onSelect, activeTab, setActiveTab, qrTypes }) {
  const activeIndex = qrTypes.findIndex((t) => t.id === activeTab);
  const [expanded, setExpanded] = useState(activeIndex >= PRIMARY_COUNT);
  const hiddenCount = qrTypes.length - PRIMARY_COUNT;

  const visible = expanded
    ? qrTypes
    : activeIndex >= PRIMARY_COUNT
    ? [...qrTypes.slice(0, PRIMARY_COUNT), qrTypes[activeIndex]]
    : qrTypes.slice(0, PRIMARY_COUNT);

  const select = (id) => {
    setActiveTab(id);
    onSelect(id);
  };

  return (
    <div>
      <div
        className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        role="radiogroup"
        aria-label="QR code type"
      >
        {visible.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => select(tab.id)}
              className={`inline-flex h-9 shrink-0 items-center gap-2 rounded-[10px] border px-3 text-[13px] font-medium transition-colors duration-150 ${
                isActive
                  ? 'border-fg bg-fg text-canvas'
                  : 'border-line bg-surface text-fg-muted hover:border-line-strong hover:text-fg'
              }`}
            >
              <span className="shrink-0 [&>svg]:h-[15px] [&>svg]:w-[15px]" aria-hidden="true">
                {tab.icon}
              </span>
              {tab.name}
            </button>
          );
        })}

        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[10px] border border-dashed border-line-strong px-3 text-[13px] font-medium text-fg-muted transition-colors hover:border-fg-subtle hover:text-fg"
          >
            {expanded ? 'Fewer types' : `${hiddenCount} more`}
            <ChevronDown size={14} className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>
    </div>
  );
}

export default ContentTypeSelector;
