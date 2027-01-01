import { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { buildSocialMetadata, pickTitle, clampDescription } from '@/lib/seo/social-metadata';
import { StaticPageEntityGraph } from '@/components/seo/entity-graph';
import { ToolFaqGuide } from '@/components/heritage';
import { getContactFaqs } from '@/lib/seo/site-page-faqs';
import { HnBreadcrumbs } from '@/components/heritage/StotraPrimitives';
import { ContactForm } from './ContactForm';
import '@/components/heritage/batch1-tools.css';
import '@/components/heritage/heritage-pages.css';

export const revalidate = 86400;

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = raw === 'hi' ? 'hi' : 'en';
  const title = pickTitle(
    locale === 'hi' ? ['संपर्क करें — सामान्य व व्यापारिक पूछताछ | VastuCart', 'संपर्क करें | VastuCart'] : ['Contact VastuCart — General & Business Enquiries', 'Contact VastuCart'],
  );
  const description = clampDescription(
    locale === 'hi'
      ? 'सामान्य सहायता, परामर्श प्रश्न, मीडिया व व्यापारिक साझेदारी हेतु वास्तुकार्ट से संपर्क करें।'
      : 'Reach VastuCart for general support, consultation questions, press, and business partnerships.',
    160,
  );
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: locale === 'en' ? '/contact' : `/${locale}/contact`, languages: { en: '/contact', hi: '/hi/contact', 'x-default': '/contact' } },
    ...buildSocialMetadata({ title, description, url: locale === 'en' ? 'https://www.vastucart.in/contact' : 'https://www.vastucart.in/hi/contact', locale }),
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale: raw } = await params;
  const locale = raw === 'hi' ? 'hi' : 'en';
  setRequestLocale(locale);
  const isHi = locale === 'hi';

  const faqs = getContactFaqs(locale);

  return (
    <div className="b1-stage">
      <StaticPageEntityGraph
        locale={locale}
        pagePath="/contact"
        pageType="ContactPage"
        heroImageUrl="https://www.vastucart.in/images/dynamic/tools/name-correction/hero-wide.webp"
        faqs={faqs.map((f) => ({ question: f.question, answer: f.answer }))}
        title={isHi ? 'संपर्क करें | VastuCart' : 'Contact VastuCart'}
        description={isHi ? 'वास्तुकार्ट से सामान्य या व्यापारिक संपर्क करें।' : 'Contact VastuCart for general or business enquiries.'}
        breadcrumb={[
          { name: isHi ? 'होम' : 'Home', url: isHi ? 'https://www.vastucart.in/hi' : 'https://www.vastucart.in' },
          { name: isHi ? 'संपर्क करें' : 'Contact', url: isHi ? 'https://www.vastucart.in/hi/contact' : 'https://www.vastucart.in/contact' },
        ]}
      />

      <section className="hn-hero hn-hero--inner">
        <img className="hn-hero-bg" src="/images/dynamic/tools/name-correction/hero-wide.webp" alt="" aria-hidden="true" fetchPriority="high" />
        <div className="hn-hero-scrim" aria-hidden="true" />
        <div className="hn-hero-in">
          <div className="hn-hero-copy">
            <HnBreadcrumbs items={[{ label: isHi ? 'होम' : 'Home', href: '/' }, { label: isHi ? 'संपर्क करें' : 'Contact Us' }]} />
            <p className="hn-pill-eye">{isHi ? 'सहायता · साझेदारी · प्रेस' : 'Support · Partnerships · Press'}</p>
            <h1 className="hn-hero-h1">{isHi ? 'वास्तुकार्ट से संपर्क करें' : 'Contact VastuCart'}</h1>
            <p className="hn-hero-sub">{isHi ? 'सामान्य सहायता, परामर्श प्रश्न या व्यापारिक सहयोग के लिए नीचे उपयुक्त विकल्प चुनकर संदेश भेजें।' : 'Choose General Enquiry or Business & Partnerships below to prepare your message for our editorial and support team.'}</p>
          </div>
        </div>
      </section>

      <div className="hn-wrap hn-wrap--end">
        <ContactForm locale={locale} />
      </div>

      <ToolFaqGuide
        eyebrow={isHi ? 'संपर्क सहायता' : 'Support & Enquiries FAQ'}
        heading={isHi ? 'संपर्क से जुड़े सामान्य प्रश्न' : 'Before You Send a Message'}
        intro={isHi ? 'उत्तर समय, व्यक्तिगत परामर्श बुकिंग, साझेदारी और त्रुटि रिपोर्ट पर त्वरित जानकारी।' : 'Answers on reply times, consultations, partnerships, and reporting tool issues.'}
        items={faqs}
      />
    </div>
  );
}
