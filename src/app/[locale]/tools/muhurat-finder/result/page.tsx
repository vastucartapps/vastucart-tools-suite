import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { validateLocale } from '@/lib/utils/translations';
import { MuhuratResultView } from './MuhuratResultView';
import '@/components/heritage/batch1-tools.css';

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  return {
    title: { absolute: locale === 'hi' ? 'आपके शुभ मुहूर्त परिणाम | VastuCart' : 'Your Shubh Muhurat Results | VastuCart' },
    robots: { index: false, follow: true },
  };
}

export default async function MuhuratResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  return <MuhuratResultView locale={locale} />;
}
