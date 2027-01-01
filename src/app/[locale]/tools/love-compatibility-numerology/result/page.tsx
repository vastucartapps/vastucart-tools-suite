import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { validateLocale } from '@/lib/utils/translations';
import { LoveCompatibilityResultView } from './LoveCompatibilityResultView';
import '@/components/heritage/batch1-tools.css';

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  return {
    title: { absolute: locale === 'hi' ? 'आपका प्रेम अनुकूलता परिणाम | VastuCart' : 'Your Love Compatibility Result | VastuCart' },
    robots: { index: false, follow: true },
  };
}

export default async function LoveCompatibilityResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  return <LoveCompatibilityResultView locale={locale} />;
}
