import React from 'react';
import type { Metadata } from 'next';
import { validateLocale } from '@/lib/utils/translations';
import { BankResultView } from './BankResultView';
import '../lucky-bank-tool.css';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const isHi = locale === 'hi';
  return {
    title: { absolute: isHi ? 'आपका शुभ बैंक खाता नंबर परिणाम | VastuCart' : 'Your Bank Account Numerology Reading | VastuCart' },
    description: isHi
      ? 'आपके खाता नंबर का कुल योग, स्वामी ग्रह और जन्म तिथि अनुकूलता — केवल अंतिम 4 अंक प्रदर्शित।'
      : 'Your private bank account numerology reading, ruling planet, and birth-date compatibility (only last 4 digits shown).',
    robots: { index: false, follow: true },
  };
}

export default async function LuckyBankAccountResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  return <BankResultView locale={locale} />;
}
