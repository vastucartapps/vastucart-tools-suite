import { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { buildSocialMetadata, pickTitle, clampDescription } from '@/lib/seo/social-metadata';
import { StaticPageEntityGraph } from '@/components/seo/entity-graph';
import { ToolFaqGuide } from '@/components/heritage';
import { getFeedbackFaqs } from '@/lib/seo/site-page-faqs';
import { HnBreadcrumbs } from '@/components/heritage/StotraPrimitives';
import { FeedbackForm } from './FeedbackForm';
import '@/components/heritage/batch1-tools.css';
import '@/components/heritage/heritage-pages.css';

export const revalidate = 86400;

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = raw === 'hi' ? 'hi' : 'en';
  const title = pickTitle(
    locale === 'hi' ? ['प्रतिक्रिया साझा करें | VastuCart', 'प्रतिक्रिया'] : ['Share Feedback | VastuCart', 'Feedback | VastuCart'],
  );
  const description = clampDescription(
    locale === 'hi' ? 'वास्तुकार्ट टूल्स सूट पर अपना अनुभव व सुधार सुझाव साझा करें।' : 'Share your experience and suggestions to help refine VastuCart calculators.',
    160,
  );
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: locale === 'en' ? '/feedback' : `/${locale}/feedback`, languages: { en: '/feedback', hi: '/hi/feedback', 'x-default': '/feedback' } },
    ...buildSocialMetadata({ title, description, url: locale === 'en' ? 'https://www.vastucart.in/feedback' : 'https://www.vastucart.in/hi/feedback', locale }),
  };
}

export default async function FeedbackPage({ params }: Props) {
  const { locale: raw } = await params;
  const locale = raw === 'hi' ? 'hi' : 'en';
  setRequestLocale(locale);
  const isHi = locale === 'hi';

  const faqs = getFeedbackFaqs(locale);

  return (
    <div className="b1-stage">
      <StaticPageEntityGraph
        locale={locale}
        pagePath="/feedback"
        heroImageUrl="https://www.vastucart.in/images/dynamic/tools/soul-urge-personality/hero-wide.webp"
        faqs={faqs.map((f) => ({ question: f.question, answer: f.answer }))}
        title={isHi ? 'प्रतिक्रिया | VastuCart' : 'Feedback | VastuCart'}
        description={isHi ? 'वास्तुकार्ट टूल्स पर अपनी प्रतिक्रिया दें।' : 'Share feedback on VastuCart calculators.'}
        breadcrumb={[
          { name: isHi ? 'होम' : 'Home', url: isHi ? 'https://www.vastucart.in/hi' : 'https://www.vastucart.in' },
          { name: isHi ? 'प्रतिक्रिया' : 'Feedback', url: isHi ? 'https://www.vastucart.in/hi/feedback' : 'https://www.vastucart.in/feedback' },
        ]}
      />

      <section className="hn-hero hn-hero--inner">
        <img className="hn-hero-bg" src="/images/dynamic/tools/soul-urge-personality/hero-wide.webp" alt="" aria-hidden="true" fetchPriority="high" />
        <div className="hn-hero-scrim" aria-hidden="true" />
        <div className="hn-hero-in">
          <div className="hn-hero-copy">
            <HnBreadcrumbs items={[{ label: isHi ? 'होम' : 'Home', href: '/' }, { label: isHi ? 'प्रतिक्रिया' : 'Feedback' }]} />
            <p className="hn-pill-eye">{isHi ? 'पाठक विचार व सुधार' : 'Reader Voice & Craft'}</p>
            <h1 className="hn-hero-h1">{isHi ? 'अपना अनुभव साझा करें' : 'Help Us Refine Every Reading'}</h1>
            <p className="hn-hero-sub">{isHi ? 'आपके विचार हमें वास्तुकार्ट को और स्पष्ट, शांत व उपयोगी बनाने में सहायता करते हैं।' : 'Your perspective guides our next release—tell us what felt clear, calm, and genuinely helpful, and what we should polish.'}</p>
          </div>
        </div>
      </section>

      <div className="hn-wrap hn-wrap--end">
        <FeedbackForm locale={locale} />
      </div>

      <ToolFaqGuide
        eyebrow={isHi ? 'प्रतिक्रिया प्रश्नोत्तरी' : 'Feedback FAQ'}
        heading={isHi ? 'आपके सुझाव कैसे काम आते हैं' : 'How Your Feedback Helps'}
        intro={isHi ? 'पाठकों के विचार अगले अपडेट की दिशा और भाषा स्पष्टता तय करने में सहायता करते हैं।' : 'How we prioritize reader suggestions and where to request entirely new tools.'}
        items={faqs}
      />
    </div>
  );
}
