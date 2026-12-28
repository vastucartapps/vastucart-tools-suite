'use client';

/**
 * The one birth form every birth chart tool uses.
 *
 * The time starts empty. Each tool once had its own copy of this form with 12:00 already filled in, so a reader
 * who skipped it was given someone else's rising sign and houses without a word about it.
 */

import { useState } from 'react';
import { BirthDatePicker } from '@/components/ui/birth-date-picker';
import { TimePicker } from '@/components/ui/time-picker';
import { PlacePicker } from '@/components/ui/place-picker';
import type { BirthDetails } from '@/lib/astrology';
import { moonThroughDay, readBirth, type BirthEntry, type BirthReading } from '@/lib/astrology/birth-entry';

const EMPTY: BirthEntry = { date: null, hour: '', minute: '', timeUnknown: false, place: null };

export interface BirthForm {
  entry: BirthEntry;
  set: (change: Partial<BirthEntry>) => void;
  reset: () => void;
  /** The details, or what is still missing in the reader's language. */
  read: () => BirthReading;
}

export function useBirthForm(locale: 'en' | 'hi', whose?: 'groom' | 'bride'): BirthForm {
  const [entry, setEntry] = useState<BirthEntry>(EMPTY);
  return {
    entry,
    set: (change) => setEntry((before) => ({ ...before, ...change })),
    reset: () => setEntry(EMPTY),
    read: () => readBirth(entry, locale, new Date(), whose),
  };
}

interface BirthFieldsProps {
  form: BirthForm;
  locale: 'en' | 'hi';
  /** Offer "I do not know the time". Only for tools that read the Moon and not the rising sign. */
  timeOptional?: boolean;
}

export function BirthFields({ form, locale, timeOptional }: BirthFieldsProps) {
  const hi = locale === 'hi';
  const { entry, set } = form;
  return (
    <>
      <BirthDatePicker label={hi ? 'जन्म तिथि' : 'Birth Date'} value={entry.date} onChange={(date) => set({ date })} locale={locale} required />
      <div>
        {!entry.timeUnknown && <TimePicker
          label={hi ? 'जन्म समय (24 घंटे)' : 'Birth Time (24-hour)'}
          hour={entry.hour}
          minute={entry.minute}
          onHourChange={(hour) => set({ hour })}
          onMinuteChange={(minute) => set({ minute })}
          locale={locale}
          required
        />}
        {timeOptional && (
          <label className="mt-3 flex items-center gap-2 text-sm font-medium text-gray-800">
            <input type="checkbox" checked={!!entry.timeUnknown} onChange={(e) => set({ timeUnknown: e.target.checked })} className="w-4 h-4 accent-deepteal-700" />
            {hi ? 'जन्म समय पता नहीं है' : 'I do not know the birth time'}
          </label>
        )}
        {!timeOptional && <p className="mt-2 text-sm text-gray-700">
          {hi
            ? 'जन्म प्रमाणपत्र या परिवार से पता किया हुआ समय भरें। लग्न लगभग हर दो घंटे में बदलता है, इसलिए अंदाज़े का समय परिणाम बदल सकता है।'
            : 'Use the time on the birth certificate or the one your family remembers. The rising sign changes about every two hours, so a guessed time can change the result.'}
        </p>}
      </div>
      <PlacePicker label={hi ? 'जन्म स्थान' : 'Birth Place'} value={entry.place} onChange={(place) => set({ place })} locale={locale} required showManualInput />
    </>
  );
}

/** Says how far an answer worked out without a birth time can be trusted. */
export function UnknownTimeNote({ birth, reads, locale }: { birth: BirthDetails; reads: 'signs' | 'stars'; locale: 'en' | 'hi' }) {
  const options = moonThroughDay(birth)[reads].map((item) => item.name[locale]);
  const what = reads === 'signs' ? { en: 'Moon sign', hi: 'चंद्र राशि' } : { en: 'birth star', hi: 'जन्म नक्षत्र' };
  return (
    <p className="p-4 rounded-lg border border-warmaccent-300 bg-warmaccent-50 text-gray-900">
      {options.length === 1
        ? (locale === 'hi'
          ? `उस पूरे दिन ${what.hi} ${options[0]} ${reads === 'signs' ? 'ही थी' : 'ही था'}, इसलिए जन्म समय के बिना भी यह परिणाम सही है।`
          : `The ${what.en} was ${options[0]} for the whole of that day, so this holds without a birth time.`)
        : (locale === 'hi'
          ? `उस दिन ${what.hi} ${reads === 'signs' ? 'बदली थी' : 'बदला था'}: ${options.join(', फिर ')}। नीचे का परिणाम दोपहर 12 बजे का है। सही उत्तर के लिए जन्म समय चाहिए।`
          : `The ${what.en} changed during that day: ${options.join(', then ')}. The result below is for 12 noon. The birth time is needed to be sure.`)}
    </p>
  );
}
