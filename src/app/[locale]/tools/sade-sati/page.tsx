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
  const t = await getTranslations({ locale, namespace: 'tools.astrology.sadeSati' });
  return {
    title: { absolute: t('meta.title') }, description: t('meta.description'), keywords: t('meta.keywords').split(', '),
    alternates: { canonical: locale === 'en' ? '/tools/sade-sati' : `/${locale}/tools/sade-sati`, languages: { en: '/tools/sade-sati', hi: '/hi/tools/sade-sati', 'x-default': '/tools/sade-sati' } },
    openGraph: { title: t('meta.title'), description: t('meta.description'), type: 'website', locale: locale === 'hi' ? 'hi_IN' : 'en_US', url: locale === 'en' ? 'https://www.vastucart.in/tools/sade-sati' : `https://www.vastucart.in/${locale}/tools/sade-sati`, siteName: 'VastuCart', images: [{ url: 'https://www.vastucart.in/images/blog/sade-sati/hero.webp', width: 1200, height: 630, alt: t('meta.title') }] },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('meta.description'), images: ['https://www.vastucart.in/images/blog/sade-sati/hero.webp'] },
  };
}

export default async function SadeSatiPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.astrology.sadeSati' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/sade-sati' : 'https://www.vastucart.in/tools/sade-sati';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph locale={locale} toolSlug="sade-sati" toolName={t('meta.title')} toolDescription={t('meta.description')} categoryName={isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology'} categorySlug="astrology" faqs={faqs} heroImageUrl="https://www.vastucart.in/images/blog/sade-sati/hero.webp" />
      <section className="b1-hero b1-hero--slate">
        <img className="b1-hero-bg" src="/images/dynamic/tools/sade-sati/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span><Link href={toolCategoryPath('astrology')}>{isHi ? 'ज्योतिष' : 'Astrology'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'साढ़े साती' : 'Sade Sati'}</span></nav>
          <p className="b1-eye">{isHi ? 'शनि 7.5 वर्ष गोचर चक्र' : 'Saturn 7.5-Year Transit'}</p>
          <h1 className="b1-h1">{isHi ? 'शनि साढ़े साती कैलकुलेटर' : 'Sade Sati Calculator'}</h1>
          <p className="b1-sub">{isHi ? 'अपनी चंद्र राशि से जानें कि शनि की साढ़े साती चल रही है या नहीं, वर्तमान चरण (आरोही/शिखर/अस्त), सटीक तिथियाँ, ढैया और शांति उपाय।' : 'Calculated from Saturn’s real sidereal transit around your Moon sign — showing Rising, Peak & Setting phases, exact dates, Small Panoti & Shani remedies.'}</p>
        </div></div>
      </section>
      <div className="vc-trust-strip" role="list"><div className="ts-wrap"><div className="vc-trust-row">
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg><span>{isHi ? 'वास्तविक शनि गोचर' : 'Live Saturn transit'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? '3 चरण + ढैया जाँच' : '3 phases & Panoti'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'समय अज्ञात विकल्प' : 'Unknown-time option'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'निशुल्क व निजी' : 'Private on this device'}</span></span>
      </div></div></div>
      <section className="b1-form-wrap"><div className="ts-wrap">
        <BirthAstroForm locale={locale} slug="sade-sati" imageSrc="/images/dynamic/tools/sade-sati/hero.webp" eyebrow={isHi ? '01 · जन्म विवरण दर्ज करें (समय वैकल्पिक)' : '01 · Enter Birth Details (time optional)'} ctaLabel={isHi ? 'मेरी साढ़े साती जाँचें →' : 'Check Sade Sati →'} busyLabel={isHi ? 'शनि गोचर जाँचा जा रहा है…' : 'Checking Saturn transit…'} privacyNote={isHi ? 'साढ़े साती चंद्र राशि से गिनी जाती है, सूर्य राशि से नहीं।' : 'Calculated from your Vedic Moon sign (never your Sun sign).'} timeOptional />
      </div></section>
      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'साढ़े साती के तीन चरण' : 'Three Phases of Sade Sati'}</h2><span className="ln r" /></div>
        <div className="b1-3col">
          <article className="b1-lux"><div className="b1-lux-head"><span className="b1-jewel"><LotusFlourish size={18} /></span><h3 className="b1-lux-title">{isHi ? '1. आरोही (12वाँ भाव)' : '1. Rising (12th)'}</h3></div><p className="b1-lux-text">{isHi ? 'चंद्र राशि से एक राशि पहले शनि का लगभग 2.5 वर्ष का प्रवेश।' : 'Saturn transits the 12th sign from your Moon (~2.5 yrs), prompting realignment & expenses.'}</p></article>
          <article className="b1-lux b1-lux--slate"><div className="b1-lux-head"><span className="b1-jewel b1-jewel--gold">★</span><h3 className="b1-lux-title">{isHi ? '2. शिखर (चंद्र राशि)' : '2. Peak (1st)'}</h3></div><p className="b1-lux-text">{isHi ? 'स्वयं जन्म चंद्र राशि पर शनि का सबसे महत्वपूर्ण और निर्णायक चरण।' : 'Saturn crosses your natal Moon (~2.5 yrs) — the core phase of maturity & resilience.'}</p></article>
          <article className="b1-lux b1-lux--warm"><div className="b1-lux-head"><span className="b1-jewel b1-jewel--terra">✓</span><h3 className="b1-lux-title">{isHi ? '3. अस्त (दूसरा भाव)' : '3. Setting (2nd)'}</h3></div><p className="b1-lux-text">{isHi ? 'चंद्र राशि से अगली राशि में समापन चरण — धीरे-धीरे स्थिरता लौटती है।' : 'Saturn exits via the 2nd sign (~2.5 yrs) — rewards steady discipline & closes the cycle.'}</p></article>
        </div>
      </div></section>
      <HowWeCalculate heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'} subtitle={isHi ? 'लाहिरी अयनांश पर शनि के वास्तविक गोचर व वक्री गति से तीनों चरणों की सटीक तिथियाँ निकाली जाती हैं।' : 'Reads Saturn’s real sidereal sign stays (including retrograde re-entries) relative to your natal Moon sign.'} steps={[{ number: '1', title: isHi ? 'चंद्र राशि गणना' : 'Natal Moon sign', description: isHi ? 'निरयन चंद्रमा से 12वीं, 1ली और दूसरी राशि तय करें।' : 'Identify the 12th, 1st & 2nd signs from your Moon.' }, { number: '2', title: isHi ? 'वास्तविक शनि गोचर' : 'Saturn sign stays', description: isHi ? 'वक्री चाल के कारण दोबारा प्रवेश की तिथियाँ भी शामिल।' : 'Track exact ingress/egress dates including retrograde pauses.' }, { number: '3', title: isHi ? 'ढैया व शांति उपाय' : 'Panoti & remedies', description: isHi ? 'अष्टम/कंटक ढैया और सरल शनिवार उपाय दर्शाएँ।' : 'Check Small Panoti (4th/8th) and list traditional Shani remedies.' }]} considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'} considers={isHi ? ['वैदिक चंद्र राशि गणना', 'शनि की वास्तविक वक्री गति', 'अगली साढ़े साती की तिथियाँ'] : ['True sidereal Moon sign', 'Real Saturn retrograde pauses', 'Current & next 32-year cycles']} limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'} limitationsText={isHi ? 'यह शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only.'} samplePlate="7.5 YRS" sampleTiles={[{ ch: '12', val: 1 }, { ch: '1', val: 2 }, { ch: '2', val: 3 }]} sampleCoreNumber="S" />
      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}><ToolTakeaway slug="sade-sati" locale={locale} /></div>
      <FAQSection variant="heritage" eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'} title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'} intro={isHi ? 'शनि साढ़े साती, ढैया, शिखर चरण और हनुमान चालीसा से जुड़े प्रश्न।' : 'Common questions about Sade Sati phases, dates & remedies.'} faqs={faqs} helpCard={{ title: isHi ? 'शनि महादशा भी देखें?' : 'Check your running Dasha?', description: isHi ? 'साढ़े साती का प्रभाव चल रही महादशा के साथ पढ़ना सबसे सटीक होता है।' : 'Pair Saturn’s transit with your Vimshottari Mahadasha timeline.', ctaLabel: isHi ? 'महादशा कैलकुलेटर खोलें' : 'Open Mahadasha Tool', ctaHref: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha' }} />
      <ShareToolOrResult mode="tool" heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'} subtitle={isHi ? 'यह निशुल्क शनि साढ़े साती कैलकुलेटर मित्रों व परिवार के साथ साझा करें ताकि वे उदय, शिखर व अस्त चरण की सटीक तिथियाँ, वक्री वापसी और ढैया स्थिति देख सकें। किसी साइन-अप की आवश्यकता नहीं।' : 'Share this free Sade Sati calculator with family and friends so they can check Rising, Peak, and Setting phase dates, retrograde re-entries, Small Panoti status, and practical Saturday remedies with no sign-up required.'} cardEyebrow="VastuCart" cardTitle={isHi ? 'शनि साढ़े साती कैलकुलेटर' : 'Sade Sati Calculator'} cardSub={isHi ? 'चरण, तिथियाँ व ढैया जाँच' : 'Live Saturn Transit'} cardImageSrc="/images/dynamic/tools/sade-sati/hero.webp" shareUrl={toolUrl} shareText={isHi ? 'शनि साढ़े साती के चरण और सटीक तिथियाँ निशुल्क जानें:' : 'Check your Sade Sati phase, exact dates & remedies free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'} subtitle={isHi ? 'महादशा, चंद्र राशि, जन्म कुंडली और काल सर्प दोष।' : 'Explore Mahadasha, Moon Sign, Kundli & Kaal Sarp Dosha.'} variant="four-up" items={[{ id: 'mahadasha', name: isHi ? 'महादशा कैलकुलेटर' : 'Mahadasha', description: isHi ? '120-वर्षीय दशा क्रम।' : 'Vimshottari timeline.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha', imageSrc: '/images/dynamic/tools/mahadasha/hero.webp' }, { id: 'moon-sign', name: isHi ? 'चंद्र राशि' : 'Moon Sign', description: isHi ? 'जन्म चंद्र राशि।' : 'Vedic Rashi & traits.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/moon-sign' : '/tools/moon-sign', imageSrc: '/images/dynamic/tools/moon-sign/hero.webp' }, { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'Full birth chart.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }, { id: 'kalsarp-dosha', name: isHi ? 'काल सर्प दोष' : 'Kaal Sarp Dosha', description: isHi ? 'अंश-सटीक जाँच।' : 'Degree-exact check.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kalsarp-dosha' : '/tools/kalsarp-dosha', imageSrc: '/images/dynamic/tools/kaal-sarp-dosha/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
