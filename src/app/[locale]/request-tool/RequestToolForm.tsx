'use client';

import React, { useState } from 'react';
import { LotusFlourish } from '@/components/heritage';

export function RequestToolForm({ locale }: { locale: 'en' | 'hi' }) {
  const isHi = locale === 'hi';
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('astrology');
  const [details, setDetails] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || details.trim().length < 12) {
      setError(isHi ? 'कृपया टूल का नाम और कम से कम एक संक्षिप्त विवरण लिखें।' : 'Please enter a tool name and a short description of what it should calculate.');
      return;
    }
    try {
      const prev = JSON.parse(localStorage.getItem('vc-tool-requests') || '[]');
      localStorage.setItem('vc-tool-requests', JSON.stringify([{ title: title.trim(), category, details: details.trim(), email: email.trim(), at: new Date().toISOString() }, ...prev].slice(0, 20)));
    } catch { /* ignore */ }
    setError('');
    setSubmitted(true);
  };

  if (submitted) {
    const mailBody = encodeURIComponent(`Tool Idea: ${title}\nCategory: ${category}\nDetails: ${details}\nReply Email: ${email || 'N/A'}`);
    return (
      <div className="b1-lux b1-lux--emerald" style={{ textAlign: 'center', padding: '40px 28px', maxWidth: 680, margin: '0 auto' }}>
        <span style={{ color: '#dfbe83', display: 'inline-flex', marginBottom: 12 }}><LotusFlourish size={38} /></span>
        <h2 className="b1-lux-title" style={{ fontSize: 28, marginBottom: 10 }}>{isHi ? 'आपका सुझाव प्राप्त हो गया — धन्यवाद!' : 'Thank You — Suggestion Saved!'}</h2>
        <p className="b1-lux-text" style={{ maxWidth: 520, margin: '0 auto 22px' }}>{isHi ? 'आपका अनुरोध इस ब्राउज़र में सहेज लिया गया है। इसे सीधे हमारी संपादकीय टीम को ईमेल करने के लिए नीचे क्लिक करें।' : 'Your request has been saved locally. Click below to also send it directly to our editorial team so we can prioritize it on the roadmap.'}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
          <a className="b1-act-btn" href={`mailto:support@vastucart.in?subject=${encodeURIComponent('New Tool Request: ' + title)}&body=${mailBody}`}>{isHi ? 'ईमेल से भेजें →' : 'Send via Email →'}</a>
          <button type="button" className="b1-act-btn dark" onClick={() => { setTitle(''); setDetails(''); setEmail(''); setSubmitted(false); }}>{isHi ? 'एक और सुझाव दें' : 'Submit Another Idea'}</button>
        </div>
      </div>
    );
  }

  return (
    <form className="b1-form-card" onSubmit={onSubmit} noValidate>
      <img className="b1-form-art" src="/images/dynamic/tools/soul-urge-personality/hero-wide.webp" alt="" aria-hidden="true" onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/images/dynamic/tools/career-predictor/hero-wide.webp'; }} />
      <div className="b1-form-body">
        <span className="b1-tag">{isHi ? '01 · नया टूल सुझाव भेजें' : '01 · Suggest a New Calculator or Checker'}</span>
        <div className="b1-2col" style={{ gap: 14 }}>
          <div>
            <label className="b1-lbl" htmlFor="rt-title">{isHi ? 'टूल का प्रस्तावित नाम *' : 'Proposed Tool Name *'}</label>
            <input id="rt-title" className="b1-input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={isHi ? 'उदाहरण: व्यावसायिक मुहूर्त चेकर' : 'e.g. Griha Pravesh Room Checklist'} />
          </div>
          <div>
            <label className="b1-lbl" htmlFor="rt-cat">{isHi ? 'श्रेणी' : 'Category'}</label>
            <select id="rt-cat" className="b1-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="astrology">{isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology'}</option>
              <option value="numerology">{isHi ? 'अंकशास्त्र' : 'Numerology'}</option>
              <option value="vastu">{isHi ? 'वास्तु शास्त्र' : 'Vastu Shastra'}</option>
              <option value="muhurat">{isHi ? 'पंचांग व मुहूर्त' : 'Panchang & Muhurat'}</option>
              <option value="compatibility">{isHi ? 'विवाह व अनुकूलता' : 'Marriage & Compatibility'}</option>
            </select>
          </div>
        </div>
        <div>
          <label className="b1-lbl" htmlFor="rt-desc">{isHi ? 'यह टूल क्या गणना करे और क्यों उपयोगी होगा? *' : 'What should it calculate & who does it help? *'}</label>
          <textarea id="rt-desc" className="b1-input" rows={4} style={{ height: 'auto', paddingTop: 12, paddingBottom: 12 }} value={details} onChange={(e) => setDetails(e.target.value)} placeholder={isHi ? 'इनपुट, अपेक्षित परिणाम और उपयोगकर्ता को मिलने वाला लाभ बताएँ…' : 'Describe inputs, desired output sections, and any classical method you prefer…'} />
        </div>
        <div>
          <label className="b1-lbl" htmlFor="rt-email">{isHi ? 'आपका ईमेल (वैकल्पिक — लॉन्च सूचना हेतु)' : 'Your Email (Optional — notify when launched)'}</label>
          <input id="rt-email" type="email" className="b1-input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        {error && <p className="b1-error" role="alert">{error}</p>}
        <button type="submit" className="b1-cta vc-cta-btn"><span>{isHi ? 'सुझाव दर्ज करें →' : 'Submit Tool Request →'}</span></button>
        <span className="b1-privacy-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          <span>{isHi ? 'हम केवल वही टूल्स बनाते हैं जिनका शास्त्रीय आधार स्पष्ट और उपयोगकर्ता हेतु नैतिक व सुरक्षित हो।' : 'Every tool request is reviewed against our classical accuracy and ethical safety standards before entering the roadmap.'}</span>
        </span>
      </div>
    </form>
  );
}
