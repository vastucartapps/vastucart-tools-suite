import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { validateLocale } from '@/lib/utils/translations';
import { MahadashaResultView } from './MahadashaResultView';
import '@/components/heritage/batch1-tools.css';

interface Props { params: Promise<{ locale: string }>; }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  return { title: { absolute: locale === 'hi' ? 'आपकी महादशा समयरेखा | VastuCart' : 'Your Mahadasha Timeline | VastuCart' }, robots: { index: false, follow: true } };
}
export default async function MahadashaResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  return <MahadashaResultView locale={locale} />;
}
