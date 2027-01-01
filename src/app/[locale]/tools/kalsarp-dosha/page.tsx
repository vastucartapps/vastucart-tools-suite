import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { toolCategoryPath } from '@/config/routes';
import { KALSARP_TYPES } from '@/lib/astrology/data/kalsarp-data';
import { validateLocale } from '@/lib/utils/translations';
import { ToolPageEntityGraph } from '@/components/seo/entity-graph';
import { ToolTakeaway } from '@/components/tools/tool-takeaway';
import { FAQSection } from '@/components/tools/faq-section';
import { HowWeCalculate, ShareToolOrResult, ContinueExploration, LegalDisclaimerBanner } from '@/components/heritage';
import { BirthAstroForm } from '@/components/heritage/BirthAstroForm';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 3600;
interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: 'tools.astrology.kalsarp' });
  return {
    title: { absolute: t('meta.title') }, description: t('meta.description'), keywords: t('meta.keywords').split(', '),
    alternates: { canonical: locale === 'en' ? '/tools/kalsarp-dosha' : `/${locale}/tools/kalsarp-dosha`, languages: { en: '/tools/kalsarp-dosha', hi: '/hi/tools/kalsarp-dosha', 'x-default': '/tools/kalsarp-dosha' } },
    openGraph: { title: t('meta.title'), description: t('meta.description'), type: 'website', locale: locale === 'hi' ? 'hi_IN' : 'en_US', url: locale === 'en' ? 'https://www.vastucart.in/tools/kalsarp-dosha' : `https://www.vastucart.in/${locale}/tools/kalsarp-dosha`, siteName: 'VastuCart', images: [{ url: 'https://www.vastucart.in/images/blog/kalsarp-dosha/hero.webp', width: 1200, height: 630, alt: t('meta.title') }] },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('meta.description'), images: ['https://www.vastucart.in/images/blog/kalsarp-dosha/hero.webp'] },
  };
}

