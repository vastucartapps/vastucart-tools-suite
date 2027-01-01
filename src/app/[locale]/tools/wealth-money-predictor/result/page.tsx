import type { Metadata } from 'next';
import React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { WealthResultView } from './WealthResultView';
import '@/components/heritage/batch1-tools.css';
import { resultMetadata } from '@/lib/seo/result-metadata';

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return resultMetadata(locale === 'hi' ? 'आपकी धन भविष्यवाणी रिपोर्ट' : 'Your Wealth & Money Blueprint');
}

export default async function WealthResultPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <WealthResultView locale={locale === 'hi' ? 'hi' : 'en'} />;
}
