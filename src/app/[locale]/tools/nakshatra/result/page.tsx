import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { validateLocale } from '@/lib/utils/translations';
import { NakshatraResultView } from './NakshatraResultView';
import '@/components/heritage/batch1-tools.css';

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  return {
    title: { absolute: locale === 'hi' ? 'आपका जन्म नक्षत्र विश्लेषण | VastuCart' : 'Your Nakshatra (Birth Star) Reading | VastuCart' },
    robots: { index: false, follow: true },
  };
}

export default async function NakshatraResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  return <NakshatraResultView locale={locale} />;
}
