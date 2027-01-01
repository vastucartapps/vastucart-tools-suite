import React from 'react';
import { Metadata } from 'next';
import { validateLocale } from '@/lib/utils/translations';
import { LuckyColorResultView } from './LuckyColorResultView';
import '../lucky-color-tool.css';
import { resultMetadata } from '@/lib/seo/result-metadata';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return resultMetadata(locale === 'hi' ? 'आपका शुभ रंग परिणाम' : 'Your Personal Lucky Colour Reading');
}

export default async function LuckyColorResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  return <LuckyColorResultView locale={locale} />;
}
