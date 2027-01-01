import React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { YogaResultView } from './YogaResultView';
import '@/components/heritage/batch1-tools.css';

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return {
    title: { absolute: locale === 'hi' ? 'आपके कुंडली योग परिणाम | VastuCart' : 'Your Kundli Yogas Report | VastuCart' },
    robots: { index: false, follow: false },
  };
}

export default async function YogaResultPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <YogaResultView locale={locale === 'hi' ? 'hi' : 'en'} />;
}
