import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { validateLocale } from '@/lib/utils/translations';
import { SadeSatiResultView } from './SadeSatiResultView';
import '@/components/heritage/batch1-tools.css';
import { resultMetadata } from '@/lib/seo/result-metadata';

interface Props { params: Promise<{ locale: string }>; }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return resultMetadata(locale === 'hi' ? 'आपकी शनि साढ़े साती रिपोर्ट' : 'Your Sade Sati Transit Report');
}
export default async function SadeSatiResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  return <SadeSatiResultView locale={locale} />;
}
