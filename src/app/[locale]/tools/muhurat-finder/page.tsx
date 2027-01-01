import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { MUHURAT_RULES } from '@/lib/astrology/data/muhurat-rules';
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
import { MuhuratForm } from './MuhuratForm';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 3600;

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: 'tools.muhurat.muhuratFinder' });
  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords').split(', '),
    alternates: {
      canonical: locale === 'en' ? '/tools/muhurat-finder' : `/${locale}/tools/muhurat-finder`,
      languages: { en: '/tools/muhurat-finder', hi: '/hi/tools/muhurat-finder', 'x-default': '/tools/muhurat-finder' },
    },
    openGraph: {
      title: t('meta.title'), description: t('meta.description'), type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/muhurat-finder' : `https://www.vastucart.in/${locale}/tools/muhurat-finder`,
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/muhurat-finder/hero.webp', width: 1200, height: 630, alt: t('meta.title') }],
    },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('meta.description'), images: ['https://www.vastucart.in/images/blog/muhurat-finder/hero.webp'] },
  };
}

export default async function MuhuratFinderPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.muhurat.muhuratFinder' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/muhurat-finder' : 'https://www.vastucart.in/tools/muhurat-finder';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="muhurat-finder"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'शुभ मुहूर्त' : 'Muhurat'}
        categorySlug="muhurat"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/muhurat-finder/hero.webp"
      />

      <section className="b1-hero">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/muhurat-finder/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'शुभ मुहूर्त' : 'Muhurat Finder'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'वैदिक पंचांग समय' : 'Vedic Electional Timing'}</p>
            <h1 className="b1-h1">{isHi ? 'शुभ मुहूर्त खोजक' : 'Shubh Muhurat Finder'}</h1>
            <p className="b1-sub">
              {isHi
                ? 'विवाह, गृह प्रवेश, वाहन खरीद, व्यापार आरंभ व सभी प्रमुख कार्यों के लिए पंचांग-आधारित सटीक शुभ समय खोजें — राहु काल स्वतः हटाकर।'
                : 'Calculate real sunrise-based auspicious windows for marriage, Griha Pravesh, vehicle purchase & business launch — Rahu Kaal & closed seasons excluded.'}
            </p>
          </div>
        </div>
      </section>

      <div className="vc-trust-strip" role="list">
        <div className="ts-wrap">
          <div className="vc-trust-row">
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /><path d="M12 20C8 17 4.5 13 4 8c4 1 7 4.5 8 12Z" /><path d="M12 20c4-3 7.5-7 8-12-4 1-7 4.5-8 12Z" /></svg><span>{isHi ? 'वास्तविक सूर्योदय पंचांग' : 'Sunrise-based panchang'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'राहु काल स्वतः बाहर' : 'Rahu Kaal removed'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निशुल्क व तुरंत' : 'Free & instant'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'खरमास व चातुर्मास जाँच' : 'Closed-season aware'}</span></span>
          </div>
        </div>
      </div>

      <section className="b1-form-wrap">
        <div className="ts-wrap">
          <MuhuratForm locale={locale} />
        </div>
      </section>

      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'शामिल शुभ अवसर' : 'Supported Muhurat Categories'}</h2><span className="ln r" /></div>
          <div className="b1-3col">
            {MUHURAT_RULES.map((r, i) => (
              <article key={r.id} className={`b1-lux${i % 4 === 0 ? ' b1-lux--warm' : i % 4 === 3 ? ' b1-lux--dark' : ''}`} style={{ padding: 20 }}>
                <div className="b1-lux-head" style={{ justifyContent: 'space-between' }}>
                  <div><p className="b1-lux-eye">{isHi ? 'मुहूर्त श्रेणी' : 'Occasion'}</p><h3 className="b1-lux-title" style={{ fontSize: 19 }}>{r.name[locale]}</h3></div>
                  <LotusFlourish size={15} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HowWeCalculate
        heading={isHi ? 'मुहूर्त की गणना कैसे होती है' : 'How muhurats are calculated'}
        subtitle={isHi ? 'सबसे पहले वर्जित काल (खरमास, चातुर्मास, अस्त ग्रह) हटाए जाते हैं, फिर पाँचों पंचांग अंग जाँचे जाते हैं।' : 'We exclude closed seasons first, check all five panchang limbs, then subtract Rahu Kaal, Yamaganda & Gulika Kaal.'}
        steps={[
          { number: '1', title: isHi ? 'वर्जित ऋतु जाँच' : 'Filter closed seasons', description: isHi ? 'खरमास, चातुर्मास, अधिक मास, शुक्र/गुरु अस्त व पितृ पक्ष।' : 'Skip Kharmas, Chaturmas, Adhika masa, combust Venus/Jupiter & Pitru Paksha.' },
          { number: '2', title: isHi ? 'पंचांग शुद्धि' : 'Check 5 panchang limbs', description: isHi ? 'तिथि, नक्षत्र, योग, करण और वार की अनुकूलता।' : 'Keep spans matching occasion-specific nakshatra, tithi, yoga & weekday.' },
          { number: '3', title: isHi ? 'अशुभ काल हटाएँ' : 'Subtract avoid periods', description: isHi ? 'राहु काल, यमगंड और गुलिक काल घटाकर सटीक समय।' : 'Carve out Rahu Kaal, Yamaganda & Gulika Kaal to return exact windows.' },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={isHi ? ['शहर के सूर्योदय व सूर्यास्त', 'अभिजीत मुहूर्त संकेत', 'उत्तम / शुभ / सामान्य ग्रेडिंग'] : ['City sunrise & sunset basis', 'Abhijit Muhurat overlap tags', 'Graded Excellent / Good / Acceptable']}
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={isHi ? 'यह शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। विवाह जैसे बड़े संस्कारों में स्थानीय पुरोहित से व्यक्तिगत कुंडली भी मिलवाएँ।' : 'For educational and informational purposes only — consult a family priest for birth-chart-specific wedding muhurats.'}
        samplePlate="5 LIMBS"
        sampleTiles={[{ ch: 'T', val: 1 }, { ch: 'N', val: 2 }, { ch: 'Y', val: 3 }, { ch: 'K', val: 4 }]}
        sampleCoreNumber="5"
      />

      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="muhurat-finder" locale={locale} />
      </div>

      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={isHi ? 'गृह प्रवेश, विवाह मुहूर्त, राहु काल और अभिजीत समय से जुड़े प्रश्न।' : 'Common questions about shubh muhurat, Abhijit & closed seasons.'}
        faqs={faqs}
        helpCard={{ title: isHi ? 'गृह वास्तु भी देखें?' : 'Preparing for Griha Pravesh?', description: isHi ? 'नए घर के हर कमरे के लिए दिशा और रंग सलाहकार खोलें।' : 'Check room directions, colours & remedies with Room Advisor.', ctaLabel: isHi ? 'रूम सलाहकार खोलें' : 'Open Room Advisor', ctaHref: isHi ? '/hi/tools/room-advisor' : '/tools/room-advisor' }}
      />

      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={isHi ? 'यह निशुल्क शुभ मुहूर्त खोजक परिवार के साथ साझा करें ताकि वे किसी भी अवसर के लिए सटीक समय देख सकें।' : 'Share this free Shubh Muhurat Finder so family and friends can plan ceremonies around real sunrise timings.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'शुभ मुहूर्त खोजक' : 'Shubh Muhurat Finder'}
        cardSub={isHi ? 'पंचांग आधारित सटीक समय' : 'Rahu Kaal Free Windows'}
        cardImageSrc="/images/dynamic/tools/muhurat-finder/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'विवाह, गृह प्रवेश और शुभ कार्यों के लिए पंचांग मुहूर्त निशुल्क खोजें:' : 'Find sunrise-based shubh muhurat timings free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
        subtitle={isHi ? 'वास्तु रूम सलाहकार, घर नंबर, शुभ वाहन और शुभ अंक भी देखें।' : 'Explore Room Advisor, House Number, Lucky Vehicle & Lucky Number.'}
        variant="four-up"
        items={[
          { id: 'room-advisor', name: isHi ? 'रूम सलाहकार' : 'Room Advisor', description: isHi ? 'गृह वास्तु रंग व दिशा।' : 'Room placement & paint tips.', categoryLabel: isHi ? 'श्रेणी: वास्तु' : 'Category: Vastu', inputLabel: isHi ? 'इनपुट: कमरा + दिशा' : 'Input: Room + Zone', href: isHi ? '/hi/tools/room-advisor' : '/tools/room-advisor', imageSrc: '/images/dynamic/tools/room-advisor/hero-wide.webp' },
          { id: 'house-number', name: isHi ? 'घर नंबर वास्तु' : 'House Number', description: isHi ? 'फ्लैट नंबर अनुकूलता।' : 'Check address harmony.', categoryLabel: isHi ? 'श्रेणी: वास्तु' : 'Category: Vastu', inputLabel: isHi ? 'इनपुट: पता' : 'Input: Address', href: isHi ? '/hi/tools/house-number' : '/tools/house-number', imageSrc: '/images/dynamic/tools/house-number/hero-wide.webp' },
          { id: 'lucky-vehicle-number', name: isHi ? 'शुभ वाहन संख्या' : 'Lucky Vehicle', description: isHi ? 'गाड़ी नंबर जाँचें।' : 'Score your vehicle plate.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: नंबर + DOB' : 'Input: Plate + DOB', href: isHi ? '/hi/tools/lucky-vehicle-number' : '/tools/lucky-vehicle-number', imageSrc: '/images/dynamic/tools/vehicle/hero.webp' },
          { id: 'lucky-number', name: isHi ? 'शुभ अंक' : 'Lucky Number', description: isHi ? '1–31 शुभ तारीख कैलेंडर।' : 'Personal lucky dates.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB' : 'Input: Birth Date', href: isHi ? '/hi/tools/lucky-number' : '/tools/lucky-number', imageSrc: '/images/dynamic/tools/lucky-number/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। गणनाएँ पारंपरिक पंचांग नियमों पर आधारित हैं।' : 'For educational and informational purposes only. Timings follow traditional panchang electional rules.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
