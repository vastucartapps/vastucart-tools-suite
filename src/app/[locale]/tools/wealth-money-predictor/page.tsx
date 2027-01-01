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
import { WealthForm } from './WealthForm';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 3600;
interface Props { params: Promise<{ locale: string }>; }

const WEALTH_ARCHETYPES = [
  { n: 1, en: 'Independent Pioneer', hi: 'स्वतंत्र नेतृत्व', descEn: 'Self-made ventures, executive pay & equity.', descHi: 'स्व-निर्मित व्यवसाय व नेतृत्व आय।' },
  { n: 2, en: 'Collaborative Builder', hi: 'साझेदारी निर्माता', descEn: 'Partnerships, advisory & steady reserves.', descHi: 'साझेदारी व स्थिर संचय।' },
  { n: 3, en: 'Creative Multiplier', hi: 'रचनात्मक विस्तार', descEn: 'Media, teaching, communication & brand growth.', descHi: 'ज्ञान, मीडिया व कला से आय।' },
  { n: 4, en: 'Structured Investor', hi: 'संरचित निवेशक', descEn: 'Long-term systems, land & disciplined assets.', descHi: 'योजनाबद्ध निवेश व स्थायी संपत्ति।' },
  { n: 5, en: 'Dynamic Trader', hi: 'गतिशील व्यापार', descEn: 'Sales, commerce, travel & diversified flows.', descHi: 'व्यापार, मार्केटिंग व विविध आय।' },
  { n: 6, en: 'Value Steward', hi: 'संतुलित समृद्धि', descEn: 'Design, hospitality, family business & luxury.', descHi: 'सुविधा, सेवा व परिवार व्यवसाय।' },
  { n: 7, en: 'Research Strategist', hi: 'रणनीतिक विशेषज्ञ', descEn: 'Specialist consulting, IP & deep expertise.', descHi: 'विशेषज्ञता व अनुसंधान आधारित धन।' },
  { n: 8, en: 'Empire Architect', hi: 'महान संचयकर्ता', descEn: 'Scale, finance, manufacturing & compound wealth.', descHi: 'बड़ा व्यवसाय, वित्त व दीर्घकालीन संपदा।' },
  { n: 9, en: 'Purpose Leader', hi: 'उद्देश्यपूर्ण दाता', descEn: 'Global reach, mission brands & impact ventures.', descHi: 'विस्तृत प्रभाव व जनकल्याणकारी आय।' },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: 'tools.numerology.wealthMoneyPredictor' });
  const title = t('meta.title');
  const description = t('meta.description');
  return {
    title: { absolute: title },
    description,
    keywords: t('meta.keywords').split(', '),
    alternates: {
      canonical: locale === 'en' ? '/tools/wealth-money-predictor' : `/${locale}/tools/wealth-money-predictor`,
      languages: { en: '/tools/wealth-money-predictor', hi: '/hi/tools/wealth-money-predictor', 'x-default': '/tools/wealth-money-predictor' },
    },
    openGraph: {
      title, description, type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/wealth-money-predictor' : `https://www.vastucart.in/${locale}/tools/wealth-money-predictor`,
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/wealth-money-predictor/hero.webp', width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['https://www.vastucart.in/images/blog/wealth-money-predictor/hero.webp'] },
  };
}

