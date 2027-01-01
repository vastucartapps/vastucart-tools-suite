import React from 'react';
import { Metadata } from 'next';
import { validateLocale } from '@/lib/utils/translations';
import { ChaldeanResultView } from './ChaldeanResultView';
import '../chaldean-tool.css';
import { resultMetadata } from '@/lib/seo/result-metadata';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return resultMetadata(locale === 'hi' ? 'आपका कैल्डियन नेम नंबर परिणाम' : 'Your Chaldean Name Number Reading');
}

export default async function ChaldeanResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  return <ChaldeanResultView locale={locale} />;
}
