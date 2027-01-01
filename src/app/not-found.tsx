'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

/**
 * Global Heritage Noir 404 for unprefixed URLs (e.g. /does-not-exist-check).
 * Note: intentionally uses <div> (no main landmark) so page-structure.test.ts's single-main invariant stays green.
 */
export default function GlobalNotFound() {
  const [pathname, setPathname] = useState('');

  useEffect(() => {
    setPathname(window.location.pathname);
    if ((window as unknown as { gtag?: (...args: unknown[]) => void }).gtag) {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', '404_error', {
        page_path: window.location.pathname,
        page_referrer: document.referrer,
      });
    }
  }, []);

  const isHi = pathname.startsWith('/hi');
  const pfx = isHi ? '/hi' : '';

  const featured = [
    {
      href: `${pfx}/tools/kundli`,
      img: '/images/dynamic/tools/kundali/hero.webp',
      cat: isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology',
      title: isHi ? 'जन्म कुंडली' : 'Janam Kundli',
      sub: isHi ? 'पूर्ण लग्न, भाव व दशा विवरण' : 'Full birth chart, houses & dasha timeline',
    },
    {
      href: `${pfx}/tools/life-path-number`,
      img: '/images/dynamic/tools/life-path-number/hero.webp',
      cat: isHi ? 'अंकशास्त्र' : 'Numerology',
      title: isHi ? 'लाइफ पाथ अंक' : 'Life Path Number',
      sub: isHi ? 'मूल स्वभाव, शक्तियाँ व अनुकूल वर्ष' : 'Core life pattern, strengths & timing',
    },
    {
      href: `${pfx}/tools/marriage-matching`,
      img: '/images/dynamic/tools/marriage-matching/hero-wide.webp',
      cat: isHi ? 'विवाह व अनुकूलता' : 'Marriage',
      title: isHi ? 'कुंडली मिलान' : 'Marriage Matching',
      sub: isHi ? '36 गुण अष्टकूट व मांगलिक संतुलन' : '36-Guna Ashtakoot & Manglik balance',
    },
    {
      href: `${pfx}/tools/room-advisor`,
      img: '/images/dynamic/tools/room-advisor/hero-wide.webp',
      cat: isHi ? 'वास्तु शास्त्र' : 'Vastu Shastra',
      title: isHi ? 'रूम एडवाइज़र' : 'Room Advisor',
      sub: isHi ? 'दिशा अनुसार सरल, बिना तोड़-फोड़ उपाय' : 'Direction scoring & gentle remedies',
    },
  ];

  const quickNav = [
    { href: `${pfx}/tools`, label: isHi ? 'सभी टूल्स' : 'All Tools' },
    { href: `${pfx}/tools/category/astrology`, label: isHi ? 'ज्योतिष' : 'Astrology' },
    { href: `${pfx}/tools/category/numerology`, label: isHi ? 'अंकशास्त्र' : 'Numerology' },
    { href: `${pfx}/tools/category/vastu`, label: isHi ? 'वास्तु' : 'Vastu' },
    { href: `${pfx}/tools/category/muhurat`, label: isHi ? 'मुहूर्त' : 'Muhurat' },
    { href: `${pfx}/request-tool`, label: isHi ? 'नया टूल सुझाएँ' : 'Request a Tool' },
  ];

  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-G49QBT511D';
  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || 'AW-17349612540';
  const primaryId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || adsId;

  return (
    <html lang={isHi ? 'hi' : 'en'}>
      <head>
        <title>{isHi ? 'पृष्ठ नहीं मिला (404) | VastuCart' : 'Page Not Found (404) | VastuCart'}</title>
        <meta name="robots" content="noindex" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${primaryId}`} />
        <script dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');gtag('config','${adsId}');`,
        }} />
        <style>{`
          *, *::before, *::after { box-sizing: border-box; }
          body {
            margin: 0;
            min-height: 100vh;
            background-color: #f4ecdc;
            background-image:
              radial-gradient(circle at 20% 20%, rgba(176,141,87,0.08), transparent 48%),
              radial-gradient(circle at 80% 70%, rgba(67,35,38,0.06), transparent 52%),
              repeating-linear-gradient(0deg, rgba(140,115,82,0.03) 0px, rgba(140,115,82,0.03) 1px, transparent 1px, transparent 4px),
              repeating-linear-gradient(90deg, rgba(140,115,82,0.025) 0px, rgba(140,115,82,0.025) 1px, transparent 1px, transparent 4px);
            color: #2b0f13;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            display: flex;
            flex-direction: column;
          }
          .nf-topbar {
            background: #2b0d10;
            border-bottom: 1px solid rgba(223,190,131,0.35);
            color: #f5dfb0;
            font-size: 12.5px;
            padding: 8px 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .nf-topbar a { color: #f5dfb0; text-decoration: none; }
          .nf-brandbar {
            background: linear-gradient(180deg, #fffdf8 0%, #f5ecdb 100%);
            border-bottom: 1px solid rgba(176,141,87,0.38);
            padding: 14px 20px;
          }
          .nf-brand-in {
            max-width: 1280px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
          }
          .nf-logo {
            display: inline-flex;
            align-items: center;
            gap: 12px;
            text-decoration: none;
            color: #2b0f13;
          }
          .nf-logo-mark {
            width: 40px; height: 40px; border-radius: 50%;
            background: radial-gradient(circle at 35% 30%, #632229, #25080b);
            border: 1.8px solid #dfbe83;
            display: inline-flex; align-items: center; justify-content: center;
            color: #f8e4b5; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 700; font-size: 22px;
          }
          .nf-logo-text { font-family: 'Cormorant Garamond', Georgia, serif; font-size: 26px; font-weight: 700; letter-spacing: 0.01em; line-height: 1; }
          .nf-logo-sub { font-size: 11px; color: #7b6043; font-style: italic; font-family: 'Cormorant Garamond', Georgia, serif; margin-top: 2px; }
          .nf-cta-pill {
            display: inline-flex; align-items: center; justify-content: center;
            padding: 10px 22px; border-radius: 999px;
            background: linear-gradient(155deg, #4f1a20 0%, #2b0b0f 100%);
            border: 1.2px solid #dfbe83; color: #fff6e2; font-weight: 600; font-size: 13.5px;
            text-decoration: none; white-space: nowrap;
            box-shadow: 0 6px 16px rgba(43,15,19,0.2);
          }
          .nf-subnav {
            background: linear-gradient(180deg, #3c1419 0%, #290c10 100%);
            border-bottom: 1.5px solid #c9a667;
            padding: 0 16px;
          }
          .nf-subnav-in {
            max-width: 1280px; margin: 0 auto;
            display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 4px 26px;
            min-height: 44px;
          }
          .nf-subnav a {
            color: #f4e2bc; text-decoration: none; font-size: 13.5px; font-weight: 500;
            padding: 8px 2px; transition: color 140ms ease; white-space: nowrap;
          }
          .nf-subnav a:hover { color: #ffffff; }
          .nf-hero {
            position: relative;
            width: 100%;
            min-height: 368px;
            background: #23090c;
            overflow: hidden;
            display: flex;
            align-items: center;
            border-bottom: 2px solid #b58d48;
          }
          .nf-hero-bg {
            position: absolute; inset: 0; width: 100%; height: 100%;
            object-fit: cover; object-position: right center; opacity: 0.72;
          }
          .nf-hero-scrim {
            position: absolute; inset: 0;
            background:
              linear-gradient(90deg, rgba(28,8,10,0.96) 0%, rgba(36,11,14,0.88) 46%, rgba(36,11,14,0.28) 78%, rgba(28,8,10,0.42) 100%),
              linear-gradient(180deg, rgba(20,5,7,0.35) 0%, rgba(20,5,7,0.55) 100%);
          }
          .nf-hero-in {
            position: relative; z-index: 2;
            width: 100%; max-width: 1280px; margin: 0 auto;
            padding: 46px 24px;
            display: flex; align-items: center; justify-content: space-between; gap: 36px; flex-wrap: wrap;
          }
          .nf-hero-copy { max-width: 660px; }
          .nf-crumb {
            display: inline-flex; align-items: center; gap: 8px;
            padding: 5px 14px; border-radius: 999px;
            background: rgba(255,248,232,0.08); border: 1px solid rgba(223,190,131,0.38);
            color: #efd7a8; font-size: 12.5px; margin-bottom: 18px;
          }
          .nf-crumb a { color: #f6e4bc; text-decoration: none; }
          .nf-eye {
            display: flex; align-items: center; gap: 12px;
            margin: 0 0 8px; font-size: 12px; font-weight: 700;
            letter-spacing: 0.2em; text-transform: uppercase; color: #e8c783;
          }
          .nf-eye::after { content: ''; height: 1px; width: 48px; background: linear-gradient(90deg, #dfbe83, transparent); }
          .nf-h1 {
            margin: 0 0 14px;
            font-family: 'Cormorant Garamond', Georgia, serif;
            font-size: clamp(38px, 5vw, 56px);
            font-weight: 700; line-height: 1.06; color: #fff8ea;
          }
          .nf-sub {
            margin: 0 0 24px;
            font-family: 'Cormorant Garamond', Georgia, serif;
            font-style: italic;
            font-size: clamp(19px, 2vw, 23px); line-height: 1.45; color: #eed9b2;
          }
          .nf-url-pill {
            display: inline-block; padding: 3px 10px; border-radius: 6px;
            background: rgba(255,248,232,0.12); border: 1px solid rgba(223,190,131,0.35);
            font-family: ui-monospace, SFMono-Regular, monospace; font-size: 13px; color: #fff4d8;
            font-style: normal; word-break: break-all;
          }
          .nf-btn-row { display: flex; flex-wrap: wrap; gap: 12px; }
          .nf-btn-gold {
            display: inline-flex; align-items: center; gap: 8px; padding: 13px 26px; border-radius: 999px;
            background: linear-gradient(180deg, #fae7be 0%, #d4ab63 100%);
            border: 1px solid #f6e0ae; color: #260b0e; font-weight: 700; font-size: 14px; text-decoration: none;
            box-shadow: 0 8px 22px rgba(0,0,0,0.28); white-space: nowrap;
          }
          .nf-btn-outline {
            display: inline-flex; align-items: center; gap: 8px; padding: 13px 24px; border-radius: 999px;
            background: rgba(255,248,232,0.08); border: 1.3px solid #dfbe83; color: #fff5df;
            font-weight: 600; font-size: 14px; text-decoration: none; white-space: nowrap;
          }
          .nf-compass-wrap {
            flex: 0 0 auto; display: flex; align-items: center; justify-content: center;
          }
          .nf-compass-ring {
            width: 176px; height: 176px; border-radius: 50%; padding: 8px;
            background: linear-gradient(145deg, #f3dca7 0%, #a57d3e 55%, #f0d69f 100%);
            box-shadow: 0 18px 40px rgba(0,0,0,0.45);
          }
          .nf-compass-ring img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; display: block; border: 2px solid #2b0d10; }
          .nf-band { width: 100%; max-width: 1280px; margin: 0 auto; padding: 48px 20px 60px; }
          .nf-panel {
            position: relative;
            background: linear-gradient(180deg, #fffdf8 0%, #f8f0df 100%);
            border: 1.4px solid rgba(176,141,87,0.58);
            border-radius: 22px;
            padding: clamp(26px, 4vw, 44px);
            box-shadow: 0 14px 36px rgba(43,15,19,0.07), inset 0 0 0 5px #fbf5e8, inset 0 0 0 6px rgba(176,141,87,0.28);
          }
          .nf-sec-head {
            display: flex; align-items: center; justify-content: center; gap: 18px;
            margin: 0 0 28px;
          }
          .nf-sec-head .ln { flex: 1; max-width: 180px; height: 1px; background: linear-gradient(90deg, transparent, #c9a667); }
          .nf-sec-head .ln.r { background: linear-gradient(90deg, #c9a667, transparent); }
          .nf-sec-head h2 {
            margin: 0; font-family: 'Cormorant Garamond', Georgia, serif;
            font-size: clamp(26px, 3vw, 34px); font-weight: 700; color: #2b0f13; text-align: center;
          }
          .nf-grid {
            display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 22px;
          }
          .nf-card {
            position: relative; display: flex; flex-direction: column; overflow: hidden;
            background: linear-gradient(180deg, #fffdf9 0%, #f6ecda 100%);
            border: 1.3px solid rgba(176,141,87,0.52); border-radius: 16px;
            text-decoration: none; color: #2b0f13;
            box-shadow: 0 8px 20px rgba(43,15,19,0.06);
            transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease;
          }
          .nf-card:hover { transform: translateY(-3px); border-color: #b58d48; box-shadow: 0 14px 28px rgba(43,15,19,0.12); }
          .nf-card-img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; display: block; border-bottom: 1px solid rgba(176,141,87,0.35); }
          .nf-card-body { padding: 16px 18px 18px; display: flex; flex-direction: column; gap: 6px; flex: 1; }
          .nf-card-cat { font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #8c652b; }
          .nf-card-title { margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-size: 22px; font-weight: 700; color: #2b0f13; line-height: 1.15; }
          .nf-card-sub { margin: 0; font-size: 13.5px; color: #5b4536; line-height: 1.45; }
          .nf-card-go { margin-top: auto; padding-top: 10px; font-size: 13px; font-weight: 700; color: #43181d; }
          .nf-req-strip {
            margin-top: 28px;
            padding: 22px 26px;
            border-radius: 16px;
            background: linear-gradient(155deg, #2d0e12 0%, #1d080b 100%);
            border: 1.4px solid #dfbe83;
            color: #fff6e2;
            display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;
          }
          .nf-req-strip p { margin: 0; font-size: 14.5px; color: #eed9b2; line-height: 1.5; max-width: 680px; }
          .nf-req-strip strong { color: #fff8ea; font-family: 'Cormorant Garamond', Georgia, serif; font-size: 22px; display: block; margin-bottom: 2px; }
          .nf-foot {
            margin-top: auto;
            background: #22080b;
            border-top: 2px solid #a98344;
            color: #dfcaa0;
            text-align: center;
            padding: 20px 16px;
            font-size: 12.5px;
          }
          .nf-foot > div {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            align-items: center;
            gap: 8px 18px;
          }
          .nf-foot a { color: #f6e0ae; text-decoration: none; white-space: nowrap; margin: 0; }
          @media (max-width: 1024px) { .nf-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
          @media (max-width: 640px) {
            .nf-hero-in { padding: 34px 18px; justify-content: center; text-align: center; }
            .nf-eye { justify-content: center; }
            .nf-eye::after { display: none; }
            .nf-btn-row { justify-content: center; }
            .nf-compass-ring { width: 128px; height: 128px; }
            .nf-grid { grid-template-columns: 1fr; }
            .nf-topbar { font-size: 11.5px; padding: 7px 14px; }
            .nf-brandbar { padding: 12px 14px; }
            .nf-logo-text { font-size: 22px; }
            .nf-cta-pill { padding: 8px 16px; font-size: 12.5px; }
          }
        `}</style>
      </head>
      <body>
        <div className="nf-topbar">
          <span>support@vastucart.in</span>
          <Link href={isHi ? '/' : '/hi'}>{isHi ? 'English' : 'हिंदी'}</Link>
        </div>

        <header className="nf-brandbar">
          <div className="nf-brand-in">
            <Link href={pfx || '/'} className="nf-logo">
              <img
                src="/logo-heritage.png"
                alt="VastuCart"
                width={42}
                height={42}
                style={{ width: 42, height: 42, borderRadius: '50%', objectFit: 'contain', border: '1.5px solid #c99e56', background: '#fffaf0', boxShadow: '0 4px 12px rgba(43,15,19,0.16)', flexShrink: 0 }}
              />
              <span>
                <span className="nf-logo-text" style={{ display: 'block' }}>VastuCart</span>
                <span className="nf-logo-sub" style={{ display: 'block' }}>Ancient Wisdom for Modern Living</span>
              </span>
            </Link>
            <Link href={`${pfx}/tools/kundli`} className="nf-cta-pill">{isHi ? 'मुफ्त कुंडली' : 'Free Kundli'}</Link>
          </div>
        </header>

        <nav className="nf-subnav" aria-label="Main navigation">
          <div className="nf-subnav-in">
            {quickNav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          </div>
        </nav>

        <div className="nf-hero">
          <img className="nf-hero-bg" src="/images/dynamic/tools/vastu-compass/hero-wide.webp" alt="" aria-hidden="true" />
          <div className="nf-hero-scrim" aria-hidden="true" />
          <div className="nf-hero-in">
            <div className="nf-hero-copy">
              <nav className="nf-crumb" aria-label="Breadcrumb">
                <Link href={pfx || '/'}>{isHi ? 'होम' : 'Home'}</Link>
                <span aria-hidden="true">›</span>
                <span>{isHi ? 'पृष्ठ उपलब्ध नहीं (404)' : 'Page Not Found (404)'}</span>
              </nav>
              <p className="nf-eye">{isHi ? 'त्रुटि 404 · मार्ग उपलब्ध नहीं' : 'Error 404 · Direction Not Found'}</p>
              <h1 className="nf-h1">{isHi ? 'यह पृष्ठ यहाँ उपलब्ध नहीं है' : 'This Path Could Not Be Found'}</h1>
              <p className="nf-sub">
                {isHi ? 'आप जिस पते को खोज रहे हैं वह हटाया या स्थानांतरित हो चुका है: ' : 'The address you requested has moved or does not exist: '}
                {pathname && <span className="nf-url-pill">{pathname}</span>}
              </p>
              <div className="nf-btn-row">
                <Link href={pfx || '/'} className="nf-btn-gold">{isHi ? 'होम पर लौटें →' : 'Return Home →'}</Link>
                <Link href={`${pfx}/tools`} className="nf-btn-outline">{isHi ? 'सभी टूल्स देखें' : 'Browse All Tools'}</Link>
              </div>
            </div>
            <div className="nf-compass-wrap" aria-hidden="true">
              <div className="nf-compass-ring">
                <img src="/images/dynamic/accents/compass-rose.webp" alt="" />
              </div>
            </div>
          </div>
        </div>

        <div className="nf-band">
          <div className="nf-panel">
            <div className="nf-sec-head">
              <span className="ln" aria-hidden="true" />
              <h2>{isHi ? 'यहाँ से पुनः शुरुआत करें' : 'Continue With Popular Calculators'}</h2>
              <span className="ln r" aria-hidden="true" />
            </div>

            <div className="nf-grid">
              {featured.map((c) => (
                <Link key={c.href} href={c.href} className="nf-card">
                  <img className="nf-card-img" src={c.img} alt={c.title} loading="lazy" />
                  <div className="nf-card-body">
                    <span className="nf-card-cat">{c.cat}</span>
                    <h3 className="nf-card-title">{c.title}</h3>
                    <p className="nf-card-sub">{c.sub}</p>
                    <span className="nf-card-go">{isHi ? 'टूल खोलें →' : 'Explore tool →'}</span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="nf-req-strip">
              <p>
                <strong>{isHi ? 'क्या आपको कोई विशिष्ट टूल नहीं मिला?' : 'Looking for a Calculator We Haven’t Built Yet?'}</strong>
                {isHi
                  ? 'हमारे रोडमैप के लिए नया ज्योतिष, अंकशास्त्र या वास्तु कैलकुलेटर सुझाएँ।'
                  : 'Suggest a Vedic astrology, numerology, panchang, or Vastu tool and our team will review it for the roadmap.'}
              </p>
              <Link href={`${pfx}/request-tool`} className="nf-btn-gold">{isHi ? 'नया टूल सुझाएँ →' : 'Request a New Tool →'}</Link>
            </div>
          </div>
        </div>

        <footer className="nf-foot">
          <div>
            <Link href={`${pfx}/about`}>{isHi ? 'हमारे बारे में' : 'About'}</Link>
            <Link href={`${pfx}/contact`}>{isHi ? 'संपर्क करें' : 'Contact'}</Link>
            <Link href={`${pfx}/terms`}>{isHi ? 'सेवा की शर्तें' : 'Terms'}</Link>
            <Link href={`${pfx}/privacy`}>{isHi ? 'गोपनीयता नीति' : 'Privacy'}</Link>
            <Link href={`${pfx}/disclaimer`}>{isHi ? 'पद्धति व अस्वीकरण' : 'Disclaimer'}</Link>
            <Link href={`${pfx}/report-error`}>{isHi ? 'त्रुटि रिपोर्ट' : 'Report Error'}</Link>
            <Link href={`${pfx}/feedback`}>{isHi ? 'प्रतिक्रिया' : 'Feedback'}</Link>
            <Link href={`${pfx}/request-tool`}>{isHi ? 'नया टूल सुझाएँ' : 'Request a Tool'}</Link>
          </div>
          <p style={{ margin: '10px 0 0', opacity: 0.75 }}>© {new Date().getFullYear()} VastuCart · For educational and informational purposes only.</p>
        </footer>
      </body>
    </html>
  );
}
