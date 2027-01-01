import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { toolCategoryPath } from '@/config/routes';
import { getAllNumberMeanings } from '@/lib/vastu/house-number';
import { validateLocale } from '@/lib/utils/translations';
import { buildSocialMetadata, pageUrl, pickTitle, clampDescription } from '@/lib/seo/social-metadata';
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
import { HouseNumberForm } from './HouseNumberForm';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 3600;

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: 'houseNumber' });
  const rawTitle = t('meta.title');
  const title = pickTitle([rawTitle, rawTitle.replace(/\s*\|\s*VastuCart\s*$/, '').trim()]);
  const description = clampDescription(t('meta.description'), 160);
  const canonical = '/tools/house-number';
  return {
    title: { absolute: title },
    description,
    keywords: t('meta.keywords'),
    alternates: {
      canonical: locale === 'en' ? canonical : `/${locale}${canonical}`,
      languages: { en: canonical, hi: `/hi${canonical}`, 'x-default': canonical },
    },
    ...buildSocialMetadata({ title, description, url: pageUrl(locale, canonical), locale, type: 'website' }),
  };
}

export default async function HouseNumberPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'houseNumber' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const meanings = getAllNumberMeanings();
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/house-number' : 'https://www.vastucart.in/tools/house-number';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="house-number"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'वास्तु शास्त्र' : 'Vastu Shastra'}
        categorySlug="vastu"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/house-number/hero.webp"
      />

      <section className="b1-hero b1-hero--slate">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/house-number/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('vastu')}>{isHi ? 'वास्तु' : 'Vastu'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'घर संख्या' : 'House Number'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'वास्तु और अंकशास्त्र' : 'Vastu Numerology'}</p>
            <h1 className="b1-h1">{isHi ? 'मकान / फ्लैट नंबर वास्तु कैलकुलेटर' : 'House Number Vastu Calculator'}</h1>
            <p className="b1-sub">
              {isHi
                ? 'देखें कि आपका घर या फ्लैट नंबर किस ग्रह की ऊर्जा से चलता है, स्वामी की जन्म तिथि से कितना मेल खाता है, और सरल वास्तु उपाय क्या हैं।'
                : 'Check your home or flat number’s planetary energy, score compatibility with your birth date, and get practical entrance remedies — without changing your address.'}
            </p>
          </div>
        </div>
      </section>

      <div className="vc-trust-strip" role="list">
        <div className="ts-wrap">
          <div className="vc-trust-row">
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /><path d="M12 20C8 17 4.5 13 4 8c4 1 7 4.5 8 12Z" /><path d="M12 20c4-3 7.5-7 8-12-4 1-7 4.5-8 12Z" /></svg><span>{isHi ? '1–9 पूर्ण वास्तु गाइड' : '1–9 Vastu guide'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'अक्षर सहित गणना' : 'Letters & digits included'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निजी और निशुल्क' : 'Free & private'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'दो घरों की तुलना' : 'Compare two homes'}</span></span>
          </div>
        </div>
      </div>

      <section className="b1-form-wrap">
        <div className="ts-wrap">
          <HouseNumberForm locale={locale} />
        </div>
      </section>

      <section className="b1-band b1-band--bleed">
        <div className="b1-why">
          <img src="/images/blog/house-number/concept.webp" alt="" loading="lazy" />
          <div className="b1-why-body">
            <h2 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 'clamp(26px, 2.7vw, 36px)', fontWeight: 700, color: 'var(--vc-oxblood)', margin: 0 }}>
              {isHi ? 'फ्लैट नंबर बदलना ज़रूरी नहीं — संतुलन मायने रखता है' : 'You Never Need to Change Your Flat Number'}
            </h2>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.62, color: 'var(--vc-charcoal)', maxWidth: '64ch' }}>
              {isHi
                ? 'यदि कोई घर संख्या आपके अंकों से कम मेल खाती है (जैसे राहु/शनि प्रधान 4 या 8), तो वास्तु और अंकशास्त्र प्रवेश द्वार के रंग, प्रकाश, दिशा संतुलन और नेमप्लेट में एक शुभ अक्षर जोड़ने जैसे आसान उपाय सुझाते हैं।'
                : 'When an apartment or plot number feels demanding for your birth chart, traditional Vastu remedies focus on what you can easily adjust — entrance lighting, colour balance, placement, and an optional letter balance on the nameplate.'}
            </p>
          </div>
        </div>
      </section>

      {/* SSR 1–9 House Number Vastu Guide */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? '1 से 9 तक मकान संख्या वास्तु गाइड' : 'House Numbers 1 to 9 Reference Guide'}</h2><span className="ln r" /></div>
          <p className="b1-sec-sub">
            {isHi
              ? 'प्रत्येक एकल अंक का स्वामी ग्रह, तत्व, शुभ दिशा और परिवार के लिए ऊर्जा संक्षेप में।'
              : 'Quick architectural & planetary reference for every reduced house number from 1 through 9.'}
          </p>
          <div className="b1-3col">
            {meanings.map((m) => (
              <article key={m.number} className={`b1-lux${m.energy === 'challenging' ? ' b1-lux--slate' : m.number === 6 || m.number === 1 ? ' b1-lux--warm' : ''}`}>
                <div className="b1-lux-head">
                  <span className={`b1-seal${m.energy === 'challenging' ? ' b1-jewel--gold' : ''}`} style={m.energy === 'challenging' ? { background: 'linear-gradient(180deg, #fae8c0, #d8b26e)', color: '#101824' } : undefined}>{m.number}</span>
                  <div>
                    <p className="b1-lux-eye">{m.planet[locale]} · {m.element[locale]}</p>
                    <h3 className="b1-lux-title">{isHi ? `दिशा: ${m.direction.hi}` : `${m.direction.en} Direction`}</h3>
                  </div>
                </div>
                <p className="b1-lux-text">{m.keywords.map((k) => k[locale]).join(' · ')}</p>
                <div className="b1-pill-row">
                  <span className="b1-pill">{m.energy === 'positive' ? (isHi ? 'सकारात्मक ऊर्जा' : 'Harmonious') : (isHi ? 'उपाय सहायक' : 'Needs Balance')}</span>
                  <span className="b1-pill">{m.colors.slice(0, 2).map((c) => c[locale]).join(', ')}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={isHi ? 'मकान संख्या के सभी अंकों और अंग्रेजी अक्षरों (A=1…I=9 चक्र) को जोड़कर एकल अंक निकाला जाता है।' : 'Every digit and letter in your address is reduced to a single vibration (1–9) and matched with your birth date.'}
        steps={[
          { number: '1', title: isHi ? 'अंक और अक्षर योग' : 'Sum digits & letters', description: isHi ? 'B-402 में अक्षर B (2) + 4 + 0 + 2 = 8।' : 'Example: B-402 converts B (2) + 4 + 0 + 2 = 8.' },
          { number: '2', title: isHi ? 'ग्रह व तत्व पहचान' : 'Map Vastu profile', description: isHi ? '1–9 अंक से ग्रह स्वामी, तत्व, शुभ रंग और दिशा तय करें।' : 'Assign planet, element, lucky direction & palette.' },
          { number: '3', title: isHi ? 'निजी स्कोर व उपाय' : 'Owner harmony & remedies', description: isHi ? 'जन्म तिथि होने पर /5 स्कोर और सरल नेमप्लेट अक्षर उपाय दें।' : 'If DOB is added, compute /5 harmony score & entrance remedies.' },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={isHi ? ['ब्लॉक अक्षर सहित पूरा पता', 'स्वामी मूलांक व भाग्यांक', 'वास्तु दिशा व रंग संतुलन'] : ['Full flat number including letters', 'Owner Mulank & Bhagyank (/5)', 'Practical Vastu & entrance remedies']}
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। बड़े संपत्ति निर्णय से पहले स्थल वास्तु निरीक्षण भी कराएँ।' : 'For educational and informational purposes only — physical Vastu layout, sunlight & entrance orientation also matter.'}
        samplePlate="B-402"
        sampleTiles={[{ ch: 'B', val: 2 }, { ch: '4', val: 4 }, { ch: '0', val: 0 }, { ch: '2', val: 2 }]}
        sampleCoreNumber="8"
      />

      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="house-number" locale={locale} />
      </div>

      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={isHi ? 'फ्लैट नंबर, वास्तु उपाय, नेमप्लेट सुधार और घर खरीदने से जुड़े प्रश्न।' : 'Common questions about flat number numerology, remedies & home buying.'}
        faqs={faqs}
        helpCard={{ title: isHi ? 'संपूर्ण गृह वास्तु?' : 'Need a full home Vastu audit?', description: isHi ? 'हर कमरे और मुख्य द्वार के लिए हमारे वास्तु विशेषज्ञों से सलाह लें।' : 'Pair address numerology with room-by-room direction guidance.', ctaLabel: isHi ? 'रूम वास्तु सलाहकार खोलें' : 'Open Room Advisor', ctaHref: isHi ? '/hi/tools/room-advisor' : '/tools/room-advisor' }}
      />

      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={isHi ? 'यह निशुल्क मकान / फ्लैट नंबर वास्तु कैलकुलेटर घर खरीदने या किराए पर लेने वाले मित्रों के साथ साझा करें ताकि वे तुरंत तुलना कर सकें।' : 'Share this free House Number Vastu calculator with friends buying or renting a home so they can compare options and remedies privately.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'घर नंबर वास्तु कैलकुलेटर' : 'House Number Vastu'}
        cardSub={isHi ? 'ग्रह, दिशा और आसान उपाय' : 'Check Address Harmony & Remedies'}
        cardImageSrc="/images/dynamic/tools/house-number/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'अपने मकान या फ्लैट नंबर की वास्तु अनुकूलता और उपाय निशुल्क जाँचें:' : 'Check your house or flat number Vastu harmony & remedies free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
        subtitle={isHi ? 'रूम वास्तु सलाहकार, शुभ वाहन संख्या, लो शु ग्रिड और शुभ नंबर भी देखें।' : 'Explore Room Advisor, Lucky Vehicle Number, Lo Shu Grid & Lucky Number.'}
        variant="four-up"
        items={[
          { id: 'room-advisor', name: isHi ? 'रूम वास्तु सलाहकार' : 'Vastu Room Advisor', description: isHi ? 'प्रत्येक कमरे की आदर्श दिशा और रंग जानें।' : 'Ideal placement & colours for every room.', categoryLabel: isHi ? 'श्रेणी: वास्तु' : 'Category: Vastu', inputLabel: isHi ? 'इनपुट: कमरा + दिशा' : 'Input: Room + Facing', href: isHi ? '/hi/tools/room-advisor' : '/tools/room-advisor', imageSrc: '/images/blog/house-number/remedy.webp' },
          { id: 'lucky-vehicle-number', name: isHi ? 'शुभ वाहन संख्या' : 'Lucky Vehicle Number', description: isHi ? 'अपनी गाड़ी के नंबर की अनुकूलता जाँचें।' : 'Score your car or bike registration plate.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: वाहन + DOB' : 'Input: Plate + DOB', href: isHi ? '/hi/tools/lucky-vehicle-number' : '/tools/lucky-vehicle-number', imageSrc: '/images/dynamic/tools/vehicle/hero.webp' },
          { id: 'lo-shu-grid', name: isHi ? 'लो शु ग्रिड' : 'Lo Shu Grid', description: isHi ? 'जन्म तिथि के अनुपस्थित अंक व उपाय।' : 'Explore your 3×3 birth matrix & remedies.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Birth Date', href: isHi ? '/hi/tools/lo-shu-grid' : '/tools/lo-shu-grid', imageSrc: '/images/dynamic/tools/loshu/hero-board.webp' },
          { id: 'lucky-number', name: isHi ? 'शुभ अंक कैलकुलेटर' : 'Lucky Number', description: isHi ? 'मूलांक, भाग्यांक और शुभ तिथियाँ जानें।' : 'Find your personal lucky numbers & dates.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Birth Date', href: isHi ? '/hi/tools/lucky-number' : '/tools/lucky-number', imageSrc: '/images/dynamic/tools/lucky-number/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये सुझाव पारंपरिक वास्तु व अंकशास्त्र सिद्धांतों पर आधारित हैं।' : 'For educational and informational purposes only. Based on traditional Vastu & numerology principles.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
