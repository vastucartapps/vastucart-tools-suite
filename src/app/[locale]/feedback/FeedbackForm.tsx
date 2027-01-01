'use client';

import React, { useState } from 'react';
import { Link } from '@/i18n/navigation';
import { HnLotusMark } from '@/components/heritage/StotraPrimitives';
import { useSendForm } from '@/lib/forms/use-send-form';
import { FormTrap, trapValue } from '@/components/heritage/FormTrap';

export function FeedbackForm({ locale }: { locale: 'en' | 'hi' }) {
  const isHi = locale === 'hi';
  const [rating, setRating] = useState(0);
  const [area, setArea] = useState('experience');
  const [comment, setComment] = useState('');
  const { state, error: err, setError: setErr, send, reset, text } = useSendForm('feedback', locale);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (comment.trim().length < 6) {
      setErr(isHi ? 'कृपया अपना अनुभव या सुझाव लिखें।' : 'Please share a brief note about your experience.');
      return;
    }
    if (!rating) {
      setErr(isHi ? 'कृपया 1 से 5 के बीच अंक चुनें।' : 'Please choose a rating from 1 to 5.');
      return;
    }
    void send({ rating: String(rating), area, message: comment, website: trapValue(e.currentTarget) });
  };

  return (
    <div className="hn-legal-shell" style={{ marginTop: 26 }}>
      <section className="hn-panel" style={{ marginTop: 0 }}>
        <div className="hn-panel-h">
          <h2>
            <span style={{ color: '#b08d57', display: 'inline-flex' }}><HnLotusMark size={20} /></span>
            <span>{isHi ? 'अपना अनुभव साझा करें' : 'Share Your Feedback'}</span>
          </h2>
        </div>

        {state === 'sent' ? (
          <div role="status" style={{ padding: '26px 20px', textAlign: 'center', background: '#f7f1e3', borderRadius: 14, border: '1px solid rgba(176,141,87,0.52)' }}>
            <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--vc-font-serif)', fontSize: 26, color: '#4e0f13' }}>{isHi ? 'आपकी प्रतिक्रिया के लिए धन्यवाद!' : 'Thank You for Your Feedback'}</h3>
            <p style={{ margin: '0 auto 18px', maxWidth: 480, fontSize: 14, color: '#4a3730' }}>
              {isHi ? 'आपकी बात हम तक पहुँच गई है।' : 'Your note has reached us.'}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
              <button type="button" className="hn-btn-parch" onClick={() => { reset(); setComment(''); setRating(0); }}>{isHi ? 'अन्य सुझाव' : 'Share More'}</button>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="hn-form-grid" noValidate>
            <FormTrap />
            <div className="hn-field hn-field--full">
              <span id="fb-rating" style={{ fontSize: 13.5, fontWeight: 700 }}>{isHi ? 'कुल अनुभव (1 से 5)' : 'Overall Experience (1 to 5)'}</span>
              <div role="group" aria-labelledby="fb-rating" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" onClick={() => setRating(n)} className={`b1-pill ${rating === n ? 'active' : ''}`} aria-pressed={rating === n}>
                    {'★'.repeat(n)} {n}
                  </button>
                ))}
              </div>
            </div>
            <div className="hn-field hn-field--full">
              <label htmlFor="fb-area">{isHi ? 'सुझाव किस विषय पर है?' : 'What Is This About?'}</label>
              <select id="fb-area" value={area} onChange={(e) => setArea(e.target.value)}>
                <option value="experience">{isHi ? 'डिज़ाइन व उपयोग सहजता' : 'Design & Ease of Use'}</option>
                <option value="clarity">{isHi ? 'व्याख्या की स्पष्टता' : 'Clarity of Readings'}</option>
                <option value="hindi">{isHi ? 'हिंदी भाषा गुणवत्ता' : 'Hindi Language Quality'}</option>
                <option value="speed">{isHi ? 'गति / मोबाइल अनुभव' : 'Speed / Mobile Experience'}</option>
              </select>
            </div>
            <div className="hn-field hn-field--full">
              <label htmlFor="fb-msg">{isHi ? 'आपके विचार व सुझाव *' : 'Your Thoughts & Suggestions *'}</label>
              <textarea id="fb-msg" maxLength={2000} value={comment} onChange={(e) => setComment(e.target.value)} placeholder={isHi ? 'आपको क्या पसंद आया और हम क्या और बेहतर कर सकते हैं…' : 'Tell us what felt helpful and what we can refine next…'} />
            </div>
            {err && <p role="alert" className="hn-field--full" style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#8b2c2d' }}>{err}</p>}
            <div className="hn-field hn-field--full" style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
              <button type="submit" disabled={state === 'sending'} className="hn-btn-ox">{state === 'sending' ? text.sending : isHi ? 'प्रतिक्रिया भेजें →' : 'Send feedback →'}</button>
            </div>
          </form>
        )}
      </section>

      <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <section className="hn-panel" style={{ marginTop: 0 }}>
          <div className="hn-panel-h"><h2 style={{ fontSize: 22 }}>{isHi ? 'आपका सुझाव मायने रखता है' : 'Why We Read Every Note'}</h2></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="hn-info-tile"><h3>{isHi ? 'स्पष्टता सुधार' : 'Clearer Guidance'}</h3><p>{isHi ? 'पाठकों के सुझाव से हमारी भाषा और सहज होती है।' : 'Reader notes guide wording, layout, and Hindi polish.'}</p></div>
            <div className="hn-info-tile"><h3>{isHi ? 'नए फीचर विचार' : 'Roadmap Ideas'}</h3><p>{isHi ? 'आपके विचार से हम तय करते हैं कि आगे क्या सुधारना है।' : 'Your ideas help us decide what to improve next.'}</p></div>
          </div>
        </section>
        <section className="hn-panel" style={{ marginTop: 0 }}>
          <div className="hn-panel-h"><h2 style={{ fontSize: 22 }}>{isHi ? 'त्वरित लिंक' : 'Related Links'}</h2></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Link href="/request-tool" className="hn-btn-parch" style={{ width: '100%' }}>{isHi ? 'नया टूल सुझाएँ' : 'Request a New Tool'}</Link>
            <Link href="/report-error" className="hn-btn-parch" style={{ width: '100%' }}>{isHi ? 'त्रुटि रिपोर्ट करें' : 'Report an Error'}</Link>
          </div>
        </section>
      </aside>
    </div>
  );
}
