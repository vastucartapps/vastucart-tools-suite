import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { validateLocale } from '@/lib/utils/translations';
import { SadeSatiResultView } from './SadeSatiResultView';
import '@/components/heritage/batch1-tools.css';

interface Props { params: Promise<{ locale: string }>; }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  return { title: { absolute: locale === 'hi' ? 'आपकी शनि साढ़े साती रिपोर्ट | VastuCart' : 'Your Sade Sati Transit Report | VastuCart' }, robots: { index: false, follow: true } };
}
export default async function SadeSatiResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  return <SadeSatiResultView locale={locale} />;
}
