import type { BilingualText } from './career-predictor';

/**
 * All a chart tool may say about health: which part of the body tradition links with a sign or star.
 * The tools used to list illnesses a reader was "prone to". No chart can show that, and a frightened
 * reader, or one who feels safe, may put off seeing a doctor.
 */
export function healthNote(bodyPart: BilingualText): BilingualText {
  return {
    en: `Tradition links it with this part of the body: ${bodyPart.en.toLowerCase()}. That says nothing about illness. For any symptom, see a doctor.`,
    hi: `परंपरा इसे शरीर के इस भाग से जोड़ती है: ${bodyPart.hi}। इससे किसी रोग का पता नहीं चलता। कोई भी लक्षण हो तो चिकित्सक से मिलें।`,
  };
}
