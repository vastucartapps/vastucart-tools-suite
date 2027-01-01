import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { toolCategoryPath } from '@/config/routes';
import { validateLocale } from '@/lib/utils/translations';
import { ToolPageEntityGraph } from '@/components/seo/entity-graph';
import { ToolTakeaway } from '@/components/tools/tool-takeaway';
import { FAQSection } from '@/components/tools/faq-section';
import { HowWeCalculate, ShareToolOrResult, ContinueExploration, LegalDisclaimerBanner, LotusFlourish } from '@/components/heritage';
import { BirthAstroForm } from '@/components/heritage/BirthAstroForm';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 3600;
interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: 'tools.astrology.manglik' });
  return {
    title: { absolute: t('meta.title') }, description: t('description'), keywords: t('meta.keywords').split(', '),
    alternates: { canonical: locale === 'en' ? '/tools/manglik' : `/${locale}/tools/manglik`, languages: { en: '/tools/manglik', hi: '/hi/tools/manglik', 'x-default': '/tools/manglik' } },
    openGraph: { title: t('meta.title'), description: t('description'), type: 'website', locale: locale === 'hi' ? 'hi_IN' : 'en_US', url: locale === 'en' ? 'https://www.vastucart.in/tools/manglik' : `https://www.vastucart.in/${locale}/tools/manglik`, siteName: 'VastuCart', images: [{ url: 'https://www.vastucart.in/images/blog/manglik/hero.webp', width: 1200, height: 630, alt: t('meta.title') }] },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('description'), images: ['https://www.vastucart.in/images/blog/manglik/hero.webp'] },
  };
}

