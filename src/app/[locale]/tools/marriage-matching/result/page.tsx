import type { Metadata } from 'next';
import React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { MarriageMatchingResultView } from './MarriageMatchingResultView';
import '@/components/heritage/batch1-tools.css';
import { resultMetadata } from '@/lib/seo/result-metadata';

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return resultMetadata(locale === 'hi' ? 'आपका कुंडली मिलान परिणाम' : 'Your Kundli Matching Report');
}

export default async function MarriageMatchingResultPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <MarriageMatchingResultView locale={locale === 'hi' ? 'hi' : 'en'} />;
}
