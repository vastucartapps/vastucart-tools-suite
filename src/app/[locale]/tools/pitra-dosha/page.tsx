import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { toolCategoryPath } from '@/config/routes';
import { PITRA_SIGNS } from '@/lib/astrology/data/pitra-dosha-data';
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
  const t = await getTranslations({ locale, namespace: 'tools.astrology.pitraDosh' });
  return {
    title: { absolute: t('meta.title') }, description: t('meta.description'), keywords: t('meta.keywords').split(', '),
    alternates: { canonical: locale === 'en' ? '/tools/pitra-dosha' : `/${locale}/tools/pitra-dosha`, languages: { en: '/tools/pitra-dosha', hi: '/hi/tools/pitra-dosha', 'x-default': '/tools/pitra-dosha' } },
    openGraph: { title: t('meta.title'), description: t('meta.description'), type: 'website', locale: locale === 'hi' ? 'hi_IN' : 'en_US', url: locale === 'en' ? 'https://www.vastucart.in/tools/pitra-dosha' : `https://www.vastucart.in/${locale}/tools/pitra-dosha`, siteName: 'VastuCart', images: [{ url: 'https://www.vastucart.in/images/blog/pitra-dosha/hero.webp', width: 1200, height: 630, alt: t('meta.title') }] },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('meta.description'), images: ['https://www.vastucart.in/images/blog/pitra-dosha/hero.webp'] },
  };
}

