'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import '@/components/heritage/batch1-tools.css';

export default function NotFound() {
  const pathname = usePathname() || '';
  const isHi = pathname.startsWith('/hi');

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag) {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', '404_error', {
        page_path: pathname,
        page_referrer: document.referrer,
      });
    }
  }, [pathname]);

  const featured = [
    { href: '/tools/kundli', img: '/images/dynamic/tools/kundali/hero.webp', cat: isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology', title: isHi ? 'जन्म कुंडली' : 'Janam Kundli', sub: isHi ? 'पूर्ण लग्न, भाव व दशा विवरण' : 'Full birth chart, houses & dasha timeline' },
    { href: '/tools/life-path-number', img: '/images/dynamic/tools/life-path-number/hero.webp', cat: isHi ? 'अंकशास्त्र' : 'Numerology', title: isHi ? 'लाइफ पाथ अंक' : 'Life Path Number', sub: isHi ? 'मूल स्वभाव, शक्तियाँ व अनुकूल वर्ष' : 'Core life pattern, strengths & timing' },
    { href: '/tools/marriage-matching', img: '/images/dynamic/tools/marriage-matching/hero-wide.webp', cat: isHi ? 'विवाह व अनुकूलता' : 'Marriage', title: isHi ? 'कुंडली मिलान' : 'Marriage Matching', sub: isHi ? '36 गुण अष्टकूट व मांगलिक संतुलन' : '36-Guna Ashtakoot & Manglik balance' },
    { href: '/tools/room-advisor', img: '/images/dynamic/tools/room-advisor/hero-wide.webp', cat: isHi ? 'वास्तु शास्त्र' : 'Vastu Shastra', title: isHi ? 'रूम एडवाइज़र' : 'Room Advisor', sub: isHi ? 'दिशा अनुसार सरल, बिना तोड़-फोड़ उपाय' : 'Direction scoring & gentle remedies' },
  ];

  return (
    <div className="b1-stage">
      <section className="b1-hero">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/vastu-compass/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in" style={{ justifyContent: 'space-between', alignItems: 'center', gap: 28, flexWrap: 'wrap' }}>
          <div className="b1-hero-copy">
            <nav className="vc-crumb" aria-label="Breadcrumb"><Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span><span>{isHi ? 'पृष्ठ उपलब्ध नहीं (404)' : 'Page Not Found (404)'}</span></nav>
            <p className="b1-eye">{isHi ? 'त्रुटि 404 · मार्ग उपलब्ध नहीं' : 'Error 404 · Direction Not Found'}</p>
            <h1 className="b1-h1">{isHi ? 'यह पृष्ठ यहाँ उपलब्ध नहीं है' : 'This Path Could Not Be Found'}</h1>
            <p className="b1-sub">{isHi ? `जिस पते (${pathname}) को आप खोज रहे हैं वह स्थानांतरित हो चुका है या उपलब्ध नहीं है।` : `The address (${pathname || 'requested URL'}) has moved or does not exist. Start fresh with our core calculators below.`}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 22 }}>
              <Link href="/" className="b1-act-btn" style={{ textDecoration: 'none' }}>{isHi ? 'होम पर लौटें →' : 'Return Home →'}</Link>
              <Link href="/tools" className="b1-act-btn dark" style={{ textDecoration: 'none', border: '1px solid #dfbe83' }}>{isHi ? 'सभी टूल्स देखें' : 'Browse All Tools'}</Link>
            </div>
          </div>
          <div aria-hidden="true" style={{ width: 164, height: 164, borderRadius: '50%', padding: 7, background: 'linear-gradient(145deg, #f3dca7 0%, #a57d3e 55%, #f0d69f 100%)', boxShadow: '0 18px 40px rgba(0,0,0,0.45)', flexShrink: 0 }}>
            <img src="/images/dynamic/accents/compass-rose.webp" alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', display: 'block', border: '2px solid #2b0d10' }} />
          </div>
        </div>
      </section>

      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'यहाँ से पुनः शुरुआत करें' : 'Continue With Popular Calculators'}</h2><span className="ln r" /></div>
        <div className="b1-4col" style={{ marginBottom: 30 }}>
          {featured.map((c) => (
            <Link key={c.href} href={c.href} className="b1-lux" style={{ textDecoration: 'none', padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <img src={c.img} alt={c.title} style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover', display: 'block', borderBottom: '1px solid rgba(176,141,87,0.35)' }} />
              <div style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', gap: 5, flex: 1 }}>
                <p className="b1-lux-eye" style={{ margin: 0 }}>{c.cat}</p>
                <h3 className="b1-lux-title" style={{ margin: 0, fontSize: 21 }}>{c.title}</h3>
                <p className="b1-lux-text" style={{ margin: 0, fontSize: 13.5 }}>{c.sub}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="b1-lux b1-lux--dark" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ flex: '1 1 320px' }}>
            <p className="b1-lux-eye">{isHi ? 'कोई टूल नहीं मिला?' : 'Missing a Calculator?'}</p>
            <p className="b1-lux-text" style={{ margin: 0 }}>{isHi ? 'हमारे रोडमैप के लिए नया ज्योतिष, अंकशास्त्र या वास्तु कैलकुलेटर सुझाएँ।' : 'Tell us what tool would help you most and our team will review it for the roadmap.'}</p>
          </div>
          <Link href="/request-tool" className="b1-act-btn" style={{ textDecoration: 'none' }}>{isHi ? 'नया टूल सुझाएँ →' : 'Request a New Tool →'}</Link>
        </div>
      </div></section>
    </div>
  );
}
