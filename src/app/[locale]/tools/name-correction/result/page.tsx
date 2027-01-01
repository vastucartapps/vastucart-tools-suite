import React from 'react';
import type { Metadata } from 'next';
import { validateLocale } from '@/lib/utils/translations';
import { NameCorrectionResultView } from './NameCorrectionResultView';
import '@/components/heritage/batch1-tools.css';

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const isHi = validateLocale(rawLocale) === 'hi';
  return {
    title: { absolute: isHi ? 'आपका नाम सुधार परिणाम | VastuCart' : 'Your Name Correction Analysis | VastuCart' },
    description: isHi ? 'आपके नाम का पाइथागोरियन व कैल्डियन स्कोर, सुझाव और लाइव वर्तनी जांच।' : 'Your private name correction scorecard, target numbers, spelling edits & quick tester.',
    robots: { index: false, follow: true },
  };
}

export default async function NameCorrectionResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  return <NameCorrectionResultView locale={validateLocale(rawLocale) as 'en' | 'hi'} />;
}
