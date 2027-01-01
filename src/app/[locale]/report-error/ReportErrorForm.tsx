'use client';

import React, { useState } from 'react';
import { Link } from '@/i18n/navigation';
import { HnLotusMark } from '@/components/heritage/StotraPrimitives';
import { useSendForm } from '@/lib/forms/use-send-form';
import { FormTrap, trapValue } from '@/components/heritage/FormTrap';

export function ReportErrorForm({ locale }: { locale: 'en' | 'hi' }) {
  const isHi = locale === 'hi';
  const [pageUrl, setPageUrl] = useState('');
  const [issueType, setIssueType] = useState('calculation');
  const [device, setDevice] = useState('mobile');
  const [desc, setDesc] = useState('');
  const [email, setEmail] = useState('');
  const { state, error: err, setError: setErr, send, reset, text } = useSendForm('report-error', locale);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (desc.trim().length < 10) {
      setErr(isHi ? 'कृपया त्रुटि का संक्षिप्त विवरण लिखें।' : 'Please briefly describe what went wrong (10+ characters).');
      return;
    }
    void send({ page: pageUrl, issue: issueType, device, email, message: desc, website: trapValue(e.currentTarget) });
  };

  return (
    <div className="hn-legal-shell" style={{ marginTop: 26 }}>
      <section className="hn-panel" style={{ marginTop: 0 }}>
        <div className="hn-panel-h">
          <h2>
            <span style={{ color: '#b08d57', display: 'inline-flex' }}><HnLotusMark size={20} /></span>
            <span>{isHi ? 'त्रुटि रिपोर्ट दर्ज करें' : 'Submit an Issue Report'}</span>
          </h2>
        </div>

        {state === 'sent' ? (
          <div role="status" style={{ padding: '26px 20px', textAlign: 'center', background: '#f7f1e3', borderRadius: 14, border: '1px solid rgba(176,141,87,0.52)' }}>
            <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--vc-font-serif)', fontSize: 26, color: '#4e0f13' }}>{isHi ? 'आपकी रिपोर्ट हमें मिल गई' : 'Your report has reached us'}</h3>
            <p style={{ margin: '0 auto 18px', maxWidth: 480, fontSize: 14, color: '#4a3730' }}>
              {isHi ? 'धन्यवाद। हम इस पेज को जाँचेंगे। ईमेल दिया है तो उत्तर भी देंगे।' : 'Thank you. We will check the page. If you gave an email address, we will also reply.'}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
              <button type="button" className="hn-btn-parch" onClick={() => { reset(); setDesc(''); }}>{isHi ? 'अन्य रिपोर्ट' : 'Report Another'}</button>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="hn-form-grid" noValidate>
            <FormTrap />
            <div className="hn-field hn-field--full">
              <label htmlFor="re-url">{isHi ? 'प्रभावित पेज या टूल का नाम / लिंक' : 'Affected Page or Tool URL'}</label>
              <input id="re-url" value={pageUrl} onChange={(e) => setPageUrl(e.target.value)} placeholder="e.g. /tools/kundli or /tools/marriage-matching" />
            </div>
            <div className="hn-field">
              <label htmlFor="re-type">{isHi ? 'समस्या का प्रकार' : 'Issue Category'}</label>
              <select id="re-type" value={issueType} onChange={(e) => setIssueType(e.target.value)}>
                <option value="calculation">{isHi ? 'गणना अंतर / सूत्र' : 'Calculation Discrepancy'}</option>
                <option value="layout">{isHi ? 'मोबाइल / लेआउट समस्या' : 'Mobile / Layout Snag'}</option>
                <option value="translation">{isHi ? 'हिंदी / अंग्रेज़ी अनुवाद' : 'Translation / Typo'}</option>
                <option value="broken-link">{isHi ? 'टूटा लिंक / 404' : 'Broken Link / 404'}</option>
              </select>
            </div>
            <div className="hn-field">
              <label htmlFor="re-dev">{isHi ? 'उपकरण (Device)' : 'Device'}</label>
              <select id="re-dev" value={device} onChange={(e) => setDevice(e.target.value)}>
                <option value="mobile">{isHi ? 'मोबाइल फ़ोन' : 'Mobile Phone'}</option>
                <option value="desktop">{isHi ? 'डेस्कटॉप / लैपटॉप' : 'Desktop / Laptop'}</option>
                <option value="tablet">{isHi ? 'टैबलेट' : 'Tablet'}</option>
              </select>
            </div>
            <div className="hn-field hn-field--full">
              <label htmlFor="re-desc">{isHi ? 'क्या गलत हुआ और आप क्या उम्मीद कर रहे थे? *' : 'What happened vs what did you expect? *'}</label>
              <textarea id="re-desc" maxLength={2000} value={desc} onChange={(e) => setDesc(e.target.value)} placeholder={isHi ? 'समस्या संक्षेप में लिखें (संवेदनशील निजी डेटा साझा न करें)…' : 'Describe the issue briefly — please do not paste sensitive private birth data…'} />
            </div>
            <div className="hn-field hn-field--full">
              <label htmlFor="re-email">{isHi ? 'आपका ईमेल (वैकल्पिक)' : 'Reply Email (Optional)'}</label>
              <input id="re-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </div>
            {err && <p role="alert" className="hn-field--full" style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#8b2c2d' }}>{err}</p>}
            <div className="hn-field hn-field--full" style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
              <button type="submit" disabled={state === 'sending'} className="hn-btn-ox">{state === 'sending' ? text.sending : isHi ? 'रिपोर्ट भेजें →' : 'Send report →'}</button>
            </div>
          </form>
        )}
      </section>

      <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <section className="hn-panel" style={{ marginTop: 0 }}>
          <div className="hn-panel-h"><h2 style={{ fontSize: 22 }}>{isHi ? 'क्या शामिल करें' : 'Helpful Details'}</h2></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="hn-info-tile"><h3>{isHi ? 'टूल लिंक' : 'Exact Page URL'}</h3><p>{isHi ? 'ताकि हम वही दृश्य तुरंत जाँच सकें।' : 'Helps us reproduce the exact route and screen size.'}</p></div>
            <div className="hn-info-tile"><h3>{isHi ? 'उदाहरण इनपुट' : 'Sample Details'}</h3><p>{isHi ? 'केवल काल्पनिक या सामान्य उदाहरण दें।' : 'Use anonymized sample values rather than private birth records.'}</p></div>
          </div>
        </section>
        <section className="hn-panel" style={{ marginTop: 0 }}>
          <div className="hn-panel-h"><h2 style={{ fontSize: 22 }}>{isHi ? 'अन्य लिंक' : 'Related Links'}</h2></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Link href="/contact" className="hn-btn-parch" style={{ width: '100%' }}>{isHi ? 'संपर्क करें' : 'Contact Us'}</Link>
            <Link href="/request-tool" className="hn-btn-parch" style={{ width: '100%' }}>{isHi ? 'नया टूल सुझाएँ' : 'Request a Tool'}</Link>
          </div>
        </section>
      </aside>
    </div>
  );
}
