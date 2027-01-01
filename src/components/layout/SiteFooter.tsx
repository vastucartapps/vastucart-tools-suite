'use client';

import React, { useMemo } from 'react';
import NextLink from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Link as LocaleLink, usePathname } from '@/i18n/navigation';
import { VastuCartFooter } from '@/common/header-footer/VastuCartFooter';
import { buildPortalShellConfig } from '@/config/shell-config';

const SmartShellLink: React.FC<
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
> = ({ href, children, ...rest }) => {
  if (/^https?:\/\//.test(href) || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  if (href === '/hi' || href.startsWith('/hi/') || href === '/') {
    return (
      <NextLink href={href} {...rest}>
        {children}
      </NextLink>
    );
  }
  return (
    <LocaleLink href={href} {...rest}>
      {children}
    </LocaleLink>
  );
};

export function SiteFooter() {
  const t = useTranslations('vcShell');
  const locale = (useLocale() === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  const pathname = usePathname();
  const config = useMemo(() => buildPortalShellConfig(locale, pathname || '/'), [locale, pathname]);

  return (
    <VastuCartFooter
      config={config}
      t={(key) => {
        try {
          return t(key as Parameters<typeof t>[0]);
        } catch {
          return key;
        }
      }}
      excludeCurrentSite={true}
      LinkComponent={SmartShellLink}
    />
  );
}
