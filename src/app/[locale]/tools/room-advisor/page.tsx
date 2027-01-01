import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { toolCategoryPath } from '@/config/routes';
import { getAllRoomTypes } from '@/lib/vastu/room-advisor';
import { validateLocale } from '@/lib/utils/translations';
import { ToolPageEntityGraph } from '@/components/seo/entity-graph';
import { ToolTakeaway } from '@/components/tools/tool-takeaway';
import { FAQSection } from '@/components/tools/faq-section';
import {
  HowWeCalculate,
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish,
} from '@/components/heritage';
import { RoomAdvisorForm } from './RoomAdvisorForm';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 3600;

interface Props { params: Promise<{ locale: string }>; }

const QUICK_IDEAL: Record<string, { en: string; hi: string }> = {
  bedroom: { en: 'South-West (Earth)', hi: 'दक्षिण-पश्चिम (पृथ्वी)' },
  kitchen: { en: 'South-East (Fire)', hi: 'दक्षिण-पूर्व (अग्नि)' },
  'living-room': { en: 'North / East (Air)', hi: 'उत्तर / पूर्व (वायु)' },
  bathroom: { en: 'North-West / West', hi: 'उत्तर-पश्चिम / पश्चिम' },
  'pooja-room': { en: 'North-East (Water)', hi: 'उत्तर-पूर्व (ईशान)' },
  study: { en: 'North / East / NE', hi: 'उत्तर / पूर्व / ईशान' },
  dining: { en: 'West / East', hi: 'पश्चिम / पूर्व' },
  entrance: { en: 'North / East / NE', hi: 'उत्तर / पूर्व / ईशान' },
  staircase: { en: 'South / West / SW', hi: 'दक्षिण / पश्चिम / नैऋत्य' },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: 'roomAdvisor' });
  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords'),
    alternates: {
      canonical: locale === 'en' ? '/tools/room-advisor' : `/${locale}/tools/room-advisor`,
      languages: { en: '/tools/room-advisor', hi: '/hi/tools/room-advisor', 'x-default': '/tools/room-advisor' },
    },
    openGraph: {
      title: t('meta.title'), description: t('meta.description'), type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/room-advisor' : `https://www.vastucart.in/${locale}/tools/room-advisor`,
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/room-advisor/hero.webp', width: 1200, height: 630, alt: t('meta.title') }],
    },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('meta.description'), images: ['https://www.vastucart.in/images/blog/room-advisor/hero.webp'] },
  };
}

