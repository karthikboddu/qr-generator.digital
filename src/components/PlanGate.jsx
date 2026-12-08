import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Lock } from 'lucide-react';
import { cn } from './ui';

export function ProBadge({ className }) {
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full border border-brand/20 bg-brand-soft px-2 py-0.5 text-[11px] font-medium text-brand-ink', className)}>
      <Lock size={10} aria-hidden="true" />
      Pro
    </span>
  );
}

/** Inline upgrade prompt. `title` says what is locked; `children` adds detail. */
export function UpgradeNotice({ title, children, className, compact = false }) {
  return (
    <div className={cn('rounded-xl border border-brand/20 bg-brand-soft/60 p-4', compact && 'p-3', className)} role="note">
      <p className="flex items-center gap-2 text-[14px] font-medium text-fg">
        <Lock size={14} className="text-brand-ink" aria-hidden="true" />
        {title}
      </p>
      {children && <p className="mt-1 text-[13px] leading-relaxed text-fg-muted">{children}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        <Link to="/pricing" className="btn-primary btn-sm">
          See Pro
          <ArrowRight size={13} />
        </Link>
        <Link to="/contact" className="btn-secondary btn-sm">Talk to us</Link>
      </div>
    </div>
  );
}

/** "3 of 5 dynamic codes used" bar for Free users. */
export function DynamicUsage({ count, limit, className }) {
  if (limit == null || count == null) return null;
  const pct = Math.min(100, Math.round((count / limit) * 100));
  const full = count >= limit;
  return (
    <div className={cn('text-[13px]', className)}>
      <div className="flex items-center justify-between">
        <span className="text-fg-muted">
          <span className="font-medium text-fg">{Math.min(count, 999)}</span> of {limit} dynamic codes on the Free plan
        </span>
        {full && <Link to="/pricing" className="font-medium text-brand-ink hover:underline">Upgrade</Link>}
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-subtle" role="progressbar" aria-valuenow={count} aria-valuemin={0} aria-valuemax={limit} aria-label="Dynamic codes used">
        <div className={cn('h-full rounded-full', full ? 'bg-warning' : 'bg-fg')} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
