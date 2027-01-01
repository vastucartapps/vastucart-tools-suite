import React from 'react';
import type { Metadata } from 'next';
import { validateLocale } from '@/lib/utils/translations';
import { BankResultView } from './BankResultView';
import '../lucky-bank-tool.css';
import { resultMetadata } from '@/lib/seo/result-metadata';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return resultMetadata(locale === 'hi' ? 'आपका शुभ बैंक खाता नंबर परिणाम' : 'Your Bank Account Numerology Reading');
}

export default async function LuckyBankAccountResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  return <BankResultView locale={locale} />;
}