export default async function PitraDoshaPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.astrology.pitraDosh' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/pitra-dosha' : 'https://www.vastucart.in/tools/pitra-dosha';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph locale={locale} toolSlug="pitra-dosha" toolName={t('meta.title')} toolDescription={t('meta.description')} categoryName={isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology'} categorySlug="astrology" faqs={faqs} heroImageUrl="https://www.vastucart.in/images/blog/pitra-dosha/hero.webp" />
      <section className="b1-hero">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/pitra-dosha/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span><Link href={toolCategoryPath('astrology')}>{isHi ? 'ज्योतिष' : 'Astrology'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'पितृ दोष' : 'Pitra Dosha'}</span></nav>
          <p className="b1-eye">{isHi ? 'सूर्य · नवम भाव · पूर्वज ऋण' : 'Sun & 9th House Analysis'}</p>
          <h1 className="b1-h1">{isHi ? 'पितृ दोष कैलकुलेटर' : 'Pitra Dosha Calculator'}</h1>
          <p className="b1-sub">{isHi ? 'सूर्य, नवम भाव और नवम स्वामी पर राहु, केतु व शनि के प्रभाव की सटीक जाँच — मुख्य बनाम सहायक संकेत और पारंपरिक श्राद्ध उपायों सहित।' : 'Check main & secondary Pitra Dosha combinations involving the Sun, 9th house & 9th lord — with calm, respectful Shradh & remembrance remedies.'}</p>
        </div></div>
      </section>
      <div className="vc-trust-strip" role="list"><div className="ts-wrap"><div className="vc-trust-row">
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? '7 शास्त्रीय जाँच' : '7 classical checks'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg><span>{isHi ? 'मुख्य बनाम सहायक अंतर' : 'Main vs lesser signs'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निशुल्क व निजी' : 'Private on this device'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'श्राद्ध व तर्पण उपाय' : 'Shradh guidance'}</span></span>
      </div></div></div>
      <section className="b1-form-wrap"><div className="ts-wrap">
        <BirthAstroForm locale={locale} slug="pitra-dosha" imageSrc="/images/dynamic/tools/pitra-dosha/hero-wide.webp" eyebrow={isHi ? '01 · सटीक जन्म विवरण दर्ज करें' : '01 · Enter Birth Date, Time & Place'} ctaLabel={isHi ? 'पितृ दोष जाँचें →' : 'Check Pitra Dosha →'} busyLabel={isHi ? 'जाँच हो रही है…' : 'Checking chart…'} privacyNote={isHi ? 'शास्त्र इसे शाप नहीं, स्मरण का कर्तव्य मानते हैं। डेटा निजी रहता है।' : 'Tradition views this as a duty of remembrance, not a curse.'} />
      </div></section>
      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'पितृ दोष के शास्त्रीय संकेत' : 'Classical Indicators Checked'}</h2><span className="ln r" /></div>
        <div className="b1-3col">
          {Object.values(PITRA_SIGNS).slice(0, 6).map((ps) => (
            <article key={ps.id} className={`b1-lux${ps.main ? ' b1-lux--dark' : ' b1-lux--warm'}`} style={{ padding: 18 }}>
              <p className="b1-lux-eye">{ps.main ? (isHi ? 'मुख्य संकेत' : 'Primary Sign') : (isHi ? 'सहायक संकेत' : 'Secondary Sign')}</p>
              <h3 className="b1-lux-title" style={{ fontSize: 18 }}>{ps.name[locale]}</h3>
              <p className="b1-lux-text" style={{ fontSize: 13 }}>{ps.description[locale]}</p>
            </article>
          ))}
        </div>
      </div></section>
      <HowWeCalculate heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'} subtitle={isHi ? 'सूर्य व नवम भाव पर राहु, केतु और शनि के संबंधों को मुख्य व सहायक श्रेणी में बाँटकर जाँचा जाता है।' : 'Distinguishes true primary Pitra Dosha combinations from lesser supporting indications involving the Sun & 9th house.'} steps={[{ number: '1', title: isHi ? 'मुख्य संकेत जाँच' : 'Primary signs', description: isHi ? 'सूर्य–राहु, सूर्य–केतु या नवम में राहु की स्थिति।' : 'Check Sun–Rahu, Sun–Ketu & Rahu in 9th house.' }, { number: '2', title: isHi ? 'सहायक भाव जाँच' : 'Secondary signs', description: isHi ? 'सूर्य–शनि, नवम में केतु व नवम स्वामी की अवस्था।' : 'Review Sun–Saturn, Ketu in 9th & 9th-lord affliction.' }, { number: '3', title: isHi ? 'उपाय व तर्पण' : 'Remembrance rites', description: isHi ? 'पितृ पक्ष, अमावस्या व सम्मानपूर्वक सेवा उपाय।' : 'List calm traditional Shradh, charity & Pitra Paksha rites.' }]} considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'} considers={isHi ? ['सटीक लग्न से नवम भाव', 'मुख्य व सहायक संकेत का अंतर', 'भय-मुक्त पारंपरिक उपाय'] : ['Exact birth-time 9th house', 'Primary vs secondary distinction', 'Calm, respectful Shradh guidance']} limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'} limitationsText={isHi ? 'यह शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only.'} samplePlate="9TH HOUSE" sampleTiles={[{ ch: 'S', val: 1 }, { ch: 'R', val: 9 }]} sampleCoreNumber="9" />
      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}><ToolTakeaway slug="pitra-dosha" locale={locale} /></div>
      <FAQSection variant="heritage" eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'} title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'} intro={isHi ? 'पितृ दोष, श्राद्ध, तर्पण और नवम भाव से जुड़े सामान्य प्रश्न।' : 'Common questions about Pitra Dosha & ancestral remembrance.'} faqs={faqs} helpCard={{ title: isHi ? 'काल सर्प दोष भी जाँचें?' : 'Check Kaal Sarp too?', description: isHi ? 'राहु–केतु धुरी की अंश-सटीक जाँच करें।' : 'Run a degree-exact Rahu–Ketu axis check.', ctaLabel: isHi ? 'काल सर्प टूल खोलें' : 'Open Kaal Sarp Tool', ctaHref: isHi ? '/hi/tools/kalsarp-dosha' : '/tools/kalsarp-dosha' }} />
      <ShareToolOrResult mode="tool" heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'} subtitle={isHi ? 'यह निशुल्क पितृ दोष कैलकुलेटर परिवार के साथ साझा करें ताकि वे प्रमुख व द्वितीयक शास्त्रीय संकेत और शांत, सम्मानजनक श्राद्ध व स्मरण उपाय समझ सकें। सभी गणनाएँ पूर्णतः निजी हैं।' : 'Share this free Pitra Dosha calculator with family and friends so they can review primary and secondary classical indicators clearly, framed around constructive ancestral remembrance and traditional Shradh practices.'} cardEyebrow="VastuCart" cardTitle={isHi ? 'पितृ दोष कैलकुलेटर' : 'Pitra Dosha Check'} cardSub={isHi ? 'सूर्य, नवम भाव व श्राद्ध उपाय' : 'Signs & Traditional Rites'} cardImageSrc="/images/dynamic/tools/pitra-dosha/hero-wide.webp" shareUrl={toolUrl} shareText={isHi ? 'पितृ दोष और पारंपरिक श्राद्ध उपाय निशुल्क जाँचें:' : 'Check Pitra Dosha & traditional remembrance rites free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'} subtitle={isHi ? 'काल सर्प, मांगलिक, साढ़े साती और जन्म कुंडली।' : 'Explore Kaal Sarp, Manglik, Sade Sati & Kundli.'} variant="four-up" items={[{ id: 'kalsarp-dosha', name: isHi ? 'काल सर्प दोष' : 'Kaal Sarp Dosha', description: isHi ? 'अंश-सटीक जाँच।' : 'Degree-exact check.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kalsarp-dosha' : '/tools/kalsarp-dosha', imageSrc: '/images/dynamic/tools/kaal-sarp-dosha/hero.webp' }, { id: 'manglik', name: isHi ? 'मांगलिक दोष' : 'Manglik Check', description: isHi ? 'दोष भंग सहित जाँच।' : 'With cancellations.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/manglik' : '/tools/manglik', imageSrc: '/images/dynamic/tools/manglik-dosha/hero.webp' }, { id: 'sade-sati', name: isHi ? 'साढ़े साती' : 'Sade Sati', description: isHi ? 'शनि साढ़े साती।' : 'Saturn transit.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/sade-sati' : '/tools/sade-sati', imageSrc: '/images/dynamic/tools/sade-sati/hero.webp' }, { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'Full birth chart.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
