import React from 'react';
import type { Metadata } from 'next';
import { validateLocale } from '@/lib/utils/translations';
import { MobileResultView } from './MobileResultView';
import '../lucky-mobile-tool.css';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const isHi = locale === 'hi';
  return {
    title: { absolute: isHi ? 'आपका शुभ मोबाइल नंबर परिणाम | VastuCart' : 'Your Lucky Mobile Number Reading | VastuCart' },
    description: isHi
      ? 'आपके मोबाइल नंबर का कुल योग, स्वामी ग्रह, जन्म तिथि स्कोर और दो नंबरों की तुलना।'
      : 'Your private mobile number numerology reading, ruling planet, birth-date compatibility score, and side-by-side comparison.',
    robots: { index: false, follow: true },
  };
}

export default async function LuckyMobileResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  return <MobileResultView locale={locale} />;
}
