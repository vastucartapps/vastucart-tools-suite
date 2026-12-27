'use client';

import NextLink from 'next/link';
import { usePathname as useNextPathname, useRouter as useNextRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import type { ComponentProps, ReactNode } from 'react';
import { localizePath } from '@/config/routes';
import { defaultLocale } from './request';

type Href = string | { pathname: string; query?: Record<string, string> };

function localize(href: Href, locale: string): Href {
  if (typeof href === 'string') return localizePath(href, locale);
  return { ...href, pathname: localizePath(href.pathname, locale) };
}

type LinkProps = Omit<ComponentProps<typeof NextLink>, 'href'> & {
  href: Href;
  children?: ReactNode;
};

export function Link({ href, ...rest }: LinkProps) {
  const locale = useLocale();
  return <NextLink href={localize(href, locale) as ComponentProps<typeof NextLink>['href']} {...rest} />;
}

export function usePathname(): string {
  const pathname = useNextPathname();
  const locale = useLocale();
  if (locale === defaultLocale) return pathname || '/';
  const prefix = `/${locale}`;
  if (pathname === prefix) return '/';
  if (pathname?.startsWith(`${prefix}/`)) return pathname.slice(prefix.length);
  return pathname || '/';
}

export function useRouter() {
  const router = useNextRouter();
  const currentLocale = useLocale();

  function resolveHref(href: Href, targetLocale?: string): string {
    const loc = targetLocale ?? currentLocale;
    const localized = localize(href, loc);
    return typeof localized === 'string' ? localized : localized.pathname;
  }

  return {
    ...router,
    push: (href: Href, options?: { locale?: string }) => router.push(resolveHref(href, options?.locale)),
    replace: (href: Href, options?: { locale?: string }) => router.replace(resolveHref(href, options?.locale)),
    prefetch: (href: Href, options?: { locale?: string }) => router.prefetch(resolveHref(href, options?.locale)),
  };
}
