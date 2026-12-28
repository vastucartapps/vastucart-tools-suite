/** Kinds of work each planet stands for, and what it brings when it is in the 10th house. */

import type { Graha } from '../engine/rules';

interface Text { en: string; hi: string }
const t = (en: string, hi: string): Text => ({ en, hi });

export const FIELDS: Record<Graha, Text[]> = {
  sun: [t('Government and administration', 'सरकार और प्रशासन'), t('Management', 'प्रबंधन'), t('Medicine', 'चिकित्सा'), t('Politics', 'राजनीति')],
  moon: [t('Hospitality and food', 'आतिथ्य और भोजन'), t('Nursing and care', 'नर्सिंग और देखभाल'), t('Dairy, water and shipping', 'डेयरी, जल और जहाज़रानी'), t('Work with the public', 'जनता से जुड़ा काम')],
  mars: [t('Engineering', 'इंजीनियरिंग'), t('Army, police and security', 'सेना, पुलिस और सुरक्षा'), t('Property and construction', 'संपत्ति और निर्माण'), t('Surgery', 'शल्य चिकित्सा')],
  mercury: [t('Software and data', 'सॉफ़्टवेयर और डेटा'), t('Accounts and trade', 'लेखा और व्यापार'), t('Writing and media', 'लेखन और मीडिया'), t('Teaching', 'शिक्षण')],
  jupiter: [t('Teaching and research', 'शिक्षण और शोध'), t('Law', 'कानून'), t('Banking and finance', 'बैंकिंग और वित्त'), t('Advice and counselling', 'सलाह और परामर्श')],
  venus: [t('Design and arts', 'डिज़ाइन और कला'), t('Fashion and beauty', 'फ़ैशन और सौंदर्य'), t('Entertainment', 'मनोरंजन'), t('Hotels, vehicles and luxury goods', 'होटल, वाहन और विलासिता की वस्तुएँ')],
  saturn: [t('Manufacturing and machinery', 'विनिर्माण और मशीनरी'), t('Mining, oil and metals', 'खनन, तेल और धातु'), t('Labour and administration', 'श्रम और प्रशासनिक सेवा'), t('Agriculture', 'कृषि')],
  rahu: [t('Technology', 'प्रौद्योगिकी'), t('Foreign companies and trade', 'विदेशी कंपनियाँ और व्यापार'), t('Aviation', 'विमानन'), t('Medicines and chemicals', 'दवाएँ और रसायन')],
  ketu: [t('Research', 'शोध'), t('Healing and yoga', 'उपचार और योग'), t('Coding and precise technical work', 'कोडिंग और सूक्ष्म तकनीकी काम'), t('Spiritual work', 'आध्यात्मिक कार्य')],
};

export const PLANET_WORK: Record<Graha, { good: Text; care: Text }> = {
  sun: { good: t('The Sun in the 10th house gives leadership and respect.', '10वें भाव में सूर्य नेतृत्व और सम्मान देता है।'), care: t('The Sun in the 10th house can bring clashes with seniors.', '10वें भाव में सूर्य वरिष्ठों से टकराव ला सकता है।') },
  moon: { good: t('The Moon in the 10th house gives popularity with the public.', '10वें भाव में चंद्र लोकप्रियता देता है।'), care: t('The Moon in the 10th house can bring frequent changes of work.', '10वें भाव में चंद्र काम में बार-बार बदलाव ला सकता है।') },
  mars: { good: t('Mars in the 10th house gives drive and the courage to lead.', '10वें भाव में मंगल ऊर्जा और नेतृत्व का साहस देता है।'), care: t('Mars in the 10th house asks for patience with colleagues.', '10वें भाव में मंगल सहकर्मियों के साथ धैर्य माँगता है।') },
  mercury: { good: t('Mercury in the 10th house gives skill with words, numbers and people.', '10वें भाव में बुध शब्दों, अंकों और लोगों से काम लेने की कुशलता देता है।'), care: t('Mercury in the 10th house can scatter your effort over too many tasks.', '10वें भाव में बुध प्रयास को कई कामों में बिखेर सकता है।') },
  jupiter: { good: t('Jupiter in the 10th house gives good judgement and a trusted name.', '10वें भाव में गुरु अच्छी समझ और भरोसेमंद नाम देता है।'), care: t('Jupiter in the 10th house can make you accept too much on trust.', '10वें भाव में गुरु भरोसे पर बहुत कुछ मान लेने की आदत दे सकता है।') },
  venus: { good: t('Venus in the 10th house gives taste, charm and good relations at work.', '10वें भाव में शुक्र सुरुचि, आकर्षण और काम में अच्छे संबंध देता है।'), care: t('Venus in the 10th house can put comfort before effort.', '10वें भाव में शुक्र मेहनत से पहले आराम को रख सकता है।') },
  saturn: { good: t('Saturn in the 10th house gives lasting success built on steady work.', '10वें भाव में शनि लगातार मेहनत से टिकाऊ सफलता देता है।'), care: t('Saturn in the 10th house often delays recognition.', '10वें भाव में शनि अक्सर पहचान मिलने में देरी करता है।') },
  rahu: { good: t('Rahu in the 10th house gives ambition and an unusual path.', '10वें भाव में राहु महत्वाकांक्षा और अलग मार्ग देता है।'), care: t('Rahu in the 10th house can bring sudden turns. Avoid shortcuts.', '10वें भाव में राहु अचानक मोड़ ला सकता है। छोटे रास्तों से बचें।') },
  ketu: { good: t('Ketu in the 10th house gives deep focus on one subject.', '10वें भाव में केतु एक विषय में गहरी एकाग्रता देता है।'), care: t('Ketu in the 10th house can bring loss of interest in rank and routine work.', '10वें भाव में केतु पद और रोज़ के काम में रुचि घटा सकता है।') },
};
