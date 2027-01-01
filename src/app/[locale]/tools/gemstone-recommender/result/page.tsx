import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { validateLocale } from '@/lib/utils/translations';
import { GemstoneResultView } from './GemstoneResultView';
import '@/components/heritage/batch1-tools.css';

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  return {
    title: { absolute: locale === 'hi' ? 'आपकी शुभ रत्न रिपोर्ट | VastuCart' : 'Your Gemstone Recommendation | VastuCart' },
    robots: { index: false, follow: true },
  };
}

export default async function GemstoneResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  return <GemstoneResultView locale={locale} />;
}
