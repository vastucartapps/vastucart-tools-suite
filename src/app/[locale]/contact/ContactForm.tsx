'use client';

import React, { useState } from 'react';
import { Link } from '@/i18n/navigation';
import { HnLotusMark } from '@/components/heritage/StotraPrimitives';

export function ContactForm({ locale }: { locale: 'en' | 'hi' }) {
  const isHi = locale === 'hi';
  const [mode, setMode] = useState<'general' | 'business'>('general');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState('support');
  const [message, setMessage] = useState('');
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 10) {
      setErr(isHi ? 'कृपया नाम, वैध ईमेल और कम से कम 10 अक्षरों का संदेश दर्ज करें।' : 'Please enter your name, a valid email address, and a brief message (10+ characters).');
      return;
    }
    try {
      const prev = JSON.parse(localStorage.getItem('vc-contact-enquiries') || '[]');
      localStorage.setItem('vc-contact-enquiries', JSON.stringify([{ mode, name, email, company, topic, message, at: new Date().toISOString() }, ...prev].slice(0, 15)));
    } catch { /* ignore */ }
    setErr('');
    setSent(true);
  };

  const subj = mode === 'business' ? `Business Enquiry: ${company || name}` : `General Enquiry: ${topic} (${name})`;
  const body = encodeURIComponent(`Type: ${mode}\nName: ${name}\nEmail: ${email}\nCompany: ${company || 'N/A'}\nTopic: ${topic}\n\n${message}`);

  return (
    <>
      {/* Exact Stotra preview-contact.html Radio Mode Toggle Cards */}
      <div className="hn-mode-grid" role="radiogroup" aria-label={isHi ? 'संपर्क प्रकार' : 'Enquiry type'}>
        <button
          type="button"
          className={`hn-mode-card${mode === 'general' ? ' is-active' : ''}`}
          aria-checked={mode === 'general'}
          onClick={() => { setMode('general'); setTopic('support'); setSent(false); }}
        >
          <span className="hn-mode-ico" aria-hidden="true">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
          </span>
          <div>
            <strong>{isHi ? 'सामान्य पूछताछ' : 'General Enquiry'}</strong>
            <span>{isHi ? 'कैलकुलेटर उपयोग, परामर्श, स्टोर ऑर्डर सहायता या सामान्य प्रश्न।' : 'Questions on calculators, consultations, store orders, or general support.'}</span>
          </div>
        </button>

        <button
          type="button"
          className={`hn-mode-card${mode === 'business' ? ' is-active' : ''}`}
          aria-checked={mode === 'business'}
          onClick={() => { setMode('business'); setTopic('partnership'); setSent(false); }}
        >
          <span className="hn-mode-ico" aria-hidden="true">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
          </span>
          <div>
            <strong>{isHi ? 'व्यापार व साझेदारी' : 'Business & Partnerships'}</strong>
            <span>{isHi ? 'रणनीतिक साझेदारी, मीडिया, तकनीकी सहयोग या थोक ऑर्डर।' : 'Strategic partnerships, media & press, technical collaboration, or bulk orders.'}</span>
          </div>
        </button>
      </div>

      {/* Exact Stotra 2-Column Editorial Shell (1.45fr Form | 0.85fr Sidebar) */}
      <div className="hn-legal-shell">
        <section className="hn-panel" style={{ marginTop: 0 }}>
          <div className="hn-panel-h">
            <h2>
              <span style={{ color: '#b08d57', display: 'inline-flex' }}><HnLotusMark size={20} /></span>
              <span>{mode === 'business' ? (isHi ? 'व्यापारिक पूछताछ भेजें' : 'Send a Business Enquiry') : (isHi ? 'हमें संदेश भेजें' : 'Send Us a Message')}</span>
            </h2>
          </div>

          {sent ? (
            <div style={{ padding: '26px 20px', textAlign: 'center', background: '#f7f1e3', borderRadius: 14, border: '1px solid rgba(176,141,87,0.52)' }}>
              <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--vc-font-serif)', fontSize: 26, color: '#4e0f13' }}>{isHi ? 'संदेश तैयार है!' : 'Your Enquiry Is Ready'}</h3>
              <p style={{ margin: '0 auto 18px', maxWidth: 480, fontSize: 14, lineHeight: 1.58, color: '#4a3730' }}>
                {isHi
                  ? 'आपका संदेश इस ब्राउज़र में सहेजा गया है। सीधे support@vastucart.in पर भेजने हेतु नीचे क्लिक करें (सामान्य उत्तर समय: 1–2 कार्य दिवस)।'
                  : 'Your draft is saved locally. Click below to dispatch it directly to support@vastucart.in (typical reply within 1–2 business days).'}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
                <a className="hn-btn-ox" href={`mailto:support@vastucart.in?subject=${encodeURIComponent(subj)}&body=${body}`}>{isHi ? 'ईमेल से भेजें →' : 'Send via Email →'}</a>
                <button type="button" className="hn-btn-parch" onClick={() => { setSent(false); setMessage(''); }}>{isHi ? 'नया संदेश लिखें' : 'Write Another'}</button>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="hn-form-grid" noValidate>
              <div className="hn-field">
                <label htmlFor="ct-name">{isHi ? 'आपका नाम *' : 'Full Name *'}</label>
                <input id="ct-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={isHi ? 'आपका पूरा नाम' : 'Your full name'} />
              </div>
              <div className="hn-field">
                <label htmlFor="ct-email">{isHi ? 'ईमेल पता *' : 'Email Address *'}</label>
                <input id="ct-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </div>

              {mode === 'business' ? (
                <>
                  <div className="hn-field">
                    <label htmlFor="ct-co">{isHi ? 'संस्था / ब्रांड का नाम' : 'Organization / Brand'}</label>
                    <input id="ct-co" value={company} onChange={(e) => setCompany(e.target.value)} placeholder={isHi ? 'कंपनी या मीडिया नाम' : 'Company or publication'} />
                  </div>
                  <div className="hn-field">
                    <label htmlFor="ct-topic">{isHi ? 'पूछताछ का विषय' : 'Enquiry Focus'}</label>
                    <select id="ct-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
                      <option value="partnership">{isHi ? 'साझेदारी व सहयोग' : 'Strategic Partnership'}</option>
                      <option value="media">{isHi ? 'मीडिया व प्रेस' : 'Media & Press'}</option>
                      <option value="api">{isHi ? 'तकनीकी / टूल्स सहयोग' : 'Tools & Technical Collaboration'}</option>
                      <option value="wholesale">{isHi ? 'स्टोर / थोक ऑर्डर' : 'Store / Bulk Orders'}</option>
                    </select>
                  </div>
                </>
              ) : (
                <div className="hn-field hn-field--full">
                  <label htmlFor="ct-topic">{isHi ? 'विषय चुनें' : 'How Can We Help?'}</label>
                  <select id="ct-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
                    <option value="support">{isHi ? 'कैलकुलेटर उपयोग में सहायता' : 'Help Using a Calculator'}</option>
                    <option value="consultation">{isHi ? 'परामर्श संबंधी प्रश्न' : 'Consultation Booking Question'}</option>
                    <option value="store">{isHi ? 'स्टोर ऑर्डर या उत्पाद जानकारी' : 'Store Order or Product Question'}</option>
                    <option value="general">{isHi ? 'अन्य सामान्य प्रश्न' : 'Other General Question'}</option>
                  </select>
                </div>
              )}

              <div className="hn-field hn-field--full">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label htmlFor="ct-msg">{isHi ? 'आपका संदेश *' : 'Message *'}</label>
                  <span style={{ fontSize: 12, color: '#6c5345' }}>{message.length} / 1,000</span>
                </div>
                <textarea id="ct-msg" maxLength={1000} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={isHi ? 'कृपया अपना प्रश्न या प्रस्ताव संक्षेप में लिखें…' : 'Share your question, context, or proposal briefly…'} />
              </div>

              {err && <p className="hn-field--full" style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#8b2c2d' }}>{err}</p>}

              <div className="hn-field hn-field--full" style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 12.5, color: '#6c5345' }}>{isHi ? 'कृपया यहाँ संवेदनशील जन्म डेटा न लिखें।' : 'Used solely to reply to this message. Please omit sensitive birth data.'}</span>
                <button type="submit" className="hn-btn-ox">{mode === 'business' ? (isHi ? 'व्यापार संदेश तैयार करें →' : 'Prepare Business Enquiry →') : (isHi ? 'संदेश तैयार करें →' : 'Submit Enquiry →')}</button>
              </div>
            </form>
          )}
        </section>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <section className="hn-panel" style={{ marginTop: 0 }}>
            <div className="hn-panel-h"><h2 style={{ fontSize: 22 }}>{isHi ? 'त्वरित विकल्प' : 'Quick Paths'}</h2></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Link href="/report-error" className="hn-info-tile" style={{ textDecoration: 'none' }}>
                <h3>{isHi ? 'त्रुटि रिपोर्ट करें →' : 'Report an Error →'}</h3>
                <p>{isHi ? 'टूटा लिंक, लेआउट समस्या या गणना अंतर बताएँ।' : 'Flag a broken link, layout snag, or formula discrepancy.'}</p>
              </Link>
              <Link href="/request-tool" className="hn-info-tile" style={{ textDecoration: 'none' }}>
                <h3>{isHi ? 'नया टूल सुझाएँ →' : 'Request a New Tool →'}</h3>
                <p>{isHi ? 'हमारे रोडमैप के लिए नया कैलकुलेटर सुझाएँ।' : 'Suggest a Vedic astrology, numerology, or Vastu calculator.'}</p>
              </Link>
              <Link href="/feedback" className="hn-info-tile" style={{ textDecoration: 'none' }}>
                <h3>{isHi ? 'प्रतिक्रिया साझा करें →' : 'Share Feedback →'}</h3>
                <p>{isHi ? 'अपना अनुभव व सुधार सुझाव हमें भेजें।' : 'Tell us what felt helpful and what we should refine.'}</p>
              </Link>
            </div>
          </section>

          <section className="hn-panel" style={{ marginTop: 0 }}>
            <div className="hn-panel-h"><h2 style={{ fontSize: 22 }}>{isHi ? 'सीधा ईमेल' : 'Direct Support Email'}</h2></div>
            <a href="mailto:support@vastucart.in" className="hn-btn-parch" style={{ width: '100%' }}>support@vastucart.in</a>
            <p style={{ margin: '10px 0 0', fontSize: 12.5, color: '#5f493b', textAlign: 'center' }}>
              {isHi ? 'सामान्य उत्तर समय: 1–2 कार्य दिवस' : 'Typical response: 1–2 business days'}
            </p>
          </section>
        </aside>
      </div>

      {/* Exact Stotra "Before You Write" 3-Column Strip */}
      <section className="hn-panel">
        <div className="hn-panel-h hn-panel-h--center"><h2>{isHi ? 'संपर्क करने से पहले' : 'Before You Write'}</h2></div>
        <div className="hn-three-col">
          <div className="hn-info-tile" style={{ textAlign: 'center' }}>
            <h3>{isHi ? '1. विषय स्पष्ट लिखें' : '1. Share Context'}</h3>
            <p>{isHi ? 'जिस टूल, पेज या सहयोग विषय की बात है उसका संक्षिप्त नाम लिखें।' : 'Mention the calculator, page URL, or partnership topic clearly.'}</p>
          </div>
          <div className="hn-info-tile" style={{ textAlign: 'center' }}>
            <h3>{isHi ? '2. निजी डेटा सुरक्षित रखें' : '2. Keep Data Private'}</h3>
            <p>{isHi ? 'ईमेल में संवेदनशील जन्म विवरण या पासवर्ड न भेजें।' : 'Never include sensitive personal birth records or passwords.'}</p>
          </div>
          <div className="hn-info-tile" style={{ textAlign: 'center' }}>
            <h3>{isHi ? '3. व्यक्तिगत परामर्श' : '3. Need a Reading?'}</h3>
            <p>{isHi ? 'चार्ट या वास्तु समीक्षा के लिए सीधे परामर्श पोर्टल पर जाएँ।' : 'Book private chart or Vastu reviews at consultations.vastucart.in.'}</p>
          </div>
        </div>
      </section>
    </>
  );
}
