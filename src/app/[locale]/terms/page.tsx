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
  const title = isHi ? 'सेवा की शर्तें — वास्तुकार्ट ज्योतिष कैलकुलेटर | VastuCart' : 'Terms of Service — VastuCart Astrology Calculators | VastuCart';
  const description = isHi
    ? 'वास्तुकार्ट के मुफ्त ज्योतिष, अंक ज्योतिष और वास्तु कैलकुलेटर उपयोग की शर्तें। उपयोग अधिकार, अस्वीकरण और सीमाएं।'
    : 'Terms of service for using VastuCart\'s free astrology, numerology and vastu calculators. Usage rights, disclaimers and limitations.';
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: isHi ? '/hi/terms' : '/terms',
      languages: { en: '/terms', hi: '/hi/terms', 'x-default': '/terms' },
    },
    ...buildSocialMetadata({ title, description, url: isHi ? 'https://www.vastucart.in/hi/terms' : 'https://www.vastucart.in/terms', locale }),
  };
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw === 'hi' ? 'hi' : 'en';
  setRequestLocale(locale);
  const isHi = locale === 'hi';

  const sections = isHi
    ? [
        { eye: '01 · स्वीकृति', title: 'शर्तों की स्वीकृति', items: ['vastucart.in और इसके टूल्स का उपयोग करके आप इन सेवा की शर्तों एवं लागू कानूनों का पालन करने हेतु सहमत होते हैं।', 'यदि आप किसी शर्त से असहमत हैं, तो कृपया इस वेबसाइट की सेवाओं का उपयोग न करें।', 'ये शर्तें सभी आगंतुकों, पाठकों एवं टूल उपयोगकर्ताओं पर लागू होती हैं।'] },
        { eye: '02 · शैक्षिक उद्देश्य', title: 'सटीकता व परामर्श अस्वीकरण', items: ['इस वेबसाइट पर उपलब्ध सभी अंकशास्त्र, वैदिक ज्योतिष और वास्तु गणनाएँ केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए हैं।', 'ये उपकरण पारंपरिक भारतीय गणनाओं और शास्त्रीय संदर्भों पर आधारित हैं — इन्हें पेशेवर चिकित्सकीय, विधिक, वित्तीय या मनोवैज्ञानिक सलाह का विकल्प नहीं माना जाना चाहिए।', 'हम दी गई किसी भी जानकारी की सटीकता, विश्वसनीयता या पूर्णता की कोई गारंटी नहीं देते।', 'जीवन के किसी भी बड़े या संवेदनशील निर्णय से पहले कृपया किसी योग्य विशेषज्ञ या अनुभवी परामर्शदाता से व्यक्तिगत परामर्श अवश्य लें।'] },
        { eye: '03 · व्यक्तिगत उपयोग', title: 'सेवाओं का उचित उपयोग', items: ['आप हमारे कैलकुलेटरों का व्यक्तिगत, गैर-व्यावसायिक और अध्ययन उपयोग निशुल्क कर सकते हैं।', 'इस साइट का उपयोग किसी अवैध उद्देश्य के लिए, इसकी सुरक्षा में बाधा डालने के लिए या अनधिकृत रूप से हमारे सिस्टम तक पहुँचने के लिए न करें।', 'परिणामों का उपयोग किसी को हानि पहुँचाने, धोखा देने या भ्रमित करने के लिए न करें।', 'स्वचालित स्क्रैपिंग, रिवर्स इंजीनियरिंग, अनधिकृत डेटा संग्रहण या सिस्टम बाधा डालना वर्जित है।', 'हम बिना पूर्व सूचना के किसी भी टूल या फीचर में सुधार, परिवर्तन या अस्थायी रोक लगाने का अधिकार सुरक्षित रखते हैं।'] },
        { eye: '04 · बौद्धिक संपदा', title: 'सामग्री व डिज़ाइन अधिकार', items: ['वास्तुकार्ट का नाम, प्रतीक चिह्न, इंटरफ़ेस डिज़ाइन, लेखन सामग्री और गणना कोड वास्तुकार्ट के बौद्धिक संपदा अधिकारों द्वारा सुरक्षित हैं।', 'पूर्व लिखित अनुमति के बिना किसी भी भाग की व्यावसायिक पुनरावृत्ति या पुनर्वितरण निषिद्ध है।', 'वास्तुकार्ट नाम, लोगो और संबंधित चिह्न वास्तुकार्ट के ट्रेडमार्क हैं।'] },
        { eye: '05 · अपडेट व संपर्क', title: 'शर्तों में परिवर्तन', items: ['हम समय-समय पर इन शर्तों को अपडेट कर सकते हैं; अद्यतन तिथि इस पृष्ठ के शीर्ष पर प्रदर्शित रहती है।', 'परिवर्तन के बाद साइट का उपयोग जारी रखने का अर्थ है कि आप नई शर्तें स्वीकार करते हैं। कृपया समय-समय पर यह पृष्ठ पढ़ें।', 'सेवा की शर्तों से जुड़े किसी भी प्रश्न के लिए support@vastucart.in पर संपर्क करें।'] },
      ]
    : [
        { eye: '01 · Acceptance', title: 'Acceptance of These Terms', items: ['By accessing vastucart.in or using any calculator, guide, or tool on this site, you agree to be bound by these Terms of Service and all applicable laws.', 'If you do not agree with any provision below, please discontinue use of the site.', 'These terms apply to all visitors, learners, practitioners, and readers.'] },
        { eye: '02 · Scope & Accuracy', title: 'Educational Purpose & Professional Advice', items: ['Every astrology, numerology, panchang, and Vastu tool on VastuCart is provided strictly for educational, reflective, and informational purposes only.', 'Readings follow the traditional Vedic and numerological rules, in the same way for everyone. They are not guaranteed predictions and do not replace professional medical, legal, financial, architectural, or psychological counsel.', 'We give no guarantee that any information here is accurate, reliable, or complete.', 'Before making significant personal, family, health, property, or financial decisions, always consult a qualified, certified professional alongside your own judgment.'] },
        { eye: '03 · Permitted Use', title: 'Personal Use & Prohibited Conduct', items: ['You may use our calculators freely for personal, family, and non-commercial educational exploration.', 'You must not use the site for any illegal purpose, interfere with its security, or try to reach our systems in ways that are not allowed.', 'You must not use results to harm, deceive, or mislead another person.', 'Automated scraping, bulk extraction, unauthorized system probing, or redistributing our calculators as a competing service is strictly prohibited.', 'We reserve the right to refine, update, pause, or retire any tool to maintain accuracy and editorial quality.'] },
        { eye: '04 · Intellectual Property', title: 'Content, Design & Algorithms', items: ['All VastuCart brand assets, visual systems, original copy, structured interpretations, and software implementations are owned by VastuCart and protected by applicable copyright and trademark laws.', 'Our tools, methods, and content may not be copied, changed, or distributed without written permission.', 'The VastuCart name, logo, and related marks are trademarks of VastuCart.', 'You may share tool links freely and print personal PDF results for private reference.'] },
        { eye: '05 · Revisions', title: 'Changes to These Terms', items: ['We may revise these Terms periodically as new tools and features launch. The revision date appears clearly at the top of this page.', 'If you keep using the site after a change, you accept the new terms. Please read this page from time to time.', 'Questions regarding these terms may be sent to support@vastucart.in.'] },
      ];

  return (
    <div className="b1-stage">
      <StaticPageEntityGraph
        locale={locale}
        pagePath="/terms"
        title={isHi ? 'सेवा की शर्तें | VastuCart' : 'Terms of Service | VastuCart'}
        description={isHi ? 'वास्तुकार्ट टूल्स सेवा की शर्तें।' : 'Terms of Service for VastuCart Tools Suite.'}
        breadcrumb={[
          { name: isHi ? 'होम' : 'Home', url: isHi ? 'https://www.vastucart.in/hi' : 'https://www.vastucart.in' },
          { name: isHi ? 'सेवा की शर्तें' : 'Terms of Service', url: isHi ? 'https://www.vastucart.in/hi/terms' : 'https://www.vastucart.in/terms' },
        ]}
      />
      <section className="b1-hero b1-hero--slate">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/government-job/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'सेवा की शर्तें' : 'Terms of Service'}</span></nav>
          <LastUpdated locale={locale} path="/terms" className="b1-eye" />
          <h1 className="b1-h1">{isHi ? 'सेवा की शर्तें' : 'Terms of Service'}</h1>
          <p className="b1-sub">{isHi ? 'वास्तुकार्ट के निशुल्क वैदिक ज्योतिष, अंकशास्त्र और वास्तु टूल्स के जिम्मेदार उपयोग के नियम व पारदर्शी सीमाएँ।' : 'Clear, transparent terms governing your free access to VastuCart’s Vedic astrology, numerology, panchang, and Vastu tools.'}</p>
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
          <Link href="/privacy" className="b1-act-btn">{isHi ? 'गोपनीयता नीति →' : 'Privacy Policy →'}</Link>
          <Link href="/disclaimer" className="b1-act-btn">{isHi ? 'सटीकता व अस्वीकरण →' : 'Disclaimer & Methodology →'}</Link>
          <Link href="/tools" className="b1-act-btn dark">{isHi ? 'सभी टूल्स देखें →' : 'Explore All Tools →'}</Link>
        </div>
      </div></section>
    </div>
  );
}
