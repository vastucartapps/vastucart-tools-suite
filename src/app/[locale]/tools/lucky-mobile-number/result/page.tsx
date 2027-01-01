import React from 'react';
import type { Metadata } from 'next';
import { validateLocale } from '@/lib/utils/translations';
import { MobileResultView } from './MobileResultView';
import '../lucky-mobile-tool.css';
import { resultMetadata } from '@/lib/seo/result-metadata';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return resultMetadata(locale === 'hi' ? 'आपका शुभ मोबाइल नंबर परिणाम' : 'Your Lucky Mobile Number Reading');
}

export default async function LuckyMobileResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  return <MobileResultView locale={locale} />;
}
