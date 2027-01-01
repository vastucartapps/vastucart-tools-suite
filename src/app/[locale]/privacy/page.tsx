import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { buildSocialMetadata } from '@/lib/seo/social-metadata';
import { StaticPageEntityGraph } from '@/components/seo/entity-graph';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 86400;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isHi = locale === 'hi';
  const title = isHi ? 'गोपनीयता नीति — जन्म डेटा की सुरक्षा' : 'Privacy Policy — How We Protect Your Birth Data';
  const description = isHi
    ? 'आपके जन्म विवरण, नाम और स्थान पूरी तरह आपके ब्राउज़र में निजी रूप से प्रोसेस होते हैं। कोई तृतीय-पक्ष बिक्री नहीं।'
    : 'Your birth date, time, name, and place are calculated locally in your browser and never sold or stored on our servers.';
  return {
    title,
    description,
    alternates: {
      canonical: isHi ? '/hi/privacy' : '/privacy',
      languages: { en: '/privacy', hi: '/hi/privacy', 'x-default': '/privacy' },
    },
    ...buildSocialMetadata({ title, description, url: isHi ? 'https://www.vastucart.in/hi/privacy' : 'https://www.vastucart.in/privacy', locale }),
  };
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw === 'hi' ? 'hi' : 'en';
  setRequestLocale(locale);
  const isHi = locale === 'hi';

  const sections = isHi
    ? [
        { eye: '01 · स्थानीय गणना', title: 'कैलकुलेटर इनपुट पूर्णतः निजी', items: ['आपके द्वारा दर्ज की गई जन्म तिथि, जन्म समय, स्थान, नाम, वाहन संख्या या घर का नक्शा आपके अपने ब्राउज़र में ही गणना हेतु प्रयुक्त होता है।', 'हम आपका जन्म डेटा अपने सर्वर पर सहेजते नहीं हैं और न ही किसी विज्ञापन नेटवर्क या तृतीय पक्ष को बेचते हैं।', 'परिणाम साझा करने पर भी केवल टूल का लिंक साझा होता है — आपकी व्यक्तिगत प्रविष्टि नहीं।'] },
        { eye: '02 · आवश्यक एनालिटिक्स', title: 'सामान्य वेबसाइट आँकड़े', items: ['वेबसाइट की गति, भाषा चयन और लोकप्रिय टूल्स समझने के लिए हम गोपनीयता-अनुकूल वेब एनालिटिक्स का उपयोग करते हैं।', 'इकोसिस्टम उत्पाद/परामर्श सुझावों में कोई जन्म तिथि, नाम या निजी पहचान नहीं भेजी जाती।'] },
        { eye: '03 · कुकीज़', title: 'कुकीज़ व ब्राउज़र स्टोरेज', items: ['भाषा प्राथमिकता (EN / HI) और वर्तमान सत्र का परिणाम सहेजने के लिए सीमित लोकल स्टोरेज का उपयोग होता है।', 'आप अपने ब्राउज़र सेटिंग्स से कभी भी लोकल स्टोरेज या कुकीज़ हटा सकते हैं।'] },
        { eye: '04 · आपके अधिकार', title: 'डेटा नियंत्रण व संपर्क', items: ['आप बिना खाता बनाए या ईमेल दिए हमारे सभी कैलकुलेटर निशुल्क उपयोग कर सकते हैं।', 'गोपनीयता से जुड़े प्रश्नों हेतु support@vastucart.in पर ईमेल करें।'] },
      ]
    : [
        { eye: '01 · Client-Side Processing', title: 'Your Birth Data Stays on Your Device', items: ['Dates of birth, birth times, places, names, vehicle numbers, bank digits, and floor-plan markers entered into our tools are processed locally in your browser.', 'We do not store your calculator inputs on our servers, and we never sell or rent personal information to any third party.', 'Share buttons share only the public tool URL—never your private chart or calculated values.'] },
        { eye: '02 · Zero-PII Ecosystem Signals', title: 'How Related Recommendations Work', items: ['When live store items or consultations appear beneath a result page, only anonymous category labels (such as "rashi" or "vastu") are passed to ads.vastucart.in.', 'No date of birth, name, place, phone number, or email is ever sent through the recommendation API.'] },
        { eye: '03 · Cookies & Storage', title: 'Minimal Cookies & Preferences', items: ['Essential storage remembers your EN/HI language preference and keeps your current calculation alive inside the active browser tab.', 'You may clear cookies or session storage anytime directly in your browser settings.'] },
        { eye: '04 · Your Control', title: 'No Sign-Up Required & Contact', items: ['Every calculator works immediately with zero account creation or mandatory email address.', 'For privacy questions or removal requests, write to support@vastucart.in.'] },
      ];

  return (
    <div className="b1-stage">
      <StaticPageEntityGraph
        locale={locale}
        pagePath="/privacy"
        title={isHi ? 'गोपनीयता नीति | VastuCart' : 'Privacy Policy | VastuCart'}
        description={isHi ? 'वास्तुकार्ट गोपनीयता नीति।' : 'VastuCart Privacy Policy.'}
        breadcrumb={[
          { name: isHi ? 'होम' : 'Home', url: isHi ? 'https://www.vastucart.in/hi' : 'https://www.vastucart.in' },
          { name: isHi ? 'गोपनीयता नीति' : 'Privacy Policy', url: isHi ? 'https://www.vastucart.in/hi/privacy' : 'https://www.vastucart.in/privacy' },
        ]}
      />
      <section className="b1-hero b1-hero--emerald">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/ishta-devata/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'गोपनीयता नीति' : 'Privacy Policy'}</span></nav>
          <p className="b1-eye">{isHi ? 'अंतिम अद्यतन: जनवरी 2027' : 'Last Updated: January 2027'}</p>
          <h1 className="b1-h1">{isHi ? 'गोपनीयता नीति' : 'Privacy Policy'}</h1>
          <p className="b1-sub">{isHi ? 'आपकी जन्म तिथि, नाम और विवरण की सुरक्षा हमारी सर्वोच्च प्राथमिकता है — कोई खाता नहीं, कोई डेटा बिक्री नहीं।' : 'Privacy by architecture: your personal birth inputs stay strictly in your browser, with zero mandatory accounts and zero data sales.'}</p>
        </div></div>
      </section>

      <section className="b1-band"><div className="b1-in">
        <div className="b1-2col">
          {sections.map((s) => (
            <article key={s.eye} className="b1-lux" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <p className="b1-lux-eye" style={{ marginBottom: 0 }}>{s.eye}</p>
              <h2 className="b1-lux-title" style={{ fontSize: 22, margin: 0 }}>{s.title}</h2>
              <ul className="b1-wow-list">
                {s.items.map((it, idx) => <li key={idx}><span>{it}</span></li>)}
              </ul>
            </article>
          ))}
        </div>

        <div className="b1-act-row" style={{ marginTop: 34 }}>
          <Link href="/terms" className="b1-act-btn">{isHi ? 'सेवा की शर्तें →' : 'Terms of Service →'}</Link>
          <Link href="/disclaimer" className="b1-act-btn">{isHi ? 'सटीकता व अस्वीकरण →' : 'Disclaimer & Methodology →'}</Link>
          <Link href="/tools" className="b1-act-btn dark">{isHi ? 'सभी टूल्स देखें →' : 'Explore All Tools →'}</Link>
        </div>
      </div></section>
    </div>
  );
}
