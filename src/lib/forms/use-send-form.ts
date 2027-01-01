'use client';

import { useState } from 'react';
import type { FormKind } from './rules';

/** Sends a form and says it arrived only when the server says so. On failure the words stay in the form. */
export function useSendForm(kind: FormKind, locale: 'en' | 'hi') {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');

  const send = async (values: Record<string, string>) => {
    if (state === 'sending') return;
    setError('');
    setState('sending');
    try {
      const response = await fetch(`/api/forms/${kind}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, locale }),
      });
      if (response.ok && (await response.json()).sent) return setState('sent');
      setError(response.status === 429 ? TEXT[locale].wait : response.status === 400 ? TEXT[locale].check : TEXT[locale].failed);
    } catch {
      setError(TEXT[locale].failed);
    }
    setState('idle');
  };
  return { state, error, setError, send, reset: () => setState('idle'), text: TEXT[locale] };
}

const TEXT = {
  en: {
    sending: 'Sending…',
    failed: 'Your message was not sent. Your words are still here, so please try again in a few minutes.',
    wait: 'You have sent several messages. Please wait ten minutes and try again.',
    check: 'Something is missing or too long. Please check the form and try again.',
  },
  hi: {
    sending: 'भेजा जा रहा है…',
    failed: 'आपका संदेश नहीं भेजा जा सका। आपके शब्द यहीं हैं, कृपया कुछ मिनट बाद फिर कोशिश करें।',
    wait: 'आप कई संदेश भेज चुके हैं। कृपया दस मिनट बाद फिर कोशिश करें।',
    check: 'कुछ छूट गया है या बहुत लंबा है। कृपया फ़ॉर्म जाँचकर फिर कोशिश करें।',
  },
} as const;
