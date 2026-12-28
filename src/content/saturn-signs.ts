/**
 * Saturn's stays in each sign, in Indian dates, for the articles.
 *
 * Kept as plain text so an article does not have to load the calculation engine.
 * src/__tests__/sade-sati.test.ts works the same dates out from the sky and fails if a line here differs.
 * `moon` lists the moon signs in Sade Sati during the stay: Saturn's own sign and the one on each side.
 */
export const SATURN_SIGNS = [
  { sign: 'Pisces', from: '2025-03-29', to: '2027-06-03', moon: 'Aquarius, Pisces, Aries' },
  { sign: 'Aries', from: '2027-06-03', to: '2027-10-20', moon: 'Pisces, Aries, Taurus' },
  { sign: 'Pisces', from: '2027-10-20', to: '2028-02-23', moon: 'Aquarius, Pisces, Aries' },
  { sign: 'Aries', from: '2028-02-23', to: '2029-08-08', moon: 'Pisces, Aries, Taurus' },
  { sign: 'Taurus', from: '2029-08-08', to: '2029-10-05', moon: 'Aries, Taurus, Gemini' },
  { sign: 'Aries', from: '2029-10-05', to: '2030-04-17', moon: 'Pisces, Aries, Taurus' },
  { sign: 'Taurus', from: '2030-04-17', to: '2032-05-31', moon: 'Aries, Taurus, Gemini' },
] as const;

export const showDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
