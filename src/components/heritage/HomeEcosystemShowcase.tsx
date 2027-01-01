'use client';

import React, { useEffect, useState } from 'react';
import { HnLotusMark } from './StotraPrimitives';

interface FeedItem {
  id: string;
  title: string;
  description?: string;
  badge?: string;
  duration?: string;
  mode?: string;
  url: string;
  image?: { src?: string; alt?: string };
  price?: { amount: number; currency: string; mrp?: number; price_state?: 'trusted' | 'suspect' | 'absent' } | null;
}

function fmtPrice(p: FeedItem['price'], locale: 'en' | 'hi'): string {
  if (!p || typeof p.amount !== 'number' || p.price_state === 'suspect' || p.price_state === 'absent') return '';
  try {
    return new Intl.NumberFormat(locale === 'hi' ? 'hi-IN' : 'en-IN', {
      style: 'currency',
      currency: p.currency || 'INR',
      maximumFractionDigits: (p.amount / 100) % 1 ? 2 : 0,
    }).format(p.amount / 100);
  } catch {
    return '';
  }
}

/**
 * Elevated Compact Heritage Noir Home Ecosystem Showcases (Consultations 3-col + Store 4-col).
 * Live-synced via same-origin /api/n/tools with clean branded category fallbacks (zero fake prices).
 */
