import Container from './Container';
import { cn } from './cn';

/** Header block for inner marketing pages (pricing, features, faq…). */
export default function PageHero({ eyebrow, title, description, children, align = 'center', className }) {
  const centered = align === 'center';
  return (
    <section className={cn('pt-16 pb-14 sm:pt-24 sm:pb-16', className)}>
      <Container size="default" className={cn(centered && 'text-center')}>
        <div className={cn('max-w-3xl animate-fadeInUp', centered && 'mx-auto')}>
          {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
          <h1 className="text-display-xl text-balance">{title}</h1>
          {description && (
            <p className={cn('mt-5 text-lg leading-relaxed text-fg-muted text-pretty max-w-2xl', centered && 'mx-auto')}>
              {description}
            </p>
          )}
          {children && <div className={cn('mt-8 flex flex-wrap gap-3', centered && 'justify-center')}>{children}</div>}
        </div>
      </Container>
    </section>
  );
}
