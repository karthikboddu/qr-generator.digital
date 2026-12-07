import { cn } from './cn';

/** Page-width wrapper. `size="narrow"` for reading-width content. */
export default function Container({ as: Tag = 'div', size = 'default', className, children, ...props }) {
  const widths = {
    default: 'max-w-[1200px]',
    wide: 'max-w-[1320px]',
    narrow: 'max-w-[760px]',
  };
  return (
    <Tag className={cn('mx-auto w-full px-5 sm:px-6 lg:px-8', widths[size], className)} {...props}>
      {children}
    </Tag>
  );
}
