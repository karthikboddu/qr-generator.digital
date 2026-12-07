import { Link } from 'react-router-dom';
import { cn } from './cn';

/** Brand mark: a minimal QR finder pattern. Pure SVG, inherits currentColor. */
export function LogoMark({ size = 24, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="1" y="1" width="22" height="22" rx="6" fill="currentColor" />
      <rect x="5" y="5" width="6" height="6" rx="1.5" className="fill-canvas" />
      <rect x="7" y="7" width="2" height="2" rx=".5" fill="currentColor" />
      <rect x="13" y="5" width="6" height="6" rx="1.5" className="fill-canvas" />
      <rect x="15" y="7" width="2" height="2" rx=".5" fill="currentColor" />
      <rect x="5" y="13" width="6" height="6" rx="1.5" className="fill-canvas" />
      <rect x="7" y="15" width="2" height="2" rx=".5" fill="currentColor" />
      <rect x="13" y="13" width="2.5" height="2.5" rx=".6" className="fill-canvas" />
      <rect x="16.5" y="16.5" width="2.5" height="2.5" rx=".6" className="fill-canvas" />
    </svg>
  );
}

export default function Logo({ className, to = '/' }) {
  return (
    <Link to={to} className={cn('group inline-flex items-center gap-2 text-fg', className)} aria-label="QR Gen home">
      <LogoMark size={24} />
      <span className="text-[15px] font-semibold tracking-[-0.02em]">QR Gen</span>
    </Link>
  );
}