export default async function ManglikPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.astrology.manglik' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/manglik' : 'https://www.vastucart.in/tools/manglik';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph locale={locale} toolSlug="manglik" toolName={t('meta.title')} toolDescription={t('description')} categoryName={isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology'} categorySlug="astrology" faqs={faqs} heroImageUrl="https://www.vastucart.in/images/blog/manglik/hero.webp" />
      <section className="b1-hero b1-hero--rose">
        <img className="b1-hero-bg" src="/images/dynamic/tools/manglik-dosha/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span><Link href={toolCategoryPath('astrology')}>{isHi ? 'ज्योतिष' : 'Astrology'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'मांगलिक दोष' : 'Manglik Check'}</span></nav>
          <p className="b1-eye">{isHi ? 'त्रि-स्तरीय मंगल दोष जाँच' : 'Lagna · Moon · Venus Check'}</p>
          <h1 className="b1-h1">{isHi ? 'मांगलिक दोष कैलकुलेटर' : 'Manglik Dosha Check'}</h1>
          <p className="b1-sub">{isHi ? 'लग्न, चंद्र और शुक्र तीनों से मंगल दोष की जाँच करें — शास्त्रीय दोष भंग (Cancellation) और सरल उपायों सहित।' : 'Check Mars across Houses 1, 2, 4, 7, 8 & 12 from Lagna, Moon & Venus — including authentic classical cancellations & softenings.'}</p>
        </div></div>
      </section>
      <div className="vc-trust-strip" role="list"><div className="ts-wrap"><div className="vc-trust-row">
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'लग्न + चंद्र + शुक्र' : '3-reference check'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /></svg><span>{isHi ? 'दोष भंग नियम शामिल' : 'Cancellations checked'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निशुल्क व निजी' : 'Private on this device'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'शास्त्रीय उपाय' : 'Classical remedies'}</span></span>
      </div></div></div>
      <section className="b1-form-wrap"><div className="ts-wrap">
        <BirthAstroForm locale={locale} slug="manglik" imageSrc="/images/dynamic/tools/manglik-dosha/hero.webp" eyebrow={isHi ? '01 · सटीक जन्म विवरण दर्ज करें' : '01 · Enter Birth Date, Time & Place'} ctaLabel={isHi ? 'मांगलिक दोष जाँचें →' : 'Check Manglik Dosha →'} busyLabel={isHi ? 'जाँच हो रही है…' : 'Checking chart…'} privacyNote={isHi ? 'आपका जन्म विवरण केवल इसी ब्राउज़र टैब में रहता है।' : 'Birth details stay strictly private in this browser tab.'} />
      </div></section>
      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'संपूर्ण मांगलिक जाँच के 3 आधार' : 'What This Check Verifies'}</h2><span className="ln r" /></div>
        <div className="b1-3col">
          <article className="b1-lux b1-lux--rose"><div className="b1-lux-head"><span className="b1-jewel b1-jewel--gold"><LotusFlourish size={18} /></span><h3 className="b1-lux-title">{isHi ? 'त्रि-स्तरीय गणना' : '3 References'}</h3></div><p className="b1-lux-text">{isHi ? 'लग्न, चंद्र और शुक्र तीनों से 1, 2, 4, 7, 8, 12वें भाव में मंगल की स्थिति।' : 'Evaluates Mars from Lagna, Moon & Venus to grade None, Mild, Medium, or Full.'}</p></article>
          <article className="b1-lux b1-lux--emerald"><div className="b1-lux-head"><span className="b1-jewel b1-jewel--gold">✓</span><h3 className="b1-lux-title">{isHi ? 'दोष भंग (Cancellation)' : 'Classical Exceptions'}</h3></div><p className="b1-lux-text">{isHi ? 'स्वराशि/उच्च मंगल या गुरु की युति/दृष्टि से दोष निरस्त होने की स्पष्ट जाँच।' : 'Checks exalted/own Mars, Jupiter conjunction or aspect & traditional house exceptions.'}</p></article>
          <article className="b1-lux b1-lux--dark"><div className="b1-lux-head"><span className="b1-jewel b1-jewel--terra">ॐ</span><h3 className="b1-lux-title">{isHi ? 'शांत उपाय' : 'Practical Guidance'}</h3></div><p className="b1-lux-text">{isHi ? 'भय नहीं, स्पष्ट कारण और पारंपरिक संतुलित उपाय।' : 'Clear reasoning without fear-mongering — plus classical matching guidance.'}</p></article>
        </div>
      </div></section>
      <HowWeCalculate heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'} subtitle={isHi ? 'मंगल दोष केवल एक भाव से नहीं — लग्न, चंद्र व शुक्र तीनों से और दोष भंग नियमों सहित जाँचा जाता है।' : 'Checks Mars across 1st, 2nd, 4th, 7th, 8th & 12th houses from all three classical references, then applies cancellation rules.'} steps={[{ number: '1', title: isHi ? '3 संदर्भ बिंदु' : '3 house checks', description: isHi ? 'लग्न, चंद्र व शुक्र से मंगल का भाव निकालें।' : 'Measure Mars from Lagna, Moon & Venus.' }, { number: '2', title: isHi ? 'तीव्रता ग्रेड' : 'Severity grade', description: isHi ? '0 नहीं, 1 आंशिक, 2 मध्यम, 3 पूर्ण।' : 'Grade None (0), Mild (1), Medium (2), or Full (3).' }, { number: '3', title: isHi ? 'भंग व अपवाद' : 'Cancel & soften', description: isHi ? 'उच्च/स्वराशि मंगल व गुरु दृष्टि से स्वतः निरस्त।' : 'Apply classical cancellation & softening rules.' }]} considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'} considers={isHi ? ['लग्न, चंद्र व शुक्र गणना', 'गुरु दृष्टि व स्वराशि भंग', 'संतुलित विवाह मिलान सलाह'] : ['Triple Lagna/Moon/Venus matrix', 'Built-in cancellation engine', 'Zero alarmist wording']} limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'} limitationsText={isHi ? 'यह शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। विवाह मिलान हेतु दोनों कुंडलियाँ एक साथ देखें।' : 'For educational and informational purposes only — always evaluate both charts together for marriage.'} samplePlate="1·2·4·7·8·12" sampleTiles={[{ ch: 'L', val: 1 }, { ch: 'M', val: 2 }, { ch: 'V', val: 3 }]} sampleCoreNumber="M" />
      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}><ToolTakeaway slug="manglik" locale={locale} /></div>
      <FAQSection variant="heritage" eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'} title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'} intro={isHi ? 'मांगलिक दोष, आंशिक मंगल, दोष भंग और विवाह से जुड़े प्रश्न।' : 'Common questions about Manglik dosha & classical cancellations.'} faqs={faqs} helpCard={{ title: isHi ? 'दोनों कुंडलियाँ मिलाएँ?' : 'Match both charts?', description: isHi ? '36 गुण अष्टकूट और मंगल/नाड़ी दोष एक साथ जाँचें।' : 'Check 36-guna Ashtakoot compatibility & paired Manglik balance.', ctaLabel: isHi ? 'कुंडली मिलान खोलें' : 'Open Marriage Matching', ctaHref: isHi ? '/hi/tools/marriage-matching' : '/tools/marriage-matching' }} />
      <ShareToolOrResult mode="tool" heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'} subtitle={isHi ? 'यह निशुल्क मांगलिक दोष जाँच टूल परिवार व मित्रों के साथ साझा करें ताकि वे लग्न, चंद्र और शुक्र तीनों दृष्टिकोण से मंगल स्थिति व शास्त्रीय दोष भंग नियम देख सकें। किसी साइन-अप की आवश्यकता नहीं।' : 'Share this free Manglik Dosha Check with family and friends so they can verify Mars from Lagna, Moon, and Venus side-by-side alongside classical cancellations and balanced remedies—completely private with no sign-up required.'} cardEyebrow="VastuCart" cardTitle={isHi ? 'मांगलिक दोष कैलकुलेटर' : 'Manglik Dosha Check'} cardSub={isHi ? 'लग्न, चंद्र, शुक्र + दोष भंग' : 'With Classical Cancellations'} cardImageSrc="/images/dynamic/tools/manglik-dosha/hero.webp" shareUrl={toolUrl} shareText={isHi ? 'दोष भंग नियमों सहित मांगलिक दोष निशुल्क जाँचें:' : 'Check Manglik dosha with classical cancellations free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'} subtitle={isHi ? 'काल सर्प दोष, पितृ दोष, साढ़े साती और कुंडली मिलान भी देखें।' : 'Explore Kaal Sarp, Pitra Dosha, Sade Sati & Marriage Matching.'} variant="four-up" items={[{ id: 'kalsarp-dosha', name: isHi ? 'काल सर्प दोष' : 'Kaal Sarp Dosha', description: isHi ? '12 प्रकार व अंश जाँच।' : '12 types checked by degree.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kalsarp-dosha' : '/tools/kalsarp-dosha', imageSrc: '/images/dynamic/tools/kaal-sarp-dosha/hero.webp' }, { id: 'pitra-dosha', name: isHi ? 'पितृ दोष' : 'Pitra Dosha', description: isHi ? 'कारण व श्राद्ध उपाय।' : 'Signs & traditional rites.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/pitra-dosha' : '/tools/pitra-dosha', imageSrc: '/images/blog/pitra-dosha/hero.webp' }, { id: 'sade-sati', name: isHi ? 'साढ़े साती' : 'Sade Sati', description: isHi ? 'शनि साढ़े साती चरण।' : 'Saturn transit phases.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/sade-sati' : '/tools/sade-sati', imageSrc: '/images/dynamic/tools/sade-sati/hero.webp' }, { id: 'marriage-matching', name: isHi ? 'कुंडली मिलान' : 'Marriage Matching', description: isHi ? '36 गुण अष्टकूट जाँच।' : 'Full 36-guna match.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: दोनों जन्म विवरण' : 'Input: Both Births', href: isHi ? '/hi/tools/marriage-matching' : '/tools/marriage-matching', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
