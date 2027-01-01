import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { buildSocialMetadata } from '@/lib/seo/social-metadata';
import { StaticPageEntityGraph } from '@/components/seo/entity-graph';
import { RequestToolForm } from './RequestToolForm';
import '@/components/heritage/batch1-tools.css';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isHi = locale === 'hi';
  const title = isHi ? 'नया टूल सुझाएँ | VastuCart' : 'Request a New Tool — VastuCart Roadmap';
  const description = isHi
    ? 'क्या आपको कोई नया ज्योतिष, अंकशास्त्र या वास्तु कैलकुलेटर चाहिए? अपना सुझाव हमें भेजें।'
    : 'Missing a Vedic astrology, numerology, panchang, or Vastu calculator? Suggest a new free tool for the VastuCart Tools Suite roadmap.';
  return {
    title,
    description,
    alternates: { canonical: isHi ? '/hi/request-tool' : '/request-tool', languages: { en: '/request-tool', hi: '/hi/request-tool', 'x-default': '/request-tool' } },
    ...buildSocialMetadata({ title, description, url: isHi ? 'https://www.vastucart.in/hi/request-tool' : 'https://www.vastucart.in/request-tool', locale }),
  };
}

export default async function RequestToolPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw === 'hi' ? 'hi' : 'en';
  setRequestLocale(locale);
  const isHi = locale === 'hi';

  return (
    <div className="b1-stage">
      <StaticPageEntityGraph
        locale={locale}
        pagePath="/request-tool"
        title={isHi ? 'नया टूल सुझाएँ | VastuCart' : 'Request a New Tool | VastuCart'}
        description={isHi ? 'नए कैलकुलेटर का सुझाव भेजें।' : 'Submit a request for a new free VastuCart calculator.'}
        breadcrumb={[
          { name: isHi ? 'होम' : 'Home', url: isHi ? 'https://www.vastucart.in/hi' : 'https://www.vastucart.in' },
          { name: isHi ? 'नया टूल सुझाएँ' : 'Request a Tool', url: isHi ? 'https://www.vastucart.in/hi/request-tool' : 'https://www.vastucart.in/request-tool' },
        ]}
      />
      <section className="b1-hero">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/career-predictor/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'नया टूल सुझाएँ' : 'Request a Tool'}</span></nav>
          <p className="b1-eye">{isHi ? 'रोडमैप व पाठक सुझाव' : 'Community Roadmap'}</p>
          <h1 className="b1-h1">{isHi ? 'एक नया टूल सुझाएँ' : 'Request a New Tool'}</h1>
          <p className="b1-sub">{isHi ? 'वास्तुकार्ट के निशुल्क ज्योतिष, अंकशास्त्र या वास्तु संग्रह में कोई उपयोगी कैलकुलेटर जोड़ना चाहते हैं? हमें बताएँ।' : 'Tell us which calculator, chart analyzer, or Vastu utility would help you most—our editorial and engineering teams review every request.'}</p>
        </div></div>
      </section>
      <section className="b1-form-wrap"><div className="ts-wrap"><RequestToolForm locale={locale} /></div></section>
      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'हम नए टूल्स कैसे चुनते हैं' : 'How We Evaluate New Tools'}</h2><span className="ln r" /></div>
        <div className="b1-3col">
          <article className="b1-lux b1-lux--dark"><p className="b1-lux-eye">01 · Classical Rigor</p><h3 className="b1-lux-title" style={{ fontSize: 20 }}>{isHi ? 'प्रमाणित शास्त्रीय सूत्र' : 'Verified Formulas Only'}</h3><p className="b1-lux-text" style={{ margin: 0 }}>{isHi ? 'प्रत्येक टूल की गणना पारंपरिक ग्रंथों और टेस्ट सूट से जाँची जाती है।' : 'Every formula is verified against classical texts and automated test suites.'}</p></article>
          <article className="b1-lux b1-lux--emerald"><p className="b1-lux-eye">02 · Ethical Care</p><h3 className="b1-lux-title" style={{ fontSize: 20 }}>{isHi ? 'सुरक्षित व सम्मानजनक' : 'Calm & Responsible'}</h3><p className="b1-lux-text" style={{ margin: 0 }}>{isHi ? 'हम भय फैलाने वाले या अवैध विषयों वाले टूल्स कभी नहीं बनाते।' : 'Zero fear-based claims, medical predictions, or harmful remedies.'}</p></article>
          <article className="b1-lux b1-lux--warm"><p className="b1-lux-eye">03 · Bilingual</p><h3 className="b1-lux-title" style={{ fontSize: 20 }}>{isHi ? 'हिंदी व अंग्रेज़ी दोनों में' : 'English & Hindi Together'}</h3><p className="b1-lux-text" style={{ margin: 0 }}>{isHi ? 'हर नया टूल दोनों भाषाओं और मोबाइल-प्रथम डिज़ाइन के साथ आता है।' : 'Every launched tool ships bilingually with full mobile responsiveness.'}</p></article>
        </div>
      </div></section>
    </div>
  );
}