export default async function WealthMoneyPredictorPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.numerology.wealthMoneyPredictor' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/wealth-money-predictor' : 'https://www.vastucart.in/tools/wealth-money-predictor';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph locale={locale} toolSlug="wealth-money-predictor" toolName={t('meta.title')} toolDescription={t('meta.description')} categoryName={isHi ? 'अंक ज्योतिष' : 'Numerology'} categorySlug="numerology" faqs={faqs} heroImageUrl="https://www.vastucart.in/images/blog/wealth-money-predictor/hero.webp" />
      <section className="b1-hero b1-hero--emerald">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/wealth-money-predictor/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
            <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
            <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
            <Link href={toolCategoryPath('numerology')}>{isHi ? 'अंक ज्योतिष' : 'Numerology'}</Link><span aria-hidden="true">/</span>
            <span>{isHi ? 'धन भविष्यवाणी' : 'Wealth Predictor'}</span>
          </nav>
          <p className="b1-eye">{isHi ? 'धन अंक · मूलांक · अनुकूल वर्ष' : 'Wealth Number · Prosperity Years'}</p>
          <h1 className="b1-h1">{isHi ? 'धन व समृद्धि भविष्यवाणी' : 'Wealth & Money Predictor'}</h1>
          <p className="b1-sub">{isHi ? 'अपनी जन्म तिथि से धन अंक, वित्तीय स्वभाव, सर्वोत्तम आय स्रोत, आगामी शुभ वर्ष और व्यावहारिक समृद्धि उपाय जानें।' : 'Unlock your numerology Wealth Number, money karma, ideal income streams, favorable upcoming financial years, lucky elements & remedies.'}</p>
        </div></div>
      </section>

      <div className="vc-trust-strip" role="list"><div className="ts-wrap"><div className="vc-trust-row">
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'धन अंक + मूलांक मिलान' : 'Wealth & Mulank synergy'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg><span>{isHi ? 'आगामी अनुकूल वर्ष' : 'Upcoming prosperity years'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'आय स्रोत व उपाय' : 'Income paths & habits'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निशुल्क व निजी' : 'Private on this device'}</span></span>
      </div></div></div>

      <section className="b1-form-wrap"><div className="ts-wrap"><WealthForm locale={locale} /></div></section>

      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? '1 से 9 भाग्यांक के धन व्यक्तित्व' : 'Wealth Archetypes by Life Path (1–9)'}</h2><span className="ln r" /></div>
        <div className="b1-3col">
          {WEALTH_ARCHETYPES.map((w, i) => (
            <article key={w.n} className={`b1-lux${i % 3 === 0 ? ' b1-lux--emerald' : i % 3 === 1 ? ' b1-lux--dark' : ' b1-lux--warm'}`} style={{ padding: 18 }}>
              <p className="b1-lux-eye">{isHi ? `अंक ${w.n}` : `Number ${w.n}`}</p>
              <h3 className="b1-lux-title" style={{ fontSize: 18, marginBottom: 4 }}>{isHi ? w.hi : w.en}</h3>
              <p className="b1-lux-text" style={{ fontSize: 13.5 }}>{isHi ? w.descHi : w.descEn}</p>
            </article>
          ))}
        </div>
      </div></section>

      <section className="b1-band"><div className="b1-in"><ToolTakeaway slug="wealth-money-predictor" locale={locale} /></div></section>
      <HowWeCalculate heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'} subtitle={isHi ? 'मूलांक, भाग्यांक, धन अंक और व्यक्तिगत वर्ष चक्र के सामंजस्य से वित्तीय अनुकूलता निकाली जाती है।' : 'Evaluates how traditional prosperity numbers align with your Mulank and Life Path alongside upcoming Personal Year cycles.'} steps={[{ number: '1', title: isHi ? 'कोर धन अंक' : 'Core money numbers', description: isHi ? 'भाग्यांक, धन अंक व मूलांक की गणना।' : 'Computes Life Path, Wealth Number & Money Karma.' }, { number: '2', title: isHi ? 'अंक सामंजस्य स्कोर' : 'Harmony rating', description: isHi ? 'मित्र/सम/विरोधी अंक तालिका से स्कोर।' : 'Scores planetary friendship against traditional wealth digits.' }, { number: '3', title: isHi ? 'अनुकूल वर्ष व आदतें' : 'Favorable years', description: isHi ? 'आगामी प्रगतिशील वर्ष व व्यावहारिक उपाय।' : 'Flags prosperity years, lucky days, colors & wealth habits.' }]} considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'} considers={isHi ? ['धन अंक, भाग्यांक व मूलांक का सामंजस्य', 'वित्तीय स्वभाव, शक्तियाँ व सावधानियाँ', 'आगामी शुभ वर्ष, शुभ दिन व उपाय'] : ['Wealth Number, Life Path & Mulank harmony', 'Financial strengths, challenges & income paths', 'Upcoming prosperity years, lucky days & colors']} limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'} limitationsText={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। यह वित्तीय या निवेश सलाह नहीं है।' : 'For educational and informational purposes only — this is not financial or investment advice.'} samplePlate="WEALTH" sampleTiles={[{ ch: 'W', val: 6 }, { ch: 'L', val: 8 }, { ch: 'M', val: 5 }]} sampleCoreNumber="8" />
      <FAQSection variant="heritage" eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'} title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'} intro={isHi ? 'धन अंक, भाग्यशाली वर्ष, निवेश आदतों और अंक ज्योतिष से जुड़े सामान्य प्रश्न।' : 'Common questions on Wealth Numbers, Money Karma & favorable financial years.'} faqs={faqs} helpCard={{ title: isHi ? 'बैंक खाता संख्या जाँचें?' : 'Check your bank account number?', description: isHi ? 'अपने खाते के अंतिम अंकों का अपने मूलांक व भाग्यांक से सामंजस्य देखें।' : 'Verify how your bank account total harmonizes with your birth numbers.', ctaLabel: isHi ? 'बैंक खाता अंक टूल खोलें' : 'Open Bank Account Tool', ctaHref: isHi ? '/hi/tools/lucky-bank-account-number' : '/tools/lucky-bank-account-number' }} />
      <ShareToolOrResult mode="tool" heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'} subtitle={isHi ? 'यह निशुल्क धन व समृद्धि कैलकुलेटर मित्रों व परिवार के साथ साझा करें ताकि वे अपना धन अंक, वित्तीय स्वभाव, आय स्रोत और आगामी शुभ वर्ष निशुल्क देख सकें। सभी गणनाएँ आपके डिवाइस पर निजी रहती हैं।' : 'Share this free Wealth & Money Predictor with family and friends so they can explore their Wealth Number, ideal income paths, favorable prosperity years, and practical financial habits privately on their device.'} cardEyebrow="VastuCart" cardTitle={isHi ? 'धन भविष्यवाणी कैलकुलेटर' : 'Wealth & Money Predictor'} cardSub={isHi ? 'धन अंक + अनुकूल वर्ष' : 'Numerology Prosperity Blueprint'} cardImageSrc="/images/dynamic/tools/wealth-money-predictor/hero.webp" shareUrl={toolUrl} shareText={isHi ? 'जन्म तिथि से अपना धन अंक व आगामी शुभ वर्ष निशुल्क जानें:' : 'Discover your numerology Wealth Number & prosperity years free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'} subtitle={isHi ? 'बैंक खाता अंक, भाग्योदय वर्ष, व्यवसाय नाम और राजयोग।' : 'Explore Bank Account Number, Bhagyodaya Year, Business Name & Raj Yoga.'} variant="four-up" items={[{ id: 'lucky-bank-account-number', name: isHi ? 'शुभ बैंक खाता अंक' : 'Bank Account Number', description: isHi ? 'खाते की धन अनुकूलता।' : 'Account number harmony.', categoryLabel: isHi ? 'श्रेणी: अंक ज्योतिष' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: अंतिम अंक' : 'Input: Account Digits', href: isHi ? '/hi/tools/lucky-bank-account-number' : '/tools/lucky-bank-account-number', imageSrc: '/images/dynamic/tools/lucky-bank-account-number/hero.webp' }, { id: 'bhagyodaya-year', name: isHi ? 'भाग्योदय वर्ष' : 'Bhagyodaya Year', description: isHi ? 'जीवन के भाग्यशाली वर्ष।' : 'Peak fortune years.', categoryLabel: isHi ? 'श्रेणी: अंक ज्योतिष' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Birth Date', href: isHi ? '/hi/tools/bhagyodaya-year' : '/tools/bhagyodaya-year', imageSrc: '/images/dynamic/tools/bhagyodaya/hero.webp' }, { id: 'business-name', name: isHi ? 'व्यवसाय नाम अंक' : 'Business Name', description: isHi ? 'कंपनी नाम की शक्ति।' : 'Brand vibration check.', categoryLabel: isHi ? 'श्रेणी: अंक ज्योतिष' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: नाम व जन्म तिथि' : 'Input: Name & DOB', href: isHi ? '/hi/tools/business-name' : '/tools/business-name', imageSrc: '/images/dynamic/tools/business-name-numerology/hero.webp' }, { id: 'raj-yoga', name: isHi ? 'राजयोग कैलकुलेटर' : 'Raj Yoga Calculator', description: isHi ? 'कुंडली के धन व राजयोग।' : 'Kundli prosperity yogas.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/raj-yoga' : '/tools/raj-yoga', imageSrc: '/images/dynamic/tools/raj-yoga/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। यह वित्तीय या निवेश सलाह नहीं है।' : 'For educational and informational purposes only. This is not financial or investment advice.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