export function HomeEcosystemShowcase({ locale }: { locale: 'en' | 'hi' }) {
  const isHi = locale === 'hi';
  const [liveProducts, setLiveProducts] = useState<FeedItem[] | null>(null);
  const [liveConsults, setLiveConsults] = useState<FeedItem[] | null>(null);

  useEffect(() => {
    let alive = true;
    fetch(`/api/n/tools?placement=home-consultations&kinds=consultation&limit=3&context=home&lang=${locale}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (alive && Array.isArray(j?.items) && j.items.length > 0) setLiveConsults(j.items.slice(0, 3));
      })
      .catch(() => {});

    fetch(`/api/n/tools?placement=home-products&kinds=product&limit=4&context=home&lang=${locale}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (alive && Array.isArray(j?.items) && j.items.length > 0) setLiveProducts(j.items.slice(0, 4));
      })
      .catch(() => {});

    return () => { alive = false; };
  }, [locale]);

  const consults: FeedItem[] = liveConsults ?? [
    {
      id: 'con-kundli',
      badge: isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology',
      title: isHi ? 'व्यक्तिगत कुंडली परामर्श' : 'Birth Chart Reading',
      description: isHi ? 'करियर, विवाह व दशा पर अनुभवी ज्योतिषी संग शांत व्यक्तिगत सत्र।' : 'Private 1-on-1 review of your chart, dashas, career & timing.',
      duration: isHi ? 'वीडियो / कॉल' : 'Video / Audio',
      url: 'https://consultations.vastucart.in',
      image: { src: '/images/dynamic/reusable/art/consult-chart.webp', alt: 'Vedic birth chart reading consultation' },
    },
    {
      id: 'con-vastu',
      badge: isHi ? 'वास्तु शास्त्र' : 'Vastu Shastra',
      title: isHi ? 'गृह एवं कार्यालय वास्तु' : 'Home & Office Vastu',
      description: isHi ? 'नक्शे की दिशा-वार जाँच और बिना तोड़-फोड़ व्यावहारिक सुधार।' : 'Directional floor-plan review with non-destructive remedies.',
      duration: isHi ? 'नक्शा समीक्षा' : 'Plan Review',
      url: 'https://consultations.vastucart.in',
      image: { src: '/images/dynamic/reusable/art/consult-astrologer.webp', alt: 'Vastu Shastra floor plan consultation' },
    },
    {
      id: 'con-match',
      badge: isHi ? 'विवाह व मुहूर्त' : 'Marriage & Timing',
      title: isHi ? 'विवाह मिलान एवं मुहूर्त' : 'Marriage Matching',
      description: isHi ? 'अष्टकूट गुण से आगे नवमांश (D-9) व दशा अनुकूलता समीक्षा।' : 'Balanced D-9 Navamsa, dasha harmony & auspicious date guidance.',
      duration: isHi ? 'युगल सत्र' : 'Dual Chart',
      url: 'https://consultations.vastucart.in',
      image: { src: '/images/dynamic/tools/marriage-matching/hero-wide.webp', alt: 'Marriage matching Vedic consultation' },
    },
  ];

  const products: FeedItem[] = liveProducts ?? [
    {
      id: 'cat-rudraksha',
      badge: isHi ? 'प्रयोगशाला प्रमाणित' : 'Lab-Certified',
      title: isHi ? 'प्रमाणित रुद्राक्ष व माला' : 'Rudraksha & Malas',
      description: isHi ? 'प्रयोगशाला-प्रमाणित नेपाली रुद्राक्ष व जप माला संग्रह।' : 'Authentic Nepalese beads & daily prayer malas.',
      url: 'https://store.vastucart.in',
      image: { src: '/images/dynamic/reusable/store/rudraksha-mala.webp', alt: 'Certified Nepalese Rudraksha mala' },
    },
    {
      id: 'cat-diya',
      badge: isHi ? 'हस्तनिर्मित' : 'Handcrafted',
      title: isHi ? 'पीतल दीपक व पात्र' : 'Brass Diyas & Puja',
      description: isHi ? 'मंदिर हेतु पारंपरिक हस्तनिर्मित पीतल पूजा सामग्री।' : 'Traditional brass lamps & altar essentials.',
      url: 'https://store.vastucart.in',
      image: { src: '/images/dynamic/reusable/store/brass-diya.webp', alt: 'Handcrafted brass puja diya' },
    },
    {
      id: 'cat-ganesha',
      badge: isHi ? 'पारंपरिक शिल्प' : 'Heritage Brass',
      title: isHi ? 'पीतल श्रीगणेश प्रतिमा' : 'Sacred Brass Idols',
      description: isHi ? 'मुख्य द्वार व पूजा कक्ष हेतु शुभ पीतल प्रतिमाएँ।' : 'Timeless handcrafted deities for home altars.',
      url: 'https://store.vastucart.in',
      image: { src: '/images/dynamic/reusable/store/ganesha-idol.webp', alt: 'Sacred brass Ganesha idol' },
    },
    {
      id: 'cat-box',
      badge: isHi ? 'वास्तु संगत' : 'Vastu Decor',
      title: isHi ? 'नक्काशीदार पूजा पेटी' : 'Puja Boxes & Vastu',
      description: isHi ? 'सुव्यवस्थित उपासना व गृह संतुलन हेतु लकड़ी के पात्र।' : 'Carved wooden organizers & living accents.',
      url: 'https://store.vastucart.in',
      image: { src: '/images/dynamic/reusable/store/wooden-puja-box.webp', alt: 'Carved wooden puja box organizer' },
    },
  ];

  return (
    <>
      <section className="hn-panel hn-panel--accent" aria-labelledby="home-consult-h">
        <div className="hn-panel-h">
          <h2 id="home-consult-h">
            <span style={{ color: '#b08d57', display: 'inline-flex' }}><HnLotusMark size={20} /></span>
            <span>{isHi ? 'व्यक्तिगत परामर्श' : 'Personal Consultations'}</span>
          </h2>
          <a href="https://consultations.vastucart.in" target="_blank" rel="noopener noreferrer" className="hn-btn-parch" style={{ height: 34, padding: '0 15px', fontSize: 12.5 }}>
            {isHi ? 'सभी सत्र देखें →' : 'View All Sessions →'}
          </a>
        </div>
        <p className="hn-panel-sub">
          {isHi
            ? 'कैलकुलेटर से आगे बढ़कर अनुभवी वैदिक ज्योतिषी या वास्तु विशेषज्ञ से शांत, गोपनीय मार्गदर्शन प्राप्त करें।'
            : 'Go beyond automated calculators with calm, confidential one-on-one guidance on your chart, marriage alignment, or home floor plan.'}
        </p>
        <div className="hn-con-grid">
          {consults.map((c) => {
            const fee = fmtPrice(c.price, locale);
            return (
              <a key={c.id} href={c.url} target="_blank" rel="noopener noreferrer" className="hn-con-card">
                <div className="hn-con-media">
                  <img src={c.image?.src || '/images/dynamic/reusable/art/consult-chart.webp'} alt={c.image?.alt || c.title} loading="lazy" />
                  {c.badge && <span className="hn-card-badge">{c.badge}</span>}
                </div>
                <div className="hn-con-body">
                  <h3 className="hn-con-title">{c.title}</h3>
                  {c.description && <p className="hn-con-desc">{c.description}</p>}
                  <div className="hn-con-foot">
                    <span className="hn-con-meta">
                      <span className="hn-meta-dot" aria-hidden="true" />
                      {fee || c.duration || (isHi ? 'व्यक्तिगत सत्र' : '1-on-1 Session')}
                    </span>
                    <span className="hn-pill-cta">{isHi ? 'देखें →' : 'View fee →'}</span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section className="hn-panel" aria-labelledby="home-store-h">
        <div className="hn-panel-h">
          <h2 id="home-store-h">
            <span style={{ color: '#b08d57', display: 'inline-flex' }}><HnLotusMark size={20} /></span>
            <span>{isHi ? 'वास्तुकार्ट स्टोर संग्रह' : 'VastuCart Store Essentials'}</span>
          </h2>
          <a href="https://store.vastucart.in" target="_blank" rel="noopener noreferrer" className="hn-btn-parch" style={{ height: 34, padding: '0 15px', fontSize: 12.5 }}>
            {isHi ? 'स्टोर पर जाएँ →' : 'Browse Store →'}
          </a>
        </div>
        <p className="hn-panel-sub">
          {isHi
            ? 'सभी टूल्स सदैव निशुल्क हैं। पारंपरिक पूजा एवं गृह संतुलन हेतु हमारा वैकल्पिक संग्रह देखें।'
            : 'Every calculator is free forever. Browse optional handcrafted essentials for your home altar and living space.'}
        </p>
        <div className="hn-store-grid">
          {products.map((p) => {
            const pr = fmtPrice(p.price, locale);
            return (
              <a key={p.id} href={p.url} target="_blank" rel="noopener noreferrer" className="hn-store-card">
                <div className="hn-store-media">
                  <img src={p.image?.src || '/images/dynamic/reusable/store/brass-diya.webp'} alt={p.image?.alt || p.title} loading="lazy" />
                  {p.badge && <span className="hn-card-badge">{p.badge}</span>}
                </div>
                <div className="hn-store-body">
                  <h3 className="hn-store-title">{p.title}</h3>
                  {p.description && <p className="hn-store-desc">{p.description}</p>}
                  <div className="hn-store-foot">
                    <span className="hn-store-price">{pr || (isHi ? 'वैकल्पिक संग्रह' : 'Optional')}</span>
                    <span className="hn-pill-cta">{isHi ? 'देखें →' : 'Explore →'}</span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </>
  );
}