export default async function KalsarpPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.astrology.kalsarp' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/kalsarp-dosha' : 'https://www.vastucart.in/tools/kalsarp-dosha';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph locale={locale} toolSlug="kalsarp-dosha" toolName={t('meta.title')} toolDescription={t('meta.description')} categoryName={isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology'} categorySlug="astrology" faqs={faqs} heroImageUrl="https://www.vastucart.in/images/blog/kalsarp-dosha/hero.webp" />
      <section className="b1-hero b1-hero--slate">
        <img className="b1-hero-bg" src="/images/dynamic/tools/kaal-sarp-dosha/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span><Link href={toolCategoryPath('astrology')}>{isHi ? 'ज्योतिष' : 'Astrology'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'काल सर्प दोष' : 'Kaal Sarp Dosha'}</span></nav>
          <p className="b1-eye">{isHi ? '12 प्रकार व अंश-सटीक जाँच' : 'Degree-Exact Rahu–Ketu Axis'}</p>
          <h1 className="b1-h1">{isHi ? 'काल सर्प दोष कैलकुलेटर' : 'Kaal Sarp Dosha Calculator'}</h1>
          <p className="b1-sub">{isHi ? 'अंश के आधार पर जाँचें कि सातों ग्रह राहु-केतु धुरी के एक ही ओर हैं या नहीं — सभी 12 प्रकार और गुरु प्रभाव सहित।' : 'Checks exact planetary degrees (not just houses) across the Rahu–Ketu axis — identifying all 12 classical variants & Jupiter mitigation.'}</p>
        </div></div>
      </section>
      <div className="vc-trust-strip" role="list"><div className="ts-wrap"><div className="vc-trust-row">
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'अंश-आधारित सटीक नियम' : 'Degree-exact rule'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg><span>{isHi ? '12 प्रकार की मार्गदर्शिका' : 'All 12 variants'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निजी और निशुल्क' : 'Private on this device'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'आंशिक बनाम पूर्ण अंतर' : 'No false positives'}</span></span>
      </div></div></div>
      <section className="b1-form-wrap"><div className="ts-wrap">
        <BirthAstroForm locale={locale} slug="kalsarp-dosha" imageSrc="/images/dynamic/tools/kaal-sarp-dosha/hero.webp" eyebrow={isHi ? '01 · सटीक जन्म विवरण दर्ज करें' : '01 · Enter Birth Date, Time & Place'} ctaLabel={isHi ? 'काल सर्प दोष जाँचें →' : 'Check Kaal Sarp Dosha →'} busyLabel={isHi ? 'जाँच हो रही है…' : 'Checking axis…'} privacyNote={isHi ? 'यदि एक भी ग्रह धुरी से बाहर हो तो हम स्पष्ट बताते हैं कि पूर्ण दोष नहीं बनता।' : 'If even one planet sits outside the axis by degree, full dosha is ruled out.'} />
      </div></section>
      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'सभी 12 काल सर्प योग प्रकार' : '12 Classical Kaal Sarp Types'}</h2><span className="ln r" /></div>
        <div className="b1-3col">
          {Object.values(KALSARP_TYPES).map((kt) => (
            <article key={kt.type} className={`b1-lux${kt.intensity === 'severe' ? ' b1-lux--slate' : kt.intensity === 'moderate' ? ' b1-lux--warm' : ''}`} style={{ padding: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 18 }}>{kt.name[locale]}</strong>
                <span className="b1-tag b1-tag--gold">{kt.rahuHouse}/{kt.ketuHouse}</span>
              </div>
              <p className="b1-lux-text" style={{ fontSize: 13 }}>{kt.effects[locale]}</p>
            </article>
          ))}
        </div>
      </div></section>
      <HowWeCalculate heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'} subtitle={isHi ? 'राहु और केतु के सटीक अंशों के बीच सातों ग्रहों (सूर्य से शनि) की स्थिति मापी जाती है।' : 'Checks each planet’s exact sidereal longitude relative to the Rahu–Ketu axis — preventing false positives from house-only checks.'} steps={[{ number: '1', title: isHi ? 'राहु–केतु अंश' : 'Axis degrees', description: isHi ? 'निरयन राहु व केतु के सटीक अंश निकालें।' : 'Locate exact longitudes of Rahu & Ketu.' }, { number: '2', title: isHi ? '7 ग्रह परीक्षण' : '7-planet sweep', description: isHi ? 'देखें कोई ग्रह रेखा के दूसरी ओर तो नहीं।' : 'List any planets sitting outside the hemicycle.' }, { number: '3', title: isHi ? 'गुरु दृष्टि जाँच' : 'Jupiter check', description: isHi ? 'राहु/केतु पर गुरु दृष्टि से तीव्रता कम।' : 'Check whether Jupiter conjunction/aspect mitigates intensity.' }]} considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'} considers={isHi ? ['अंश-सटीक राहु-केतु धुरी', 'सभी 12 प्रकार नाम व प्रभाव', 'गुरु सहायता व पारंपरिक उपाय'] : ['Degree-exact Rahu–Ketu hemicycle', 'All 12 named house-axis types', 'Jupiter mitigation & remedies']} limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'} limitationsText={isHi ? 'यह शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only.'} samplePlate="RAHU · KETU" sampleTiles={[{ ch: 'R', val: 1 }, { ch: 'K', val: 7 }]} sampleCoreNumber="12" />
      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}><ToolTakeaway slug="kalsarp-dosha" locale={locale} /></div>
      <FAQSection variant="heritage" eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'} title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'} intro={isHi ? 'काल सर्प दोष, प्रकार, आंशिक योग और उपायों से जुड़े प्रश्न।' : 'Common questions about Kaal Sarp dosha & all 12 types.'} faqs={faqs} helpCard={{ title: isHi ? 'पितृ दोष भी जाँचें?' : 'Check Pitra Dosha too?', description: isHi ? 'सूर्य व नवम भाव से जुड़े पूर्वज संकेतों का विश्लेषण।' : 'Inspect Sun, 9th house & ancestral indications.', ctaLabel: isHi ? 'पितृ दोष कैलकुलेटर खोलें' : 'Open Pitra Dosha Tool', ctaHref: isHi ? '/hi/tools/pitra-dosha' : '/tools/pitra-dosha' }} />
      <ShareToolOrResult mode="tool" heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'} subtitle={isHi ? 'यह अंश-सटीक काल सर्प दोष कैलकुलेटर मित्रों व परिवार के साथ साझा करें ताकि वे राहु-केतु अक्ष के बाहर के ग्रह, बृहस्पति शमन और सभी 12 प्रकार स्पष्ट रूप से देख सकें। कोई डेटा संग्रहीत नहीं होता।' : 'Share this free degree-exact Kaal Sarp Dosha calculator with family and friends so they can inspect the true Rahu–Ketu axis, see which planets fall outside the hem, and review Jupiter mitigation privately on their own device.'} cardEyebrow="VastuCart" cardTitle={isHi ? 'काल सर्प दोष कैलकुलेटर' : 'Kaal Sarp Dosha'} cardSub={isHi ? '12 प्रकार व अंश-सटीक जाँच' : 'Degree-Exact Axis Check'} cardImageSrc="/images/dynamic/tools/kaal-sarp-dosha/hero.webp" shareUrl={toolUrl} shareText={isHi ? 'अंश-सटीक काल सर्प दोष निशुल्क जाँचें:' : 'Check Kaal Sarp Dosha accurately by degree free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'} subtitle={isHi ? 'मांगलिक दोष, पितृ दोष, साढ़े साती और जन्म कुंडली।' : 'Explore Manglik, Pitra Dosha, Sade Sati & Kundli.'} variant="four-up" items={[{ id: 'manglik', name: isHi ? 'मांगलिक दोष' : 'Manglik Check', description: isHi ? 'दोष भंग सहित जाँच।' : 'With cancellations.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/manglik' : '/tools/manglik', imageSrc: '/images/dynamic/tools/manglik-dosha/hero.webp' }, { id: 'pitra-dosha', name: isHi ? 'पितृ दोष' : 'Pitra Dosha', description: isHi ? 'कारण व श्राद्ध उपाय।' : 'Signs & rites.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/pitra-dosha' : '/tools/pitra-dosha', imageSrc: '/images/blog/pitra-dosha/hero.webp' }, { id: 'sade-sati', name: isHi ? 'साढ़े साती' : 'Sade Sati', description: isHi ? 'शनि साढ़े साती चरण।' : 'Saturn transit.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/sade-sati' : '/tools/sade-sati', imageSrc: '/images/dynamic/tools/sade-sati/hero.webp' }, { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'Full birth chart.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
