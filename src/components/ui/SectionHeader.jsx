import { cn } from './cn';

/**
 * Consistent section heading block.
 * align="left" (default) or "center". `as` controls the heading level for SEO.
 */
export default function SectionHeader({ eyebrow, title, description, align = 'left', as: Heading = 'h2', action, className }) {
  const centered = align === 'center';
  return (
    <div
      className={cn(
        'mb-12 sm:mb-14 flex flex-col gap-6',
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between',
        className
      )}
    >
      <div className={cn('max-w-2xl', centered && 'mx-auto')}>
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <Heading className="text-display-lg text-balance">{title}</Heading>
        {description && (
          <p className="mt-4 text-[17px] leading-relaxed text-fg-muted text-pretty">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
