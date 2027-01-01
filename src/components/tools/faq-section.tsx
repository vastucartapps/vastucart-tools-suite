import { ToolFaqGuide } from '@/components/heritage';

interface FAQ {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  faqs: FAQ[];
  title: string;
  eyebrow?: string;
  intro?: string;
  helpCard?: {
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
}

/** The questions of a tool page. Their structured data comes from the page's entity graph. */
export function FAQSection({ faqs, title, eyebrow, intro, helpCard }: FAQSectionProps) {
  return <ToolFaqGuide eyebrow={eyebrow ?? 'Help & Guidance'} heading={title} intro={intro ?? ''} items={faqs} helpCard={helpCard} defaultOpenIndex={0} />;
}
