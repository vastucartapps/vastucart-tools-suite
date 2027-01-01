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
import { NameCorrectionForm } from './NameCorrectionForm';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 3600;

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: 'tools.numerology.nameCorrection' });
  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords').split(', '),
    alternates: {
      canonical: locale === 'en' ? '/tools/name-correction' : `/${locale}/tools/name-correction`,
      languages: { en: '/tools/name-correction', hi: '/hi/tools/name-correction', 'x-default': '/tools/name-correction' },
    },
    openGraph: {
      title: t('meta.title'), description: t('meta.description'), type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/name-correction' : `https://www.vastucart.in/${locale}/tools/name-correction`,
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/name-correction/hero.webp', width: 1200, height: 630, alt: t('meta.title') }],
    },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('meta.description'), images: ['https://www.vastucart.in/images/blog/name-correction/hero.webp'] },
  };
}

export default async function NameCorrectionPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.numerology.nameCorrection' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/name-correction' : 'https://www.vastucart.in/tools/name-correction';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="name-correction"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'अंकशास्त्र' : 'Numerology'}
        categorySlug="numerology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/name-correction/hero.webp"
      />

      <section className="b1-hero">
        <img className="b1-hero-bg" src="/images/dynamic/tools/name-correction/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('numerology')}>{isHi ? 'अंकशास्त्र' : 'Numerology'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'नाम सुधार' : 'Name Correction'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'अंकशास्त्र टूल' : 'Numerology Tool'}</p>
            <h1 className="b1-h1">{isHi ? 'नाम सुधार कैलकुलेटर' : 'Name Correction Calculator'}</h1>
            <p className="b1-sub">
              {isHi
                ? 'देखें कि आपका नाम आपकी जन्म तिथि से कितना मेल खाता है, और कौन-से छोटे वर्तनी बदलाव अधिक अनुकूल स्कोर देते हैं।'
                : 'Check how your current name aligns with your birth date and explore gentle spelling refinements that raise harmony — side by side.'}
            </p>
          </div>
        </div>
      </section>

      <div className="vc-trust-strip" role="list">
        <div className="ts-wrap">
          <div className="vc-trust-row">
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /><path d="M12 20C8 17 4.5 13 4 8c4 1 7 4.5 8 12Z" /><path d="M12 20c4-3 7.5-7 8-12-4 1-7 4.5-8 12Z" /></svg><span>{isHi ? 'निशुल्क विश्लेषण' : 'Free analysis'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'पाइथागोरियन व कैल्डियन' : 'Pythagorean & Chaldean'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निजी और सुरक्षित' : 'Private on this device'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'तुरंत वर्तनी तुलना' : 'Live spelling test'}</span></span>
          </div>
        </div>
      </div>

      <section className="b1-form-wrap">
        <div className="ts-wrap">
          <NameCorrectionForm locale={locale} />
        </div>
      </section>

      <section className="b1-band b1-band--bleed">
        <div className="b1-why">
          <img src="/images/dynamic/accents/astrolabe-books.webp" alt="" loading="lazy" />
          <div className="b1-why-body">
            <h2 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 'clamp(26px, 2.7vw, 36px)', fontWeight: 700, color: 'var(--vc-oxblood)', margin: 0 }}>
              {isHi ? 'कब नाम की वर्तनी सुधारने की ज़रूरत होती है' : 'When Subtle Spelling Refinements Help'}
            </h2>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.62, color: 'var(--vc-charcoal)', maxWidth: '64ch' }}>
              {isHi
                ? 'यदि आपका वर्तमान नाम पहले से ही आपके मूलांक और भाग्यांक के साथ उत्कृष्ट स्कोर देता है, तो हम स्पष्ट कहते हैं कि किसी बदलाव की ज़रूरत नहीं है। छोटे बदलाव (अक्षर दोगुना करना, जोड़ना या शांत H हटाना) केवल तभी सुझाए जाते हैं जब वे बेहतर स्कोर दें।'
                : 'If your existing name already harmonises well with your Mulank and Bhagyank, we tell you plainly that no change is needed. Small edits — doubling a vowel, adding a soft ending, or trimming a silent letter — are suggested strictly when they improve your score.'}
            </p>
          </div>
        </div>
      </section>

      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'आपको परिणाम में क्या मिलेगा' : 'What Your Reading Includes'}</h2><span className="ln r" /></div>
          <div className="b1-3col">
            <article className="b1-lux">
              <div className="b1-lux-head"><span className="b1-jewel"><LotusFlourish size={20} /></span><div><p className="b1-lux-eye">{isHi ? 'पूर्ण स्कोरकार्ड' : 'Full Scorecard'}</p><h3 className="b1-lux-title">{isHi ? '6 मुख्य अंक एक साथ' : '6 Core Numbers'}</h3></div></div>
              <p className="b1-lux-text">{isHi ? 'मूलांक, भाग्यांक, पाइथागोरियन, कैल्डियन, सोल अर्ज और पर्सनैलिटी अंक स्पष्ट ग्रह स्वामी के साथ।' : 'Life Path, Birth Day, Pythagorean, Chaldean, Soul Urge & Personality with ruling planet & traits.'}</p>
            </article>
            <article className="b1-lux b1-lux--warm">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--gold"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z" /></svg></span><div><p className="b1-lux-eye">{isHi ? 'वर्तनी सुधार' : 'Before & After'}</p><h3 className="b1-lux-title">{isHi ? 'सुझाए गए बदलाव' : 'Fine-Tune Suggestions'}</h3></div></div>
              <p className="b1-lux-text">{isHi ? 'हर विकल्प में पुराना व नया नाम, बदला गया अक्षर और स्कोर में सुधार (जैसे 2/5 → 4/5)।' : 'Each candidate shows the exact operation (Add / Double / Remove), full new spelling & score jump.'}</p>
            </article>
            <article className="b1-lux b1-lux--dark">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--terra"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg></span><div><p className="b1-lux-eye">{isHi ? 'लाइव परीक्षण' : 'Live Tester'}</p><h3 className="b1-lux-title">{isHi ? 'अपनी वर्तनी जाँचें' : 'Quick Name Test'}</h3></div></div>
              <p className="b1-lux-text">{isHi ? 'परिणाम पृष्ठ पर कोई भी नई वर्तनी टाइप करके तुरंत पाइथागोरियन, कैल्डियन और स्कोर (/5) देखें।' : 'Type any alternate spelling directly on your result screen to see live dual scores out of 5.'}</p>
            </article>
          </div>
        </div>
      </section>

      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={isHi ? 'नाम के पाइथागोरियन व कैल्डियन अंकों की तुलना आपकी जन्म तिथि के मूलांक और भाग्यांक से की जाती है।' : 'We compare your name’s Pythagorean & Chaldean vibration against your Mulank and Bhagyank, then rank higher-scoring edits.'}
        steps={[
          { number: '1', title: isHi ? 'वर्तमान स्कोर' : 'Score current name', description: isHi ? 'पाइथागोरियन, कैल्डियन, सोल अर्ज और पर्सनैलिटी अंक निकालें।' : 'Compute Pythagorean, Chaldean, Soul Urge & Personality totals.' },
          { number: '2', title: isHi ? 'शुभ लक्ष्य अंक' : 'Find target numbers', description: isHi ? 'आपकी जन्म तिथि के लिए सबसे मित्र ग्रह अंकों की पहचान।' : 'Identify planetary numbers scoring highest with your birth date.' },
          { number: '3', title: isHi ? 'सटीक वर्तनी सुझाव' : 'Rank subtle edits', description: isHi ? 'ध्वनि सुरक्षित रखते हुए बेहतर स्कोर वाली वर्तनी सुझाएँ।' : 'Test doubling, adding endings, or dropping silent letters for higher harmony.' },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={isHi ? ['पाइथागोरियन + कैल्डियन अंक', 'मूलांक व भाग्यांक मित्रता', 'ध्वनि-अनुकूल छोटे बदलाव'] : ['Dual Pythagorean & Chaldean totals', 'Mulank & Bhagyank harmony (/5)', 'Sound-preserving spelling edits']}
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={isHi ? 'कानूनी दस्तावेज़ों में नाम बदलने से पहले सदैव विचार करें; यह टूल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only — consult legal advisors before changing official documents.'}
        samplePlate="AARAV"
        sampleTiles={[{ ch: 'A', val: 1 }, { ch: 'A', val: 1 }, { ch: 'R', val: 9 }, { ch: 'A', val: 1 }, { ch: 'V', val: 4 }]}
        sampleCoreNumber="7"
      />

      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="name-correction" locale={locale} />
      </div>

      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={isHi ? 'नाम सुधार, स्पेलिंग बदलाव और जन्म तिथि तालमेल से जुड़े प्रश्न।' : 'Common questions about numerology name correction and spelling tweaks.'}
        faqs={faqs}
        helpCard={{ title: isHi ? 'विशेषज्ञ मार्गदर्शन?' : 'Need personalised advice?', description: isHi ? 'नाम सुधार और ब्रांड नामकरण के लिए हमारे विशेषज्ञों से परामर्श लें।' : 'Speak with our practitioners for tailored name-correction guidance.', ctaLabel: isHi ? 'विशेषज्ञ परामर्श' : 'Consult Experts', ctaHref: 'https://consultations.vastucart.in' }}
      />

      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={isHi ? 'यह निशुल्क नाम सुधार कैलकुलेटर परिवार और मित्रों के साथ साझा करें ताकि वे अपने नाम की जन्म तिथि अनुकूलता और वर्तनी विकल्प तुरंत जाँच सकें।' : 'Share this free Name Correction calculator so friends and family can check their name’s harmony with their birth date and explore gentle spelling refinements privately.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'नाम सुधार कैलकुलेटर' : 'Name Correction Calculator'}
        cardSub={isHi ? 'पाइथागोरियन व कैल्डियन मिलान' : 'Check & Refine Your Spelling'}
        cardImageSrc="/images/dynamic/tools/name-correction/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'अपनी जन्म तिथि के अनुसार नाम सुधार और बेहतर वर्तनी निशुल्क जाँचें:' : 'Check your name numerology harmony & spelling suggestions free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
        subtitle={isHi ? 'व्यापार नाम, कैल्डियन नाम अंक और डेस्टिनी नंबर भी देखें।' : 'Explore Business Name, Chaldean Name Number, Destiny Number, and Child Name.'}
        variant="four-up"
        items={[
          { id: 'chaldean-numerology', name: isHi ? 'कैल्डियन नेम नंबर' : 'Chaldean Name Number', description: isHi ? 'संयुक्त अंक (10–52) और मूल अर्थ जानें।' : 'Read compound numbers 10–52 in the 1–8 Chaldean system.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: पूरा नाम' : 'Input: Full Name', href: isHi ? '/hi/tools/chaldean-numerology' : '/tools/chaldean-numerology', imageSrc: '/images/dynamic/tools/chaldean-name-number/hero.webp' },
          { id: 'business-name', name: isHi ? 'बिज़नेस नेम कैलकुलेटर' : 'Business Name', description: isHi ? 'अपने उद्योग के लिए शुभ ब्रांड नाम बनाएँ या जाँचें।' : 'Generate or validate lucky business names for 15 industries.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: जन्म तिथि + उद्योग' : 'Input: DOB + Industry', href: isHi ? '/hi/tools/business-name' : '/tools/business-name', imageSrc: '/images/dynamic/tools/business-name-numerology/hero.webp' },
          { id: 'destiny-number', name: isHi ? 'डेस्टिनी नंबर' : 'Destiny Number', description: isHi ? 'पाइथागोरियन विधि से प्रतिभाएँ और करियर दिशा।' : 'Explore talents, Soul Urge & career alignment from your name.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: पूरा जन्म नाम' : 'Input: Birth Name', href: isHi ? '/hi/tools/destiny-number' : '/tools/destiny-number', imageSrc: '/images/dynamic/tools/destiny-number/hero.webp' },
          { id: 'child-name', name: isHi ? 'शिशु नाम अंकशास्त्र' : 'Child Name Numerology', description: isHi ? 'माता-पिता की जन्म तिथि से शुभ शिशु नाम खोजें।' : 'Discover baby names aligned with both parents’ Life Paths.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: माता-पिता DOB' : 'Input: Parents DOB', href: isHi ? '/hi/tools/child-name' : '/tools/child-name', imageSrc: '/images/dynamic/tools/baby-name-numerology/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ पारंपरिक अंकशास्त्र सिद्धांतों पर आधारित हैं।' : 'For educational and informational purposes only. Based on traditional numerology principles — not legal or professional advice.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
