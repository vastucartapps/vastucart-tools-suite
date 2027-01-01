import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { toolCategoryPath } from '@/config/routes';
import { validateLocale } from '@/lib/utils/translations';
import { ToolPageEntityGraph } from '@/components/seo/entity-graph';
import { ToolTakeaway } from '@/components/tools/tool-takeaway';
import { FAQSection } from '@/components/tools/faq-section';
import { HowWeCalculate, ShareToolOrResult, ContinueExploration, LegalDisclaimerBanner } from '@/components/heritage';
import { BirthAstroForm } from '@/components/heritage/BirthAstroForm';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 3600;
interface Props { params: Promise<{ locale: string }>; }

const RAJ_PILLARS = [
  { key: 'kt', en: 'Kendra–Trikona', hi: 'केंद्र–त्रिकोण', descEn: 'Lords of angular (1, 4, 7, 10) and trine (1, 5, 9) houses uniting by conjunction, aspect, or exchange.', descHi: 'केंद्र (1, 4, 7, 10) व त्रिकोण (1, 5, 9) स्वामियों का युति, दृष्टि या परिवर्तन योग।' },
  { key: 'gk', en: 'Gaja Kesari', hi: 'गजकेसरी योग', descEn: 'Jupiter positioned in a kendra (1, 4, 7, 10) from the natal Moon — clarity, reputation & resilience.', descHi: 'चंद्र से केंद्र (1, 4, 7, 10) में बृहस्पति — विवेक, प्रतिष्ठा और धैर्य।' },
  { key: 'pm', en: 'Panch Mahapurusha', hi: 'पंच महापुरुष', descEn: 'Mars, Mercury, Jupiter, Venus, or Saturn in own/exalted sign inside a kendra house.', descHi: 'मंगल, बुध, गुरु, शुक्र या शनि स्वराशि/उच्च राशि में केंद्र भाव में।' },
  { key: 'dl', en: 'Dhana & Lakshmi', hi: 'धन व लक्ष्मी योग', descEn: 'Wealth-axis links joining 1st, 2nd, 5th, 9th & 11th house lords for sustained prosperity.', descHi: 'लग्न, द्वितीय, पंचम, नवम व एकादश भाव के स्वामियों का शुभ संबंध।' },
  { key: 'vip', en: 'Viparita Raj Yoga', hi: 'विपरीत राजयोग', descEn: '6th, 8th, or 12th house lords placed inside dusthana houses — rising through adversity.', descHi: 'छठे, आठवें व बारहवें भाव स्वामियों का त्रिक भावों में होना — संकट से उत्कर्ष।' },
  { key: 'nb', en: 'Neecha Bhanga', hi: 'नीच भंग राजयोग', descEn: 'Classical cancellation of debilitation turning early setbacks into durable mastery.', descHi: 'नीच ग्रह की कमज़ोरी का भंग होकर अनुभव व कौशल द्वारा उत्थान।' },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: 'tools.astrology.rajYoga' });
  const title = t('meta.title');
  const description = t('description');
  return {
    title: { absolute: title },
    description,
    keywords: t('meta.keywords').split(', '),
    alternates: {
      canonical: locale === 'en' ? '/tools/raj-yoga' : `/${locale}/tools/raj-yoga`,
      languages: { en: '/tools/raj-yoga', hi: '/hi/tools/raj-yoga', 'x-default': '/tools/raj-yoga' },
    },
    openGraph: {
      title, description, type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/raj-yoga' : `https://www.vastucart.in/${locale}/tools/raj-yoga`,
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/raj-yoga/hero.webp', width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['https://www.vastucart.in/images/blog/raj-yoga/hero.webp'] },
  };
}

