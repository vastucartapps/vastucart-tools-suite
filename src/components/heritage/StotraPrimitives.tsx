import React from 'react';
import { Link } from '@/i18n/navigation';

export function HnBreadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="hn-crumbs" aria-label="Breadcrumb">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${i}`}>
            {i > 0 && <span className="sep" aria-hidden="true" />}
            {item.href && !isLast ? (
              <Link href={item.href}>
                {i === 0 && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5Z" />
                  </svg>
                )}
                <span>{item.label}</span>
              </Link>
            ) : (
              <span aria-current={isLast ? 'page' : undefined}>{item.label}</span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export interface RibbonStat {
  value: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  active?: boolean;
  compact?: boolean;
}

export function HnRibbon({ stats, ariaLabel }: { stats: RibbonStat[]; ariaLabel: string }) {
  return (
    <div className="hn-ribbon-wrap">
      <div
        className="hn-ribbon"
        role="region"
        aria-label={ariaLabel}
        style={{ '--hn-cols': stats.length } as React.CSSProperties}
      >
        {stats.map((s) => {
          const inner = (
            <>
              <span className="hn-rstat-ico" aria-hidden="true">{s.icon}</span>
              <span className="hn-rstat-txt">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </span>
            </>
          );
          const cls = `hn-rstat${s.compact ? ' hn-rstat--compact' : ''}${s.active ? ' is-active' : ''}`;
          return s.href ? (
            <Link key={`${s.label}-${s.value}`} href={s.href} className={cls}>{inner}</Link>
          ) : (
            <div key={`${s.label}-${s.value}`} className={cls}>{inner}</div>
          );
        })}
      </div>
    </div>
  );
}

export function HnLotusMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2c-2.6 4.2-2.6 8.2 0 12 2.6-3.8 2.6-7.8 0-12Z" />
      <path d="M14 14c-3.8-2-6.2-5.2-6.2-9.2 3.2 1.4 5.2 4.4 6.2 9.2ZM14 14c3.8-2 6.2-5.2 6.2-9.2-3.2 1.4-5.2 4.4-6.2 9.2Z" />
      <path d="M4 17c3.6 1 16.4 1 20 0" />
    </svg>
  );
}
