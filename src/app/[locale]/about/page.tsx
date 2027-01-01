import { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { buildSocialMetadata, pickTitle, clampDescription } from '@/lib/seo/social-metadata';
import { StaticPageEntityGraph } from '@/components/seo/entity-graph';
import { ToolFaqGuide } from '@/components/heritage';
import { getAboutFaqs } from '@/lib/seo/site-page-faqs';
import { HnBreadcrumbs, HnLotusMark, HnRibbon } from '@/components/heritage/StotraPrimitives';
import '@/components/heritage/batch1-tools.css';
import '@/components/heritage/heritage-pages.css';

export const revalidate = 86400;

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = raw === 'hi' ? 'hi' : 'en';
  const title = pickTitle(
    locale === 'hi'
      ? ['वास्तुकार्ट के बारे में — मुफ्त वैदिक ज्योतिष प्लेटफॉर्म', 'वास्तुकार्ट के बारे में']
      : ['About VastuCart — Free Vedic Astrology & Vastu Platform', 'About VastuCart'],
  );
  const description = clampDescription(
    locale === 'hi'
      ? 'वास्तुकार्ट की कहानी, गणना सटीकता, निजता सिद्धांत और हमारा संपूर्ण वैदिक ब्रांड इकोसिस्टम।'
      : 'Our mission, story, Lahiri astronomical accuracy, privacy-by-architecture commitment, and the full VastuCart ecosystem of Vedic sites.',
    160,
  );
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: locale === 'en' ? '/about' : `/${locale}/about`,
      languages: { en: '/about', hi: '/hi/about', 'x-default': '/about' },
    },
    ...buildSocialMetadata({ title, description, url: locale === 'en' ? 'https://www.vastucart.in/about' : 'https://www.vastucart.in/hi/about', locale }),
  };
}

const ECOSYSTEM_SITES = [
  { domain: 'www.vastucart.in', href: 'https://www.vastucart.in', enTitle: 'VastuCart Tools Suite', hiTitle: 'वास्तुकार्ट टूल्स सूट', enDesc: 'Free, privacy-first Vedic astrology, numerology, panchang & Vastu calculators.', hiDesc: 'निशुल्क व निजी वैदिक ज्योतिष, अंकशास्त्र, पंचांग एवं वास्तु कैलकुलेटर।' },
  { domain: 'store.vastucart.in', href: 'https://store.vastucart.in', enTitle: 'VastuCart Store', hiTitle: 'वास्तुकार्ट स्टोर', enDesc: 'Lab-certified Rudraksha, handcrafted brass diyas, idols & puja essentials.', hiDesc: 'प्रमाणित रुद्राक्ष, हस्तनिर्मित पीतल दीपक, प्रतिमाएँ व पूजा सामग्री।' },
  { domain: 'consultations.vastucart.in', href: 'https://consultations.vastucart.in', enTitle: '1-on-1 Consultations', hiTitle: 'व्यक्तिगत परामर्श', enDesc: 'Private sessions with experienced Vedic astrologers & Vastu specialists.', hiDesc: 'अनुभवी वैदिक ज्योतिषी व वास्तु विशेषज्ञ से व्यक्तिगत गोपनीय सत्र।' },
  { domain: 'horoscope.vastucart.in', href: 'https://horoscope.vastucart.in', enTitle: 'Daily Horoscope', hiTitle: 'दैनिक राशिफल', enDesc: 'Calm, practical daily & periodic readings across all 12 Rashis.', hiDesc: 'सभी 12 राशियों के लिए शांत एवं संतुलित दैनिक राशिफल।' },
  { domain: 'stotra.vastucart.in', href: 'https://stotra.vastucart.in', enTitle: 'Sacred Stotras & Mantras', hiTitle: 'स्तोत्र व मंत्र संग्रह', enDesc: 'Devotional hymns, meanings & serene daily reading editions.', hiDesc: 'पवित्र स्तोत्र, अर्थ व सरल दैनिक पाठ संस्करण।' },
  { domain: 'muhurta.vastucart.in', href: 'https://muhurta.vastucart.in', enTitle: 'Shubh Muhurat & Panchang', hiTitle: 'शुभ मुहूर्त व पंचांग', enDesc: 'Daily tithi, nakshatra, Rahu Kaal & auspicious timing guides.', hiDesc: 'दैनिक तिथि, नक्षत्र, राहुकाल और शुभ समय मार्गदर्शन।' },
  { domain: 'kundali.vastucart.in', href: 'https://kundali.vastucart.in', enTitle: 'Kundali Hub', hiTitle: 'कुंडली केंद्र', enDesc: 'Focused birth chart reading guides, yogas & planetary knowledge.', hiDesc: 'जन्म कुंडली अध्ययन, योग व ग्रह मार्गदर्शन केंद्र।' },
  { domain: 'wedding.vastucart.in', href: 'https://wedding.vastucart.in', enTitle: 'Wedding Traditions', hiTitle: 'विवाह परंपरा व मिलान', enDesc: 'Marriage alignment, traditional customs & family timing resources.', hiDesc: 'विवाह अनुकूलता, पारंपरिक रीतियाँ व शुभ तिथियाँ।' },
  { domain: 'blog.vastucart.in', href: 'https://blog.vastucart.in', enTitle: 'VastuCart Editorial', hiTitle: 'वास्तुकार्ट लेखमाला', enDesc: 'In-depth educational articles on Vedic astrology, numerology & home harmony.', hiDesc: 'वैदिक ज्योतिष, अंकशास्त्र एवं गृह वास्तु पर विस्तृत शैक्षिक लेख।' },
];

