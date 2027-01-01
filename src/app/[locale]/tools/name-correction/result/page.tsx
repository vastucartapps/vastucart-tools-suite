import React from 'react';
import type { Metadata } from 'next';
import { validateLocale } from '@/lib/utils/translations';
import { NameCorrectionResultView } from './NameCorrectionResultView';
import '@/components/heritage/batch1-tools.css';
import { resultMetadata } from '@/lib/seo/result-metadata';

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return resultMetadata(locale === 'hi' ? 'आपका नाम सुधार परिणाम' : 'Your Name Correction Analysis');
}

export default async function NameCorrectionResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  return <NameCorrectionResultView locale={validateLocale(rawLocale) as 'en' | 'hi'} />;
}
