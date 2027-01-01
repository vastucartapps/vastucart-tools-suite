import type { Metadata } from 'next';
import React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { MarriageTimingResultView } from './MarriageTimingResultView';
import '@/components/heritage/batch1-tools.css';
import { resultMetadata } from '@/lib/seo/result-metadata';

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return resultMetadata(locale === 'hi' ? 'आपके विवाह समय परिणाम' : 'Your Marriage Timing Report');
}

export default async function MarriageTimingResultPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <MarriageTimingResultView locale={locale === 'hi' ? 'hi' : 'en'} />;
}
