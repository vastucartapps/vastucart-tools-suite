import React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { MarriageTimingResultView } from './MarriageTimingResultView';
import '@/components/heritage/batch1-tools.css';

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return {
    title: { absolute: locale === 'hi' ? 'आपके विवाह समय परिणाम | VastuCart' : 'Your Marriage Timing Report | VastuCart' },
    robots: { index: false, follow: false },
  };
}

export default async function MarriageTimingResultPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <MarriageTimingResultView locale={locale === 'hi' ? 'hi' : 'en'} />;
}
