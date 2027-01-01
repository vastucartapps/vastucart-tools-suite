'use client';

import React, { useState } from 'react';
import { CalculateButton } from '@/components/tools/calculate-button';
import { useResultPage } from '@/components/tools/use-result-page';
import { BirthFields, useBirthForm } from '@/components/tools/birth-form';
import { saveToolInputs } from '@/lib/tools/result-session';

interface Props {
  locale: 'en' | 'hi';
  slug: string;
  imageSrc: string;
  eyebrow: string;
  ctaLabel: string;
  busyLabel: string;
  privacyNote: string;
  timeOptional?: boolean;
  crestFrame?: boolean;
}

export function BirthAstroForm({
  locale,
  slug,
  imageSrc,
  eyebrow,
  ctaLabel,
  busyLabel,
  privacyNote,
  timeOptional = false,
  crestFrame = false,
}: Props) {
  const { open, opening: busy, warm } = useResultPage(slug);
  const form = useBirthForm(locale);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { birth, error: missing } = form.read();
    if (!birth) {
      setError(missing);
      return;
    }
    setError(null);
    saveToolInputs(slug, { ...birth, __timeUnknown: !!form.entry.timeUnknown });
    open();
  };

  const formEl = (
    <form className={`b1-form-card${crestFrame ? ' b1-crest-frame' : ''}`} onSubmit={onSubmit} noValidate>
      <img className="b1-form-art" src={imageSrc} alt="" aria-hidden="true" />
      <div className="b1-form-body">
        <span className="b1-tag">{eyebrow}</span>
        <div className="b1-birth-stack" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <BirthFields form={form} locale={locale} timeOptional={timeOptional} />
        </div>
        {error && <p className="b1-error" role="alert">{error}</p>}
        <CalculateButton className="b1-cta vc-cta-btn" busy={busy} warm={warm}>
          <span>{busy ? busyLabel : ctaLabel}</span>
        </CalculateButton>
        <span className="b1-privacy-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <span>{privacyNote}</span>
        </span>
      </div>
    </form>
  );

  if (!crestFrame) return formEl;

  return (
    <div className="b1-crest-wrap">
      <div className="b1-crest-tab" aria-hidden="true">
        <svg width="34" height="20" viewBox="0 0 34 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 18 C14 12 14 6 17 2 C20 6 20 12 17 18 Z" />
          <path d="M17 18 C11 14 8 9 9 4 C13 6 15 11 17 18 Z" />
          <path d="M17 18 C23 14 26 9 25 4 C21 6 19 11 17 18 Z" />
          <path d="M17 18 C8 17 3 13 2 9 C7 10 12 13 17 18 Z" />
          <path d="M17 18 C26 17 31 13 32 9 C27 10 22 13 17 18 Z" />
        </svg>
      </div>
      {formEl}
    </div>
  );
}