export default async function RoomAdvisorPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'roomAdvisor' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const rooms = getAllRoomTypes();
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/room-advisor' : 'https://www.vastucart.in/tools/room-advisor';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="room-advisor"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'वास्तु शास्त्र' : 'Vastu Shastra'}
        categorySlug="vastu"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/room-advisor/hero.webp"
      />

      <section className="b1-hero b1-hero--emerald">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/room-advisor/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('vastu')}>{isHi ? 'वास्तु' : 'Vastu'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'रूम सलाहकार' : 'Room Advisor'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'गृह वास्तु मार्गदर्शन' : 'Architectural Vastu'}</p>
            <h1 className="b1-h1">{isHi ? 'वास्तु रूम सलाहकार' : 'Vastu Room Advisor'}</h1>
            <p className="b1-sub">
              {isHi
                ? 'हर कमरे के लिए आदर्श दिशा, शुभ दीवार रंग, फर्नीचर प्लेसमेंट और बिना तोड़-फोड़ वाले व्यावहारिक वास्तु उपाय जानें।'
                : 'Get room-by-room direction scores, paint palettes, furniture placement rules & practical non-structural Vastu remedies.'}
            </p>
          </div>
        </div>
      </section>

      <div className="vc-trust-strip" role="list">
        <div className="ts-wrap">
          <div className="vc-trust-row">
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /><path d="M12 20C8 17 4.5 13 4 8c4 1 7 4.5 8 12Z" /><path d="M12 20c4-3 7.5-7 8-12-4 1-7 4.5-8 12Z" /></svg><span>{isHi ? '9 मुख्य कक्ष प्रकार' : '9 room types'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'फर्नीचर और रंग गाइड' : 'Placement & colour guide'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निशुल्क व निजी' : 'Free & instant'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'बिना तोड़-फोड़ उपाय' : 'Non-structural remedies'}</span></span>
          </div>
        </div>
      </div>

      <section className="b1-form-wrap">
        <div className="ts-wrap">
          <RoomAdvisorForm locale={locale} />
        </div>
      </section>

      {/* SSR Quick Room-to-Direction Reference Matrix */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'कमरे के अनुसार आदर्श दिशा गाइड' : 'Quick Room-by-Room Direction Guide'}</h2><span className="ln r" /></div>
          <div className="b1-3col">
            {rooms.map((r, i) => (
              <article key={r.type} className={`b1-lux${i % 4 === 0 ? ' b1-lux--emerald' : i % 4 === 2 ? ' b1-lux--warm' : ''}`}>
                <div className="b1-lux-head" style={{ justifyContent: 'space-between' }}>
                  <div>
                    <p className="b1-lux-eye">{isHi ? 'आदर्श दिशा' : 'Ideal Direction'}</p>
                    <h3 className="b1-lux-title">{r.name[locale]}</h3>
                  </div>
                  <LotusFlourish size={16} />
                </div>
                <p className="b1-lux-text" style={{ fontWeight: 700 }}>{QUICK_IDEAL[r.type]?.[locale] ?? '—'}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HowWeCalculate
        heading={isHi ? 'यह सलाहकार कैसे काम करता है' : 'How this advisor evaluates rooms'}
        subtitle={isHi ? 'प्रत्येक कमरे के कार्य को पंचतत्व (अग्नि, जल, पृथ्वी, वायु, आकाश) और उसकी आदर्श दिशा से मिलाया जाता है।' : 'Each room’s purpose is balanced against the five Vastu elements and its governing compass zone.'}
        steps={[
          { number: '1', title: isHi ? 'दिशा उपयुक्तता' : 'Zone suitability', description: isHi ? 'कमरे की वर्तमान दिशा को आदर्श, शुभ, स्वीकार्य या बचें में वर्गीकृत।' : 'Score current zone as Ideal, Good, Acceptable, or Avoid.' },
          { number: '2', title: isHi ? 'रंग व प्लेसमेंट' : 'Palette & placement', description: isHi ? 'दिशा के तत्व के अनुरूप शुभ रंग और फर्नीचर स्थान।' : 'Pair recommended paint swatches with exact furniture rules.' },
          { number: '3', title: isHi ? 'सरल सुधार उपाय' : 'Practical remedies', description: isHi ? 'उच्च, मध्यम व सामान्य प्राथमिकता वाले बिना तोड़-फोड़ उपाय।' : 'Actionable high/medium/low-priority fixes for fixed layouts.' },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={isHi ? ['9 मुख्य कक्ष और 9 दिशाएँ', 'पंचतत्व रंग संतुलन', 'प्राथमिकता अनुसार वास्तु उपाय'] : ['9 room types × 9 compass zones', 'Element-aligned colour palettes', 'Item-by-item placement & dos/don’ts']}
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={isHi ? 'यह शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। बड़े निर्माण से पहले वास्तु विशेषज्ञ से नक्शा दिखाएँ।' : 'For educational and informational purposes only — physical sunlight, airflow & structural plans should always be considered.'}
        samplePlate="SE · FIRE"
        sampleTiles={[{ ch: 'K', val: 1 }, { ch: 'I', val: 2 }, { ch: 'T', val: 3 }]}
        sampleCoreNumber="SE"
      />

      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="room-advisor" locale={locale} />
      </div>

      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={isHi ? 'बेडरूम, किचन, पूजा घर और मुख्य द्वार वास्तु से जुड़े प्रश्न।' : 'Common questions about bedroom, kitchen, pooja room & entrance Vastu.'}
        faqs={faqs}
        helpCard={{ title: isHi ? 'घर नंबर भी जाँचें?' : 'Also check your address?', description: isHi ? 'मकान या फ्लैट संख्या का वास्तु विश्लेषण तुरंत देखें।' : 'Score your house or flat number against your birth date.', ctaLabel: isHi ? 'घर नंबर कैलकुलेटर खोलें' : 'Open House Number Tool', ctaHref: isHi ? '/hi/tools/house-number' : '/tools/house-number' }}
      />

      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={isHi ? 'यह निशुल्क वास्तु रूम सलाहकार मित्रों और परिवार के साथ साझा करें ताकि वे अपने हर कमरे के रंग और दिशा सुधार जान सकें।' : 'Share this free Vastu Room Advisor with friends planning a home setup, renovation, or rental move.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'वास्तु रूम सलाहकार' : 'Vastu Room Advisor'}
        cardSub={isHi ? '9 कमरे · रंग, दिशा व उपाय' : 'Placement, Palette & Remedies'}
        cardImageSrc="/images/dynamic/tools/room-advisor/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'हर कमरे के वास्तु रंग, दिशा और प्लेसमेंट उपाय निशुल्क जानें:' : 'Check room-by-room Vastu directions, colours & remedies free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
        subtitle={isHi ? 'घर नंबर, शुभ रंग, मुहूर्त खोजक और शुभ वाहन संख्या भी देखें।' : 'Explore House Number, Lucky Colour, Muhurat Finder & Lucky Vehicle.'}
        variant="four-up"
        items={[
          { id: 'house-number', name: isHi ? 'घर नंबर वास्तु' : 'House Number Vastu', description: isHi ? 'मकान या फ्लैट नंबर की अनुकूलता।' : 'Score address harmony & entrance tips.', categoryLabel: isHi ? 'श्रेणी: वास्तु' : 'Category: Vastu', inputLabel: isHi ? 'इनपुट: पता + DOB' : 'Input: Address + DOB', href: isHi ? '/hi/tools/house-number' : '/tools/house-number', imageSrc: '/images/dynamic/tools/house-number/hero-wide.webp' },
          { id: 'muhurat-finder', name: isHi ? 'शुभ मुहूर्त खोजक' : 'Muhurat Finder', description: isHi ? 'गृह प्रवेश व नए कार्य का शुभ समय।' : 'Find Griha Pravesh & auspicious windows.', categoryLabel: isHi ? 'श्रेणी: मुहूर्त' : 'Category: Muhurat', inputLabel: isHi ? 'इनपुट: अवसर + शहर' : 'Input: Occasion + City', href: isHi ? '/hi/tools/muhurat-finder' : '/tools/muhurat-finder', imageSrc: '/images/dynamic/tools/muhurat-finder/hero-wide.webp' },
          { id: 'lucky-color', name: isHi ? 'शुभ रंग' : 'Lucky Colour', description: isHi ? 'अपने ग्रह अनुसार दीवार व सजावट रंग।' : 'Align home accents with your planet.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB' : 'Input: Birth Date', href: isHi ? '/hi/tools/lucky-color' : '/tools/lucky-color', imageSrc: '/images/dynamic/tools/lucky-color/hero.webp' },
          { id: 'lucky-vehicle-number', name: isHi ? 'शुभ वाहन संख्या' : 'Lucky Vehicle', description: isHi ? 'वाहन पंजीकरण अंक की अनुकूलता।' : 'Check your car or bike plate.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: नंबर + DOB' : 'Input: Plate + DOB', href: isHi ? '/hi/tools/lucky-vehicle-number' : '/tools/lucky-vehicle-number', imageSrc: '/images/dynamic/tools/vehicle/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये सुझाव पारंपरिक वास्तु शास्त्र सिद्धांतों पर आधारित हैं।' : 'For educational and informational purposes only. Based on traditional Vastu Shastra principles.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
