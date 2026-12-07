import { cn } from './cn';
import Container from './Container';

/**
 * Vertical rhythm for marketing sections. Sections are separated by a
 * hairline rather than alternating background colours.
 */
export default function Section({ id, className, containerClassName, size, divider = true, children, ...props }) {
  return (
    <section
      id={id}
      className={cn('relative py-20 sm:py-24 lg:py-28', divider && 'border-t border-line', className)}
      {...props}
    >
      <Container size={size} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}
