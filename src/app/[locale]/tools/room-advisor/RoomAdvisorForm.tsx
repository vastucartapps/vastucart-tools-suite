'use client';

import React, { useState } from 'react';
import { CalculateButton } from '@/components/tools/calculate-button';
import { useResultPage } from '@/components/tools/use-result-page';
import { getAllDirections, getAllRoomTypes, type Direction, type RoomType } from '@/lib/vastu/room-advisor';
import { saveToolInputs } from '@/lib/tools/result-session';

interface Props { locale: 'en' | 'hi'; }

export function RoomAdvisorForm({ locale }: Props) {
  const isHi = locale === 'hi';
  const { open, opening: busy, warm } = useResultPage('room-advisor');
  const rooms = getAllRoomTypes();
  const directions = getAllDirections();
  const [roomType, setRoomType] = useState<RoomType>('bedroom');
  const [currentDirection, setCurrentDirection] = useState<Direction>('south-west');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveToolInputs('room-advisor', { roomType, currentDirection });
    open();
  };

  return (
    <form className="b1-form-card" onSubmit={onSubmit} noValidate>
      <img className="b1-form-art" src="/images/dynamic/tools/room-advisor/hero-wide.webp" alt="" aria-hidden="true" />
      <div className="b1-form-body">
        <span className="b1-tag">{isHi ? '01 · कमरा और वर्तमान दिशा चुनें' : '01 · Select Room & Direction'}</span>

        <div className="b1-2col">
          <div>
            <label htmlFor="ra-room" className="b1-flabel">{isHi ? 'कौन-सा कमरा? *' : 'Which Room? *'}</label>
            <select id="ra-room" className="b1-select" value={roomType} onChange={(e) => setRoomType(e.target.value as RoomType)}>
              {rooms.map((r) => <option key={r.type} value={r.type}>{r.name[locale]}</option>)}
            </select>
            <p className="b1-helper">{isHi ? 'घर के केंद्र (ब्रह्मस्थान) से इस कमरे की दिशा चुनें।' : 'Measure direction from the centre (Brahmasthan) of your home.'}</p>
          </div>
          <div>
            <label htmlFor="ra-dir" className="b1-flabel">{isHi ? 'वर्तमान दिशा *' : 'Current Direction *'}</label>
            <select id="ra-dir" className="b1-select" value={currentDirection} onChange={(e) => setCurrentDirection(e.target.value as Direction)}>
              {directions.map((d) => <option key={d.direction} value={d.direction}>{d.name[locale]}</option>)}
            </select>
            <p className="b1-helper">{isHi ? 'रंग, फर्नीचर प्लेसमेंट और सरल सुधार तुरंत पाएँ।' : 'Instant placement tips, colour swatches & non-structural remedies.'}</p>
          </div>
        </div>

        <CalculateButton className="b1-cta vc-cta-btn" busy={busy} warm={warm}>
          <span>{busy ? (isHi ? 'जाँच हो रही है…' : 'Analyzing…') : (isHi ? 'वास्तु सलाह देखें →' : 'Get Room Vastu Advice →')}</span>
        </CalculateButton>

        <span className="b1-privacy-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          <span>{isHi ? 'दीवार तोड़ने की आवश्यकता नहीं — सरल रंग व प्लेसमेंट उपाय।' : 'Non-destructive Vastu guidance using furniture placement, lighting & colour.'}</span>
        </span>
      </div>
    </form>
  );
}
