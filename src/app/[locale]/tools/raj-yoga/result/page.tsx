import React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { RajYogaResultView } from './RajYogaResultView';
import '@/components/heritage/batch1-tools.css';

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return {
    title: { absolute: locale === 'hi' ? 'आपके राजयोग परिणाम | VastuCart' : 'Your Raj Yoga Analysis | VastuCart' },
    robots: { index: false, follow: false },
  };
}

export default async function RajYogaResultPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <RajYogaResultView locale={locale === 'hi' ? 'hi' : 'en'} />;
}
