import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { validateLocale } from '@/lib/utils/translations';
import { HouseNumberResultView } from './HouseNumberResultView';
import '@/components/heritage/batch1-tools.css';
import { resultMetadata } from '@/lib/seo/result-metadata';

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return resultMetadata(locale === 'hi' ? 'आपका घर संख्या वास्तु परिणाम' : 'Your House Number Vastu Result');
}

export default async function HouseNumberResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  return <HouseNumberResultView locale={locale} />;
}
