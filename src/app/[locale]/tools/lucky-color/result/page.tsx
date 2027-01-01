import React from 'react';
import { Metadata } from 'next';
import { validateLocale } from '@/lib/utils/translations';
import { LuckyColorResultView } from './LuckyColorResultView';
import '../lucky-color-tool.css';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const isHi = locale === 'hi';
  return {
    title: { absolute: isHi ? 'आपका शुभ रंग परिणाम | VastuCart' : 'Your Personal Lucky Colour Reading | VastuCart' },
    description: isHi
      ? 'आपकी जन्म तिथि और नाम के आधार पर प्राथमिक, द्वितीयक, जीवन-क्षेत्र, साप्ताहिक, मौसमी और इस वर्ष का पावर रंग।'
      : 'Your private Vedic numerology colour palette covering primary shades, life areas, 7-day auspicious picks, seasonal colours, home decor, workwear, and Personal Year power colour.',
    robots: { index: false, follow: true },
  };
}

export default async function LuckyColorResultPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  return <LuckyColorResultView locale={locale} />;
}
