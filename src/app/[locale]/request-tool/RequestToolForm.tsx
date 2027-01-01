'use client';

import React, { useState } from 'react';
import { LotusFlourish } from '@/components/heritage';
import { useSendForm } from '@/lib/forms/use-send-form';
import { FormTrap, trapValue } from '@/components/heritage/FormTrap';

export function RequestToolForm({ locale }: { locale: 'en' | 'hi' }) {
  const isHi = locale === 'hi';
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('astrology');
  const [details, setDetails] = useState('');
  const [email, setEmail] = useState('');
  const { state, error, setError, send, reset, text } = useSendForm('request-tool', locale);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim() || details.trim().length < 12) {
      setError(isHi ? 'कृपया टूल का नाम और कम से कम एक संक्षिप्त विवरण लिखें।' : 'Please enter a tool name and a short description of what it should calculate.');
      return;
    }
    void send({ tool: title, category, email, message: details, website: trapValue(e.currentTarget) });
  };

  if (state === 'sent') {
    return (
      <div role="status" className="b1-lux b1-lux--emerald" style={{ textAlign: 'center', padding: '40px 28px', maxWidth: 680, margin: '0 auto' }}>
        <span style={{ color: '#dfbe83', display: 'inline-flex', marginBottom: 12 }}><LotusFlourish size={38} /></span>
        <h2 className="b1-lux-title" style={{ fontSize: 28, marginBottom: 10 }}>{isHi ? 'आपका सुझाव हमें मिल गया' : 'Your idea has reached us'}</h2>
        <p className="b1-lux-text" style={{ maxWidth: 520, margin: '0 auto 22px' }}>{isHi ? 'धन्यवाद। हम हर सुझाव पढ़ते हैं। ईमेल दिया है तो टूल बनने पर आपको बता सकेंगे।' : 'Thank you. We read every idea. If you gave an email address, we can tell you when the tool is ready.'}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
          <button type="button" className="b1-act-btn dark" onClick={() => { setTitle(''); setDetails(''); setEmail(''); reset(); }}>{isHi ? 'एक और सुझाव दें' : 'Submit Another Idea'}</button>
        </div>
      </div>
    );
  }

  return (
    <form className="b1-form-card" onSubmit={onSubmit} noValidate>
      <img className="b1-form-art" src="/images/dynamic/tools/soul-urge-personality/hero-wide.webp" alt="" aria-hidden="true" onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/images/dynamic/tools/career-predictor/hero-wide.webp'; }} />
      <div className="b1-form-body">
        <FormTrap />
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
          <textarea id="rt-desc" maxLength={2000} className="b1-input" rows={4} style={{ height: 'auto', paddingTop: 12, paddingBottom: 12 }} value={details} onChange={(e) => setDetails(e.target.value)} placeholder={isHi ? 'इनपुट, अपेक्षित परिणाम और उपयोगकर्ता को मिलने वाला लाभ बताएँ…' : 'Describe inputs, desired output sections, and any classical method you prefer…'} />
        </div>
        <div>
          <label className="b1-lbl" htmlFor="rt-email">{isHi ? 'आपका ईमेल (वैकल्पिक — लॉन्च सूचना हेतु)' : 'Your Email (Optional — notify when launched)'}</label>
          <input id="rt-email" type="email" className="b1-input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        {error && <p className="b1-error" role="alert">{error}</p>}
        <button type="submit" disabled={state === 'sending'} className="b1-cta vc-cta-btn"><span>{state === 'sending' ? text.sending : isHi ? 'सुझाव भेजें →' : 'Send idea →'}</span></button>
        <span className="b1-privacy-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          <span>{isHi ? 'टूल बनाने से पहले हम देखते हैं कि उसका नियम कहाँ से आया है।' : 'We check where a rule comes from before we build a tool.'}</span>
        </span>
      </div>
    </form>
  );
}
