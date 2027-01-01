import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { toolCategoryPath } from '@/config/routes';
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
import { BusinessNameForm } from './BusinessNameForm';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 3600;

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: 'tools.numerology.businessName' });
  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: [
      'business name numerology',
      'lucky business name by date of birth',
      'company name calculator',
      'brand name numerology',
      locale === 'hi' ? 'व्यापार नाम अंकशास्त्र' : '',
      locale === 'hi' ? 'कंपनी नाम कैलकुलेटर' : '',
    ].filter(Boolean),
    alternates: {
      canonical: locale === 'en' ? '/tools/business-name' : `/${locale}/tools/business-name`,
      languages: { en: '/tools/business-name', hi: '/hi/tools/business-name', 'x-default': '/tools/business-name' },
    },
    openGraph: {
      title: t('meta.title'), description: t('meta.description'), type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/business-name' : `https://www.vastucart.in/${locale}/tools/business-name`,
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/business-name/hero.webp', width: 1200, height: 630, alt: t('meta.title') }],
    },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('meta.description'), images: ['https://www.vastucart.in/images/blog/business-name/hero.webp'] },
  };
}

export default async function BusinessNamePage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.numerology.businessName' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/business-name' : 'https://www.vastucart.in/tools/business-name';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="business-name"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'अंकशास्त्र' : 'Numerology'}
        categorySlug="numerology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/business-name/hero.webp"
      />

      <section className="b1-hero b1-hero--emerald">
        <img className="b1-hero-bg" src="/images/dynamic/tools/business-name-numerology/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('numerology')}>{isHi ? 'अंकशास्त्र' : 'Numerology'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'व्यापार नाम' : 'Business Name'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'अंकशास्त्र टूल' : 'Brand Numerology'}</p>
            <h1 className="b1-h1">{isHi ? 'शुभ व्यापार नाम कैलकुलेटर' : 'Business Name Numerology'}</h1>
            <p className="b1-sub">
              {isHi
                ? 'मालिक की जन्म तिथि और उद्योग के आधार पर शुभ ब्रांड नाम बनाएँ या अपने मौजूदा कंपनी नाम की अनुकूलता जाँचें।'
                : 'Generate tailored brand names or validate your existing company name against the founder’s birth date and 15 industry profiles.'}
            </p>
          </div>
        </div>
      </section>

      <div className="vc-trust-strip" role="list">
        <div className="ts-wrap">
          <div className="vc-trust-row">
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /><path d="M12 20C8 17 4.5 13 4 8c4 1 7 4.5 8 12Z" /><path d="M12 20c4-3 7.5-7 8-12-4 1-7 4.5-8 12Z" /></svg><span>{isHi ? '15 उद्योग प्रोफ़ाइल' : '15 industry profiles'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'पाइथागोरियन व कैल्डियन' : 'Pythagorean & Chaldean'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निशुल्क व निजी' : 'Free & private'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'नाम जेनरेटर + जाँच' : 'Generate or validate'}</span></span>
          </div>
        </div>
      </div>

      <section className="b1-form-wrap">
        <div className="ts-wrap">
          <BusinessNameForm locale={locale} />
        </div>
      </section>

      <section className="b1-band b1-band--bleed">
        <div className="b1-why">
          <img src="/images/dynamic/accents/astrolabe-books.webp" alt="" loading="lazy" />
          <div className="b1-why-body">
            <h2 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 'clamp(26px, 2.7vw, 36px)', fontWeight: 700, color: 'var(--vc-oxblood)', margin: 0 }}>
              {isHi ? 'क्यों ब्रांड नाम मालिक के अंक से मेल खाना चाहिए' : 'Why Brand Vibration Starts With the Founder'}
            </h2>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.62, color: 'var(--vc-charcoal)', maxWidth: '64ch' }}>
              {isHi
                ? 'अंकशास्त्र में कोई भी कंपनी नाम अपने आप में शुभ या अशुभ नहीं होता — यह संस्थापक के मूलांक और भाग्यांक के साथ कितनी सुगमता से काम करता है, यही मायने रखता है। इसलिए हम पहले आपके अनुकूल लक्ष्य अंक निकालते हैं और फिर आपके उद्योग से मेल खाते नाम चुनते हैं।'
                : 'In numerology, no brand name is lucky in isolation. Its value is measured against the founder’s Mulank and Bhagyank, and cross-checked with numbers traditionally linked to your industry — such as 1, 5, 7, 8 for technology or 4, 6, 8 for finance.'}
            </p>
          </div>
        </div>
      </section>

      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'दोनों मोड में क्या मिलता है' : 'Inside Your Brand Dossier'}</h2><span className="ln r" /></div>
          <div className="b1-3col">
            <article className="b1-lux b1-lux--emerald">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--gold"><LotusFlourish size={20} /></span><div><p className="b1-lux-eye">{isHi ? 'जेनरेटर मोड' : 'Generator Mode'}</p><h3 className="b1-lux-title">{isHi ? '150 तक शुभ नाम' : 'Up to 150 Ranked Names'}</h3></div></div>
              <p className="b1-lux-text">{isHi ? 'अंग्रेजी, संस्कृत मूल, मॉडर्न वर्तनी और फ्यूज़न शैलियों को श्रेणी व अक्षर लंबाई से फ़िल्टर करें और पसंदीदा सहेजें।' : 'Filter English, Sanskrit-root, styled-spelling & fusion names by style, length or search term, and shortlist favorites.'}</p>
            </article>
            <article className="b1-lux">
              <div className="b1-lux-head"><span className="b1-jewel"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg></span><div><p className="b1-lux-eye">{isHi ? 'जाँच मोड' : 'Validator Mode'}</p><h3 className="b1-lux-title">{isHi ? 'स्कोर और वर्तनी सुधार' : 'Industry Fit & Tweaks'}</h3></div></div>
              <p className="b1-lux-text">{isHi ? 'मौजूदा ब्रांड नाम का स्कोर (/5), उद्योग उपयुक्तता और ध्वनि-अनुकूल वर्तनी सुधार तुरंत देखें।' : 'Score any existing company name out of 5, check industry alignment, and inspect letter-by-letter spelling improvements.'}</p>
            </article>
            <article className="b1-lux b1-lux--dark">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--terra"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg></span><div><p className="b1-lux-eye">{isHi ? 'ब्रांड ऊर्जा प्रोफ़ाइल' : 'Brand Energy'}</p><h3 className="b1-lux-title">{isHi ? 'शक्ति, चुनौती और रंग' : 'Strengths & Palette'}</h3></div></div>
              <p className="b1-lux-text">{isHi ? 'हर लक्ष्य अंक का ग्रह, तत्व, ब्रांड रंग, मुख्य शक्तियाँ और उपयुक्त उपयोग क्षेत्र विस्तार से देखें।' : 'Full planetary brand profile: ruling element, recommended color tone, core strengths, and best business uses.'}</p>
            </article>
          </div>
        </div>
      </section>

      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={isHi ? 'संस्थापक की जन्म तिथि से मित्र अंक निकाले जाते हैं, फिर प्रत्येक ब्रांड नाम का पाइथागोरियन व कैल्डियन मान मिलाया जाता है।' : 'We derive your founder target numbers first, then score every candidate brand name in both Pythagorean and Chaldean systems.'}
        steps={[
          { number: '1', title: isHi ? 'संस्थापक प्रोफ़ाइल' : 'Owner birth profile', description: isHi ? 'मालिक के मूलांक और भाग्यांक के मित्र लक्ष्य अंक तय करें।' : 'Determine target numbers friendly to both Mulank & Bhagyank.' },
          { number: '2', title: isHi ? 'उद्योग मिलान' : 'Industry alignment', description: isHi ? 'चुने गए व्यवसाय क्षेत्र की शुभ संख्याओं को प्राथमिकता दें।' : 'Weight candidates toward numbers classically favoured for your sector.' },
          { number: '3', title: isHi ? 'स्कोर और सुझाव' : 'Rank & refine', description: isHi ? '5 में से स्कोर और वर्तनी विकल्प तैयार करें।' : 'Present scores out of 5 plus optional spelling adjustments.' },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={isHi ? ['संस्थापक मूलांक + भाग्यांक', '15 उद्योग संख्या प्रोफ़ाइल', 'पाइथागोरियन व कैल्डियन दोनों'] : ['Owner Mulank & Bhagyank', '15 industry favorable-number sets', 'Dual Pythagorean & Chaldean totals']}
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={isHi ? 'यह शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। कंपनी पंजीकरण से पहले ट्रेडमार्क, डोमेन और कानूनी उपलब्धता स्वयं जाँचें।' : 'For educational and informational purposes only. Always verify trademark, domain & legal registration availability separately.'}
        samplePlate="VASTU"
        sampleTiles={[{ ch: 'V', val: 4 }, { ch: 'A', val: 1 }, { ch: 'S', val: 1 }, { ch: 'T', val: 2 }, { ch: 'U', val: 3 }]}
        sampleCoreNumber="2"
      />

      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="business-name" locale={locale} />
      </div>

      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={isHi ? 'व्यापार नाम अंकशास्त्र, स्पेलिंग और ब्रांड पंजीकरण से जुड़े सामान्य प्रश्न।' : 'Common questions on business name numerology, spelling changes & brand alignment.'}
        faqs={faqs}
        helpCard={{ title: isHi ? 'ब्रांड परामर्श चाहिए?' : 'Launching a major brand?', description: isHi ? 'व्यावसायिक नाम और लोगो रंग के लिए हमारे विशेषज्ञों से परामर्श लें।' : 'Get personalised founder-partner & brand numerology review.', ctaLabel: isHi ? 'विशेषज्ञ परामर्श' : 'Consult Experts', ctaHref: 'https://consultations.vastucart.in' }}
      />

      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={isHi ? 'यह निशुल्क बिज़नेस नेम अंकशास्त्र कैलकुलेटर सह-संस्थापकों और मित्रों के साथ साझा करें ताकि वे अपने ब्रांड नाम की जन्म तिथि अनुकूलता और विकल्प तुरंत देख सकें।' : 'Share this free Business Name Numerology tool with founders and friends so they can generate lucky brand names or validate existing names privately.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'बिज़नेस नेम कैलकुलेटर' : 'Business Name Numerology'}
        cardSub={isHi ? 'बनाएँ या जाँचें · 15 उद्योग' : 'Generate or Validate Brand Names'}
        cardImageSrc="/images/dynamic/tools/business-name-numerology/hero.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'जन्म तिथि से शुभ व्यापार नाम बनाएँ या जाँचें:' : 'Generate or validate lucky business names by date of birth:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
        subtitle={isHi ? 'नाम सुधार, कैल्डियन नाम अंक, शुभ रंग और शुभ मोबाइल नंबर भी जाँचें।' : 'Explore Name Correction, Chaldean Name Number, Lucky Colour & Lucky Mobile.'}
        variant="four-up"
        items={[
          { id: 'name-correction', name: isHi ? 'नाम सुधार' : 'Name Correction', description: isHi ? 'अपने व्यक्तिगत नाम की अनुकूलता सुधारें।' : 'Check & fine-tune personal name spellings.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: नाम + DOB' : 'Input: Name + DOB', href: isHi ? '/hi/tools/name-correction' : '/tools/name-correction', imageSrc: '/images/dynamic/tools/name-correction/hero.webp' },
          { id: 'chaldean-numerology', name: isHi ? 'कैल्डियन नेम नंबर' : 'Chaldean Name Number', description: isHi ? 'संयुक्त अंक (10–52) का गहरा अर्थ जानें।' : 'Check compound numbers 10–52 in Chaldean 1–8.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: पूरा नाम' : 'Input: Full Name', href: isHi ? '/hi/tools/chaldean-numerology' : '/tools/chaldean-numerology', imageSrc: '/images/dynamic/tools/chaldean-name-number/hero.webp' },
          { id: 'lucky-color', name: isHi ? 'शुभ रंग कैलकुलेटर' : 'Lucky Colour', description: isHi ? 'ब्रांड लोगो और पैकेजिंग के लिए शुभ रंग।' : 'Align brand accents & wardrobe shades with your planet.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Birth Date', href: isHi ? '/hi/tools/lucky-color' : '/tools/lucky-color', imageSrc: '/images/dynamic/tools/lucky-color/hero.webp' },
          { id: 'lucky-mobile-number', name: isHi ? 'शुभ मोबाइल नंबर' : 'Lucky Mobile Number', description: isHi ? 'व्यावसायिक संपर्क नंबर की अनुकूलता।' : 'Score your business phone line against your DOB.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: मोबाइल + DOB' : 'Input: Phone + DOB', href: isHi ? '/hi/tools/lucky-mobile-number' : '/tools/lucky-mobile-number', imageSrc: '/images/dynamic/tools/lucky-mobile-number/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। कंपनी पंजीकरण से पूर्व ट्रेडमार्क और कानूनी उपलब्धता स्वयं जाँचें।' : 'For educational and informational purposes only. Verify trademark, domain & legal registration availability independently.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
