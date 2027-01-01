import React from 'react';
import type { Metadata } from 'next';
import { validateLocale } from '@/lib/utils/translations';
import { LuckyNumberResultView } from './LuckyNumberResultView';
import '../lucky-number-tool.css';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const isHi = locale === 'hi';
  return {
    title: { absolute: isHi ? 'आपके शुभ अंक परिणाम | VastuCart' : 'Your Personal Lucky Numbers Reading | VastuCart' },
    description: isHi
      ? 'आपकी जन्म तिथि से प्राथमिक व द्वितीयक शुभ अंक, 1–31 शुभ तारीख कैलेंडर, दिन, महीने और पर्सनल ईयर।'
      : 'Your private Vedic numerology lucky numbers, 1–31 lucky dates calendar, auspicious days, months, Personal Year, and live number checker.',
    robots: { index: false, follow: true },
  };
}

export default async function LuckyNumberResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  return <LuckyNumberResultView locale={locale} />;
}