export default async function RajYogaPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.astrology.rajYoga' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/raj-yoga' : 'https://www.vastucart.in/tools/raj-yoga';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph locale={locale} toolSlug="raj-yoga" toolName={t('meta.title')} toolDescription={t('description')} categoryName={isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology'} categorySlug="astrology" faqs={faqs} heroImageUrl="https://www.vastucart.in/images/blog/raj-yoga/hero.webp" />
      <section className="b1-hero">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/raj-yoga/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
            <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
            <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
            <Link href={toolCategoryPath('astrology')}>{isHi ? 'ज्योतिष' : 'Astrology'}</Link><span aria-hidden="true">/</span>
            <span>{isHi ? 'राजयोग' : 'Raj Yoga'}</span>
          </nav>
          <p className="b1-eye">{isHi ? 'शास्त्रीय राजयोग व शक्ति परीक्षण' : 'Classical Raj Yogas & Strength'}</p>
          <h1 className="b1-h1">{isHi ? 'राजयोग कैलकुलेटर' : 'Raj Yoga Calculator'}</h1>
          <p className="b1-sub">{isHi ? 'अपनी कुंडली में केंद्र-त्रिकोण, गजकेसरी, पंच महापुरुष, धन, लक्ष्मी व नीच भंग राजयोग — शक्ति स्तर और सक्रिय दशा समय सहित जानें।' : 'Discover every Raj Yoga in your Janam Kundli — Kendra–Trikona, Gaja Kesari, Panch Mahapurusha, Dhana, Viparita & Neecha Bhanga — with strength & active dasha timing.'}</p>
        </div></div>
      </section>

      <div className="vc-trust-strip" role="list"><div className="ts-wrap"><div className="vc-trust-row">
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'लाहिड़ी अयनांश' : 'Lahiri Ayanamsa'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'शक्ति व योगकारक जाँच' : 'Strength & Yogakaraka'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg><span>{isHi ? 'सक्रिय दशा समय' : 'Active dasha window'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निशुल्क व निजी' : 'Private on this device'}</span></span>
      </div></div></div>

      <section className="b1-form-wrap"><div className="ts-wrap">
        <BirthAstroForm locale={locale} slug="raj-yoga" imageSrc="/images/dynamic/tools/raj-yoga/hero.webp" eyebrow={isHi ? '01 · सटीक जन्म विवरण दर्ज करें' : '01 · Enter Birth Date, Time & Place'} ctaLabel={isHi ? 'मेरे राजयोग जाँचें →' : 'Check My Raj Yogas →'} busyLabel={isHi ? 'कुंडली विश्लेषण हो रहा है…' : 'Analyzing yogas…'} privacyNote={isHi ? 'आपका जन्म विवरण केवल इसी ब्राउज़र टैब में रहता है।' : 'Birth details stay strictly private in this browser tab.'} />
      </div></section>

      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? '6 प्रमुख शास्त्रीय राजयोग श्रेणियाँ' : 'Six Classical Raj Yoga Pillars'}</h2><span className="ln r" /></div>
        <div className="b1-3col">
          {RAJ_PILLARS.map((p, i) => (
            <article key={p.key} className={`b1-lux${i % 3 === 0 ? ' b1-lux--dark' : i % 3 === 1 ? ' b1-lux--emerald' : ' b1-lux--warm'}`} style={{ padding: 20 }}>
              <p className="b1-lux-eye">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="b1-lux-title" style={{ fontSize: 19, marginBottom: 6 }}>{isHi ? p.hi : p.en}</h3>
              <p className="b1-lux-text">{isHi ? p.descHi : p.descEn}</p>
            </article>
          ))}
        </div>
      </div></section>

      <section className="b1-band"><div className="b1-in"><ToolTakeaway slug="raj-yoga" locale={locale} /></div></section>
      <HowWeCalculate heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'} subtitle={isHi ? 'केंद्र-त्रिकोण संबंध, ग्रह की उच्च/स्व/नीच स्थिति, अस्त अवस्था और दशा सक्रियण से प्रत्येक राजयोग जाँचा जाता है।' : 'Exact planetary dignity, combustion checks, Yogakaraka rulership, and upcoming Vimshottari sub-period activation.'} steps={[{ number: '1', title: isHi ? 'लाहिड़ी ग्रह गणना' : 'Lahiri sidereal chart', description: isHi ? 'सटीक देशांतर व लग्न भाव निकालना।' : 'Computes whole-sign houses and exact planetary longitudes.' }, { number: '2', title: isHi ? 'योग व शक्ति परीक्षण' : 'Yoga & strength audit', description: isHi ? 'कमज़ोर व अस्त ग्रहों को स्पष्ट अलग करना।' : 'Grades each formed yoga Strong, Average, or Weak by dignity.' }, { number: '3', title: isHi ? 'सक्रिय दशा समय' : 'Active dasha window', description: isHi ? 'योग के ग्रहों की अगली अंतर्दशा अवधि दिखाना।' : 'Pinpoints when the forming planets run in your next 30 years.' }]} considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'} considers={isHi ? ['केंद्र–त्रिकोण, गजकेसरी, पंच महापुरुष व धन योग', 'योगकारक ग्रह और अस्त/नीच भंग नियम', 'आगामी 30 वर्षों में सक्रिय अंतर्दशा'] : ['Kendra–Trikona, Gaja Kesari, Panch Mahapurusha & Dhana yogas', 'Yogakaraka rulership, combustion & Neecha Bhanga', 'Next active Vimshottari sub-period within 30 years']} limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'} limitationsText={isHi ? 'यह शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। योग का वास्तविक फल संपूर्ण जन्म कुंडली और दशा क्रम पर निर्भर करता है।' : 'For educational and informational purposes only — real-world expression depends on full-chart strength and active dasha.'} samplePlate="RAJ YOGA" sampleTiles={[{ ch: 'K', val: 1 }, { ch: 'T', val: 9 }, { ch: 'D', val: 10 }]} sampleCoreNumber="9" />
      <FAQSection variant="heritage" eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'} title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'} intro={isHi ? 'राजयोग निर्माण, शक्ति, नीच भंग और सक्रियण समय से जुड़े सामान्य प्रश्न।' : 'Common questions on Raj Yoga formation, strength grading & activation timing.'} faqs={faqs} helpCard={{ title: isHi ? 'सभी योग एक साथ देखें?' : 'Check all chart yogas?', description: isHi ? 'राजयोग के साथ गुरु चांडाल, अंगारक और परिवर्तन योग भी एक ही स्थान पर जाँचें।' : 'Inspect Raj, Challenging (Guru Chandal, Angarak), and Parivartan exchange yogas together.', ctaLabel: isHi ? 'सभी योग कैलकुलेटर खोलें' : 'Open All Yogas Tool', ctaHref: isHi ? '/hi/tools/yoga-calculator' : '/tools/yoga-calculator' }} />
      <ShareToolOrResult mode="tool" heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'} subtitle={isHi ? 'यह निशुल्क राजयोग कैलकुलेटर मित्रों व परिवार के साथ साझा करें ताकि वे भी अपनी कुंडली के राजयोग, योगकारक ग्रह और सक्रिय दशा समय निशुल्क देख सकें। सभी गणनाएँ आपके डिवाइस पर निजी रहती हैं।' : 'Share this free Raj Yoga calculator with family and friends so they can discover formed Kendra–Trikona, Gaja Kesari, and Panch Mahapurusha yogas alongside strength ratings and active dasha timing privately on their device.'} cardEyebrow="VastuCart" cardTitle={isHi ? 'राजयोग कैलकुलेटर' : 'Raj Yoga Calculator'} cardSub={isHi ? 'शक्ति व सक्रिय दशा समय सहित' : 'Strength & Timing Analysis'} cardImageSrc="/images/dynamic/tools/raj-yoga/hero.webp" shareUrl={toolUrl} shareText={isHi ? 'अपनी कुंडली में राजयोग और सक्रिय दशा समय निशुल्क जाँचें:' : 'Check all Raj Yogas in your kundli with strength & timing free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'} subtitle={isHi ? 'सभी योग, जन्म कुंडली, महादशा और करियर भविष्यवाणी।' : 'Explore All Yogas, Kundli, Mahadasha & Career Predictor.'} variant="four-up" items={[{ id: 'yoga-calculator', name: isHi ? 'सभी योग कैलकुलेटर' : 'All Yogas Calculator', description: isHi ? 'शुभ, चुनौतीपूर्ण व परिवर्तन योग।' : 'Raj, challenging & exchange.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/yoga-calculator' : '/tools/yoga-calculator', imageSrc: '/images/blog/parivartan-yoga/hero.webp' }, { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक जन्म पत्रिका।' : 'D-1, D-9, D-10 & dashas.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }, { id: 'mahadasha', name: isHi ? 'महादशा कैलकुलेटर' : 'Mahadasha Calculator', description: isHi ? '120-वर्षीय ग्रह दशा।' : 'When yogas activate.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha', imageSrc: '/images/dynamic/tools/mahadasha/hero.webp' }, { id: 'career-predictor', name: isHi ? 'करियर भविष्यवाणी' : 'Career Predictor', description: isHi ? 'दशम भाव व करियर समय।' : 'Job vs business timing.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/career-predictor' : '/tools/career-predictor', imageSrc: '/images/blog/career-predictor/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। योग परिणामों की पुष्टि में संपूर्ण जन्म पत्रिका व दशा क्रम सहायक होते हैं।' : 'For educational and informational purposes only. Traditional Vedic readings interpret yogas in the context of the full chart and active dasha.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
