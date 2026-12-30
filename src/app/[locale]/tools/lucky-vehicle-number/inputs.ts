import { digitsOf, lettersOf } from '@/lib/numerology/core';

export const VEHICLE_TOOL = 'lucky-vehicle-number';

export interface VehicleInputs {
  number: string;
  /** YYYY-MM-DD, or null when the visitor did not add one. */
  birthDate: string | null;
}

/** At least four letters and digits, with something in it that adds up. The form and the result page both ask this. */
export const isVehicleNumber = (text: unknown): text is string =>
  typeof text === 'string' && /[1-9]/.test(digitsOf(text)) && (lettersOf(text) + digitsOf(text)).length >= 4;
