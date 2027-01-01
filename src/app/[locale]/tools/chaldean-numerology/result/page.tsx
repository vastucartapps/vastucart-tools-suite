import React from 'react';
import { Metadata } from 'next';
import { validateLocale } from '@/lib/utils/translations';
import { ChaldeanResultView } from './ChaldeanResultView';
import '../chaldean-tool.css';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const isHi = locale === 'hi';
  return {
    title: { absolute: isHi ? 'आपका कैल्डियन नेम नंबर परिणाम | VastuCart' : 'Your Chaldean Name Number Reading | VastuCart' },
    description: isHi
      ? 'आपके नाम का कैल्डियन संयुक्त अंक (10–52), मूल ग्रह प्रभाव, विशेषताएँ और सुझाव।'
      : 'Your private Chaldean Name Number breakdown, compound total meaning (10–52), ruling planet, and practical guidance.',
    robots: { index: false, follow: true },
  };
}

export default async function ChaldeanResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  return <ChaldeanResultView locale={locale} />;
}
