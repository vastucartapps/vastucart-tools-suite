import React from 'react';
import type { Metadata } from 'next';
import { validateLocale } from '@/lib/utils/translations';
import { LuckyNumberResultView } from './LuckyNumberResultView';
import '../lucky-number-tool.css';
import { resultMetadata } from '@/lib/seo/result-metadata';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return resultMetadata(locale === 'hi' ? 'आपके शुभ अंक परिणाम' : 'Your Personal Lucky Numbers Reading');
}

export default async function LuckyNumberResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  return <LuckyNumberResultView locale={locale} />;
}
