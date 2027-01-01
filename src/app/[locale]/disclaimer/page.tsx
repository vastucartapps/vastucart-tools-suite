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
  const title = isHi ? 'सटीकता, पद्धति एवं अस्वीकरण | VastuCart' : 'Methodology, Accuracy & Disclaimer | VastuCart';
  const description = isHi
    ? 'लाहिड़ी अयनांश, पंचांग गणना, अंकशास्त्र परंपरा, नैतिक सुरक्षा नियम और योग्य विशेषज्ञ से परामर्श लेने का मार्गदर्शन।'
    : 'How VastuCart calculates readings (Lahiri ayanamsa, NOAA sunrise, classical BPHS tables), honest limits, ethical guardrails, and when to consult a qualified professional.';
  return {
    title,
    description,
    alternates: { canonical: isHi ? '/hi/disclaimer' : '/disclaimer', languages: { en: '/disclaimer', hi: '/hi/disclaimer', 'x-default': '/disclaimer' } },
    ...buildSocialMetadata({ title, description, url: isHi ? 'https://www.vastucart.in/hi/disclaimer' : 'https://www.vastucart.in/disclaimer', locale }),
  };
}

export default async function DisclaimerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw === 'hi' ? 'hi' : 'en';
  setRequestLocale(locale);
  const isHi = locale === 'hi';

  const cards = isHi
    ? [
        { eye: '01 · गणना मानक', title: 'ज्योतिष व पंचांग आधार', body: 'सभी जन्म कुंडली, गोचर, दशा व पंचांग गणनाएँ लाहिड़ी (चित्रापक्ष) निरयण अयनांश और मानक खगोलीय सूत्रों पर आधारित हैं। सूर्योदय की गणना स्थानीय अक्षांश-देशांतर के साथ लगभग 1–2 मिनट तक सटीक रहती है।' },
        { eye: '02 · पारंपरिक संदर्भ', title: 'विभिन्न परंपराओं में अंतर', body: 'भारत की विविध ज्योतिष व अंकशास्त्र परंपराओं (पाराशरी, जैमिनी, ताजिक, केपी, कैल्डियन व पायथागोरियन) में कभी-कभी भिन्न नाम या क्रम मिलते हैं। प्रत्येक टूल अपनी प्रयुक्त विधि को स्पष्ट रूप से बताता है।' },
        { eye: '03 · नैतिक सुरक्षा', title: 'स्वास्थ्य, लिंग निर्धारण व संकट सीमाएँ', body: 'हम स्वास्थ्य निदान, आयु भविष्यवाणी, सट्टा/लॉटरी, न्यायालय के निर्णय या प्रसव-पूर्व लिंग पहचान (PCPNDT अधिनियम के अंतर्गत पूर्णतः अवैध) से जुड़े कोई भी दावे या परिणाम प्रस्तुत नहीं करते।' },
        { eye: '04 · अगला कदम', title: 'योग्य विशेषज्ञ से परामर्श', body: 'जन्म समय की सूक्ष्म संवेदनशीलता, विवाह, संपत्ति, व्यवसाय या पारिवारिक महत्वपूर्ण निर्णयों के लिए किसी योग्य चिकित्सक, अधिवक्ता, वित्तीय सलाहकार या अनुभवी ज्योतिषी/वास्तु विशेषज्ञ से व्यक्तिगत मार्गदर्शन लेना सबसे सुरक्षित अगला कदम है।' },
      ]
    : [
        { eye: '01 · Astronomical Standards', title: 'How Readings Are Computed', body: 'Sidereal Vedic calculations use Lahiri (Chitrapaksha) ayanamsa, standard planetary ephemeris series, Vimshottari dasha hierarchies, and NOAA solar equations for local sunrise/sunset (accurate within roughly 1–2 minutes).' },
        { eye: '02 · Tradition Transparency', title: 'Why Schools Can Differ', body: 'Classical Indian and numerology traditions—Parashari, Jaimini, Tajika, KP, Chaldean, and Pythagorean—each follow distinct conventions. Every calculator states its exact method and flags any calibration limits openly.' },
        { eye: '03 · Ethical Guardrails', title: 'Topics We Never Predict', body: 'We do not provide medical diagnoses, lifespan predictions, gambling tips, legal outcomes, or prenatal sex indication (strictly illegal under India’s PCPNDT Act). Distress queries immediately surface 24×7 crisis helplines.' },
        { eye: '04 · Recommended Next Step', title: 'Consulting a Qualified Professional', body: 'Treat every calculator output as a calm, structured reflection tool for educational and informational purposes only. Before acting on major career, property, family, health, or financial decisions, consult a certified professional alongside a personal expert review.' },
      ];

  return (
    <div className="b1-stage">
      <StaticPageEntityGraph
        locale={locale}
        pagePath="/disclaimer"
        title={isHi ? 'सटीकता व अस्वीकरण | VastuCart' : 'Methodology & Disclaimer | VastuCart'}
        description={isHi ? 'वास्तुकार्ट गणना पद्धति और नैतिक अस्वीकरण।' : 'VastuCart methodology, limits, and professional counsel disclaimer.'}
        breadcrumb={[
          { name: isHi ? 'होम' : 'Home', url: isHi ? 'https://www.vastucart.in/hi' : 'https://www.vastucart.in' },
          { name: isHi ? 'पद्धति व अस्वीकरण' : 'Disclaimer', url: isHi ? 'https://www.vastucart.in/hi/disclaimer' : 'https://www.vastucart.in/disclaimer' },
        ]}
      />
      <section className="b1-hero">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/atmakaraka-darakaraka/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'पद्धति व अस्वीकरण' : 'Methodology & Disclaimer'}</span></nav>
          <p className="b1-eye">{isHi ? 'पारदर्शी गणना एवं नैतिक सीमाएँ' : 'Editorial Transparency & Responsible Guidance'}</p>
          <h1 className="b1-h1">{isHi ? 'पद्धति, सटीकता एवं अस्वीकरण' : 'Methodology, Accuracy & Disclaimer'}</h1>
          <p className="b1-sub">{isHi ? 'हमारी गणनाएँ कैसे काम करती हैं, उनकी वास्तविक सीमाएँ क्या हैं, और महत्वपूर्ण निर्णय लेते समय आपका अगला कदम क्या होना चाहिए।' : 'Plain-language documentation of our astronomical formulas, ethical boundaries, and why qualified human judgment always comes first.'}</p>
        </div></div>
      </section>

      <section className="b1-band"><div className="b1-in">
        <div className="b1-2col">
          {cards.map((c, idx) => (
            <article key={c.eye} className={`b1-lux ${idx === 3 ? 'b1-lux--emerald' : ''}`}>
              <p className="b1-lux-eye">{c.eye}</p>
              <h2 className="b1-lux-title" style={{ fontSize: 22 }}>{c.title}</h2>
              <p className="b1-lux-text" style={{ margin: 0 }}>{c.body}</p>
            </article>
          ))}
        </div>
        <div className="b1-act-row" style={{ marginTop: 34 }}>
          <Link href="/terms" className="b1-act-btn">{isHi ? 'सेवा की शर्तें →' : 'Terms of Service →'}</Link>
          <Link href="/privacy" className="b1-act-btn">{isHi ? 'गोपनीयता नीति →' : 'Privacy Policy →'}</Link>
          <Link href="/request-tool" className="b1-act-btn dark">{isHi ? 'नया टूल सुझाएँ →' : 'Request a New Tool →'}</Link>
        </div>
      </div></section>
    </div>
  );
}
