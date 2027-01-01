import React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { WealthResultView } from './WealthResultView';
import '@/components/heritage/batch1-tools.css';

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return {
    title: { absolute: locale === 'hi' ? 'आपकी धन भविष्यवाणी रिपोर्ट | VastuCart' : 'Your Wealth & Money Blueprint | VastuCart' },
    robots: { index: false, follow: false },
  };
}

export default async function WealthResultPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <WealthResultView locale={locale === 'hi' ? 'hi' : 'en'} />;
}
