import type { Metadata } from 'next';
import React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { RajYogaResultView } from './RajYogaResultView';
import '@/components/heritage/batch1-tools.css';
import { resultMetadata } from '@/lib/seo/result-metadata';

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return resultMetadata(locale === 'hi' ? 'आपके राजयोग परिणाम' : 'Your Raj Yoga Analysis');
}

export default async function RajYogaResultPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <RajYogaResultView locale={locale === 'hi' ? 'hi' : 'en'} />;
}
