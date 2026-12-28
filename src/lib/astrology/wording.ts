/** Small grammar helpers for sentences the tools build from a chart. */

const HINDI = {
  oblique: ['पहले', 'दूसरे', 'तीसरे', 'चौथे', '5वें', 'छठे'],
  direct: ['पहला', 'दूसरा', 'तीसरा', 'चौथा', '5वाँ', 'छठा'],
  feminine: ['पहली', 'दूसरी', 'तीसरी', 'चौथी', '5वीं', 'छठी'],
} as const;
const ENDING = { oblique: 'वें', direct: 'वाँ', feminine: 'वीं' } as const;

/** Hindi ordinal. 1, 2, 3, 4 and 6 are irregular, so a number with वें added is wrong for them. */
export const ordinalHi = (n: number, form: keyof typeof HINDI = 'oblique'): string => HINDI[form][n - 1] ?? `${n}${ENDING[form]}`;

const VERBS_EN = ['rules', 'stands with', 'stands in', 'looks at', 'acts for'];
const VERBS_HI = [' का स्वामी है', ' के साथ है', ' में स्थित है', ' पर दृष्टि डालता है', ' का फल देता है'];

/** Joins what is said of one planet, saying a repeated verb once: "rules your 3rd house and your 8th house". */
export function joinReasons(reasons: string[], lang: 'en' | 'hi'): string {
  const groups: { verb: string; parts: string[] }[] = [];
  for (const reason of reasons) {
    const verb = (lang === 'en' ? VERBS_EN.find((v) => reason.startsWith(`${v} `)) : VERBS_HI.find((v) => reason.endsWith(v))) ?? '';
    const rest = lang === 'en' ? reason.slice(verb ? verb.length + 1 : 0) : reason.slice(0, reason.length - verb.length);
    const same = verb && groups.find((g) => g.verb === verb);
    if (same) same.parts.push(rest);
    else groups.push({ verb, parts: [rest] });
  }
  const and = lang === 'en' ? ' and ' : ' और ';
  return groups.map(({ verb, parts }) => (lang === 'en' ? `${verb ? `${verb} ` : ''}${parts.join(and)}` : `${parts.join(and)}${verb}`)).join(and);
}