export default async function AboutPage({ params }: Props) {
  const { locale: raw } = await params;
  const locale = raw === 'hi' ? 'hi' : 'en';
  setRequestLocale(locale);
  const isHi = locale === 'hi';

  const pillars = isHi
    ? [
        { num: '01', title: 'प्रमाणित सूत्र व पारदर्शिता', body: 'सभी निरयण गणनाएँ लाहिड़ी (चित्रापक्ष) अयनांश, मानक खगोलीय शृंखलाओं, NOAA सूर्योदय और BPHS सारणियों से जाँची जाती हैं। जहाँ विभिन्न परंपराएँ अलग मत रखती हैं, हम उसे स्पष्ट रूप से बताते हैं।' },
        { num: '02', title: 'आपकी जानकारी आपकी ही रहती है', body: 'बिना लॉगिन और बिना ईमेल के हर कैलकुलेटर कार्य करता है। आपके जन्म विवरण, नाम व घर के नक्शे सर्वर पर सहेजे नहीं जाते।' },
        { num: '03', title: 'भय-मुक्त व सम्मानजनक मार्गदर्शन', body: 'दोष भंग के नियमों को संतुलन के साथ प्रस्तुत किया जाता है। हम स्वास्थ्य निदान, सट्टा या प्रसव-पूर्व लिंग पहचान जैसे अनुचित दावे कभी नहीं करते।' },
        { num: '04', title: 'सदैव निशुल्क मूल टूल्स', body: 'वैदिक विज्ञान केवल महँगे परामर्श तक सीमित नहीं रहना चाहिए। मूल कैलकुलेटर निशुल्क रहते हैं और किसी भी उत्पाद की खरीद सदैव वैकल्पिक है।' },
      ]
    : [
        { num: '01', title: 'Verified Formulas & Open Limits', body: 'Sidereal positions rely on Lahiri (Chitrapaksha) ayanamsa, standard ephemeris series, NOAA sunrise/sunset, and classical BPHS tables. Where schools differ, we state both transparently.' },
        { num: '02', title: 'Your Birth Data Stays With You', body: 'Every calculator works immediately with zero sign-up. Personal birth details, names, phone digits, and room plans remain locally inside your browser tab.' },
        { num: '03', title: 'Calm, Fear-Free Guidance', body: 'Cancellation rules always appear alongside doshas. We never make medical, gambling, lifespan, or prenatal sex-indication claims—ever.' },
        { num: '04', title: 'Accessible Vedic Education', body: 'Classical tools should never sit behind paywalls. Our core suite remains free permanently; store items and consultations are strictly optional next steps.' },
      ];

  const faqs = getAboutFaqs(locale);

  return (
    <div className="b1-stage">
      <StaticPageEntityGraph
        locale={locale}
        pagePath="/about"
        pageType="AboutPage"
        heroImageUrl="https://www.vastucart.in/images/dynamic/tools/ishta-devata/hero-wide.webp"
        faqs={faqs.map((f) => ({ question: f.question, answer: f.answer }))}
        title={isHi ? 'वास्तुकार्ट के बारे में | VastuCart' : 'About VastuCart | VastuCart'}
        description={isHi ? 'वास्तुकार्ट का परिचय, गणना सटीकता और ब्रांड इकोसिस्टम।' : 'About VastuCart, our classical methodology, privacy standards, and brand ecosystem.'}
        breadcrumb={[
          { name: isHi ? 'होम' : 'Home', url: isHi ? 'https://www.vastucart.in/hi' : 'https://www.vastucart.in' },
          { name: isHi ? 'हमारे बारे में' : 'About', url: isHi ? 'https://www.vastucart.in/hi/about' : 'https://www.vastucart.in/about' },
        ]}
      />

      <section className="hn-hero hn-hero--inner">
        <img className="hn-hero-bg" src="/images/dynamic/tools/ishta-devata/hero-wide.webp" alt="" aria-hidden="true" fetchPriority="high" />
        <div className="hn-hero-scrim" aria-hidden="true" />
        <div className="hn-hero-in">
          <div className="hn-hero-copy">
            <HnBreadcrumbs items={[{ label: isHi ? 'होम' : 'Home', href: '/' }, { label: isHi ? 'हमारे बारे में' : 'About VastuCart' }]} />
            <p className="hn-pill-eye">{isHi ? 'हमारी कहानी · सटीकता · इकोसिस्टम' : 'Our Story · Rigor · Ecosystem'}</p>
            <h1 className="hn-hero-h1">{isHi ? 'वास्तुकार्ट के बारे में' : 'Where Classical Vedic Wisdom Meets Modern Clarity'}</h1>
            <p className="hn-hero-sub">{isHi ? 'हमारा लक्ष्य प्राचीन भारतीय ज्योतिष, अंकशास्त्र और वास्तु ज्ञान को शांत, सटीक, द्विभाषी और पूर्णतः निजी रूप में हर किसी तक पहुँचाना है।' : 'We build transparent, bilingual, privacy-first Vedic calculators and educational guides—free from paywalls, clutter, or fear-based claims.'}</p>
          </div>
        </div>
      </section>

      <HnRibbon
        ariaLabel={isHi ? 'वास्तुकार्ट परिचय आँकड़े' : 'VastuCart key metrics'}
        stats={[
          { value: '33', label: isHi ? 'निशुल्क टूल्स' : 'Live Tools', href: '/tools', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7h8M8 12h8M8 16h5" /></svg> },
          { value: '100%', label: isHi ? 'निजी गणना' : 'Private Math', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></svg> },
          { value: '9', label: isHi ? 'ब्रांड साइट्स' : 'Brand Sites', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></svg> },
          { value: 'EN·HI', label: isHi ? 'द्विभाषी संदर्भ' : 'Bilingual Depth', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6" /></svg> },
        ]}
      />

      <div className="hn-wrap hn-wrap--end">
        <section className="hn-intro" aria-labelledby="about-story-h">
          <div className="hn-intro-l">
            <h2 id="about-story-h">{isHi ? 'हमने वास्तुकार्ट क्यों बनाया' : 'Why We Built VastuCart'}</h2>
            <div className="hn-intro-orn" aria-hidden="true">
              <span className="ln" />
              <HnLotusMark size={20} />
              <span className="ln r" />
            </div>
          </div>
          <div>
            <p>
              {isHi
                ? 'करोड़ों लोग ज्योतिष, अंकशास्त्र और वास्तु से मार्गदर्शन चाहते हैं, पर ऑनलाइन अधिकतर वेबसाइटें या तो सटीक गणना नहीं दिखातीं, या भय पैदा करती हैं, या परिणामों को शुल्क के पीछे छिपाती हैं।'
                : 'Millions seek thoughtful guidance through Vedic astrology, numerology, and Vastu Shastra, yet most online calculators hide their math behind black boxes, frighten readers with severe labels, or lock basic results behind paywalls.'}
            </p>
            <p>
              {isHi
                ? 'हमने इसे बदला। हर कैलकुलेटर वे भाव, ग्रह अंश, दशा या अंक नियम स्पष्ट करता है जिनसे उत्तर बना है — हिंदी और अंग्रेज़ी दोनों भाषाओं में।'
                : 'We built an alternative rooted in craft and transparency: deterministic calculations, honest method notes, full English and Hindi parity, and a serene editorial experience that respects both tradition and modern intelligence.'}
            </p>
          </div>
        </section>

        <section className="hn-panel" aria-labelledby="about-pillars-h">
          <div className="hn-panel-h">
            <h2 id="about-pillars-h">
              <span style={{ color: '#b08d57', display: 'inline-flex' }}><HnLotusMark size={20} /></span>
              <span>{isHi ? 'हमारे चार सिद्धांत' : 'Our Four Core Standards'}</span>
            </h2>
          </div>
          <div className="hn-pillars-grid">
            {pillars.map((p) => (
              <div key={p.num} className="hn-pillar">
                <span className="hn-pillar-ico" aria-hidden="true">{p.num}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="hn-panel" aria-labelledby="about-eco-h">
          <div className="hn-panel-h">
            <h2 id="about-eco-h">
              <span style={{ color: '#b08d57', display: 'inline-flex' }}><HnLotusMark size={20} /></span>
              <span>{isHi ? 'वास्तुकार्ट ब्रांड इकोसिस्टम' : 'The VastuCart Brand Ecosystem'}</span>
            </h2>
          </div>
          <p className="hn-panel-sub">
            {isHi
              ? 'कैलकुलेटर, दैनिक राशिफल, पवित्र स्तोत्र, शुभ मुहूर्त, व्यक्तिगत परामर्श और प्रामाणिक पूजा सामग्री — एक समग्र परिवार।'
              : 'One unified family spanning free calculators, daily horoscopes, sacred texts, auspicious timing, personal consultations, and authentic store essentials.'}
          </p>
          <div className="hn-eco-grid">
            {ECOSYSTEM_SITES.map((s) => (
              <a key={s.domain} href={s.href} target="_blank" rel="noopener noreferrer" className="hn-eco-card">
                <span className="hn-eco-logo">
                  <img src="/logo-heritage.png" alt={`${isHi ? s.hiTitle : s.enTitle} logo`} width={40} height={40} loading="lazy" />
                </span>
                <span className="hn-eco-body">
                  <span className="hn-eco-domain">{s.domain}</span>
                  <h3 className="hn-eco-title">{isHi ? s.hiTitle : s.enTitle}</h3>
                  <p className="hn-eco-desc">{isHi ? s.hiDesc : s.enDesc}</p>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="hn-cta-band" aria-labelledby="about-cta-h">
          <div>
            <h2 id="about-cta-h">{isHi ? 'कोई प्रश्न या सुझाव साझा करना चाहते हैं?' : 'Questions, Corrections or Ideas?'}</h2>
            <p>{isHi ? 'हमारी संपादकीय व तकनीकी टीम सामान्य पूछताछ, साझेदारी और नए टूल सुझावों का स्वागत करती है।' : 'Reach our team directly for general enquiries, partnerships, bug reports, or new calculator requests.'}</p>
          </div>
          <div className="hn-cta-acts">
            <Link href="/contact" className="hn-btn-gold">{isHi ? 'संपर्क करें →' : 'Contact Us →'}</Link>
            <Link href="/disclaimer" className="hn-btn-ghost">{isHi ? 'पद्धति व अस्वीकरण' : 'Methodology & Terms'}</Link>
          </div>
        </section>
      </div>

      <ToolFaqGuide
        eyebrow={isHi ? 'वास्तुकार्ट प्रश्नोत्तरी' : 'About VastuCart FAQ'}
        heading={isHi ? 'हमारी कार्यप्रणाली व सिद्धांत' : 'Our Mission, Rigor & Ecosystem'}
        intro={isHi ? 'हमारी स्थापना, गणना सत्यापन, गोपनीयता नीति और 9-साइट ब्रांड परिवार से जुड़े उत्तर।' : 'Clear answers on how we verify calculations, protect privacy, and operate our free core suite.'}
        items={faqs}
        helpCard={{
          title: isHi ? 'संपादकीय टीम से जुड़ें' : 'Read Editorial Policy',
          description: isHi ? 'हमारे शास्त्रीय स्रोतों और त्रैमासिक समीक्षा मानकों को विस्तार से देखें।' : 'Inspect the classical texts and review cycle behind our interpretations.',
          ctaLabel: isHi ? 'संपादकीय पृष्ठ' : 'Editorial Standards',
          ctaHref: isHi ? '/hi/authors/vastucart-editorial' : '/authors/vastucart-editorial',
        }}
      />
    </div>
  );
}
