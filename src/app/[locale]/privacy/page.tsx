import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { LastUpdated } from '@/components/seo/last-updated';
import { Link } from '@/i18n/navigation';
import { buildSocialMetadata } from '@/lib/seo/social-metadata';
import { StaticPageEntityGraph } from '@/components/seo/entity-graph';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 86400;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isHi = locale === 'hi';
  const title = isHi ? 'गोपनीयता नीति — आपकी जन्म-तिथि डेटा की सुरक्षा | VastuCart' : 'Privacy Policy — How We Protect Your Birth Data | VastuCart';
  const description = isHi
    ? 'वास्तुकार्ट गोपनीयता नीति — आपकी जन्म तिथि, समय और स्थान की जानकारी कैसे सुरक्षित रखते हैं। किसी तीसरे पक्ष को बिक्री नहीं।'
    : 'VastuCart privacy policy — how we handle your birth date, time and place data. No third-party sale, no email required for calculators.';
  return {
    title: { absolute: title },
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
        { eye: "01 · आपकी जानकारी", title: "कैलकुलेटर में लिखी जानकारी", items: ["जन्म तिथि, समय, स्थान, नाम, वाहन नंबर और बाकी विवरण आपके अपने ब्राउज़र में ही गणना के काम आते हैं। वे हमें नहीं भेजे जाते और हमारे सर्वर पर नहीं रखे जाते।", "परिणाम पेज दिखाने के लिए ब्राउज़र ये विवरण उसी टैब में रखता है। टैब बंद करते ही वे हट जाते हैं।", "शेयर बटन केवल टूल का पता भेजते हैं, आपका परिणाम या नाम नहीं।"] },
        { eye: "02 · आगंतुक आँकड़े", title: "Google Analytics", items: ["हम Google Analytics से देखते हैं कि कौन-से पेज पढ़े जाते हैं। इसमें आपका ब्राउज़र, उपकरण, लगभग स्थान (देश या शहर), देखे गए पेज और आप किस साइट से आए, यह शामिल है।", "इसके लिए Google कुकी का उपयोग करता है। आप Google Analytics Opt-out ऐड-ऑन या अपने ब्राउज़र की कुकी सेटिंग से इसे रोक सकते हैं।", "हर वेबसाइट की तरह हमारा सर्वर भी आपका IP पता और खोला गया पेज देखता है, ताकि साइट चल सके और सुरक्षित रहे।"] },
        { eye: "03 · संदेश", title: "जब आप हमें लिखते हैं", items: ["संपर्क, त्रुटि रिपोर्ट, प्रतिक्रिया और टूल सुझाव के फ़ॉर्म में लिखी बातें ईमेल से हम तक पहुँचती हैं। हम उन्हें केवल उत्तर देने और साइट सुधारने के लिए उपयोग करते हैं।", "कृपया इन फ़ॉर्म में जन्म विवरण, पासवर्ड या बैंक की जानकारी न लिखें।"] },
        { eye: "04 · सुझाव", title: "परिणाम के नीचे हमारे सुझाव", items: ["परिणाम पेज पर हमारे स्टोर या परामर्श के सुझाव दिख सकते हैं। उन्हें चुनने के लिए केवल टूल का विषय और राशि, ग्रह या अंक जैसा एक सामान्य शब्द भेजा जाता है। आपका नाम, जन्म विवरण या संपर्क नहीं भेजा जाता।"] },
        { eye: "05 · आपका नियंत्रण", title: "बिना खाता, आपकी मर्ज़ी", items: ["किसी भी कैलकुलेटर के लिए खाता या ईमेल ज़रूरी नहीं है।", "हम आपकी निजी जानकारी न बेचते हैं, न किराए पर देते हैं।", "गोपनीयता के प्रश्न या भेजे गए संदेश को हटवाने के लिए support@vastucart.in पर लिखें या संपर्क पेज का उपयोग करें।"] },
      ]
    : [
        { eye: "01 · Your details", title: "What You Type into a Calculator", items: ["Dates, times and places of birth, names, vehicle numbers and other details are used for the calculation in your own browser. They are not sent to us and not kept on our servers.", "To show the result page, your browser keeps these details in that one tab. They are gone when you close the tab.", "Share buttons send only the address of the tool, never your result or your name."] },
        { eye: "02 · Visitor statistics", title: "Google Analytics", items: ["We use Google Analytics to see which pages are read. It records your browser and device, your rough location (country or city), the pages you open and the site you came from.", "Google uses cookies for this. You can stop it with the Google Analytics Opt-out add-on or in your browser’s cookie settings.", "Like every website, our server also sees your IP address and the page you open. It needs them to deliver the page and keep the site safe."] },
        { eye: "03 · Messages", title: "When You Write to Us", items: ["What you write in the contact, error report, feedback and tool request forms reaches us by email. We use it only to reply to you and to improve the site.", "Please do not put birth details, passwords or bank details in these forms."] },
        { eye: "04 · Suggestions", title: "Our Suggestions below a Result", items: ["A result page may show items from our store or consultations. To choose them, only the subject of the tool and a general word such as a sign, planet or number are sent. Your name, birth details and contact details are not sent."] },
        { eye: "05 · Your choice", title: "No Account Needed", items: ["No calculator asks for an account or an email address.", "We do not sell or rent your personal information.", "For a privacy question, or to have a message you sent us deleted, write to support@vastucart.in or use the contact page."] },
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
          <LastUpdated locale={locale} path="/privacy" className="b1-eye" />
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
