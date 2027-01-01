import type { Metadata } from 'next';
import React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { YogaResultView } from './YogaResultView';
import '@/components/heritage/batch1-tools.css';
import { resultMetadata } from '@/lib/seo/result-metadata';

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return resultMetadata(locale === 'hi' ? 'आपके कुंडली योग परिणाम' : 'Your Kundli Yogas Report');
}

export default async function YogaResultPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <YogaResultView locale={locale === 'hi' ? 'hi' : 'en'} />;
}
