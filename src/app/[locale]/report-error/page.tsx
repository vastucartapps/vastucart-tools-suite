import { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { buildSocialMetadata, pickTitle, clampDescription } from '@/lib/seo/social-metadata';
import { StaticPageEntityGraph } from '@/components/seo/entity-graph';
import { ToolFaqGuide } from '@/components/heritage';
import { getReportErrorFaqs } from '@/lib/seo/site-page-faqs';
import { HnBreadcrumbs } from '@/components/heritage/StotraPrimitives';
import { ReportErrorForm } from './ReportErrorForm';
import '@/components/heritage/batch1-tools.css';
import '@/components/heritage/heritage-pages.css';

export const revalidate = 86400;

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = raw === 'hi' ? 'hi' : 'en';
  const title = pickTitle(
    locale === 'hi' ? ['त्रुटि रिपोर्ट करें | VastuCart', 'त्रुटि रिपोर्ट'] : ['Report an Error or Issue | VastuCart', 'Report an Error | VastuCart'],
  );
  const description = clampDescription(
    locale === 'hi' ? 'वास्तुकार्ट पर किसी गणना अंतर, टूटे लिंक या लेआउट त्रुटि की सूचना दें।' : 'Flag a broken link, layout snag, translation typo, or calculation discrepancy on VastuCart.',
    160,
  );
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: locale === 'en' ? '/report-error' : `/${locale}/report-error`, languages: { en: '/report-error', hi: '/hi/report-error', 'x-default': '/report-error' } },
    ...buildSocialMetadata({ title, description, url: locale === 'en' ? 'https://www.vastucart.in/report-error' : 'https://www.vastucart.in/hi/report-error', locale }),
  };
}

export default async function ReportErrorPage({ params }: Props) {
  const { locale: raw } = await params;
  const locale = raw === 'hi' ? 'hi' : 'en';
  setRequestLocale(locale);
  const isHi = locale === 'hi';

  const faqs = getReportErrorFaqs(locale);

  return (
    <div className="b1-stage">
      <StaticPageEntityGraph
        locale={locale}
        pagePath="/report-error"
        heroImageUrl="https://www.vastucart.in/images/dynamic/tools/all-dosha-check/hero-wide.webp"
        faqs={faqs.map((f) => ({ question: f.question, answer: f.answer }))}
        title={isHi ? 'त्रुटि रिपोर्ट करें | VastuCart' : 'Report an Error | VastuCart'}
        description={isHi ? 'किसी तकनीकी या गणना त्रुटि की सूचना दें।' : 'Report a technical or calculation issue on VastuCart.'}
        breadcrumb={[
          { name: isHi ? 'होम' : 'Home', url: isHi ? 'https://www.vastucart.in/hi' : 'https://www.vastucart.in' },
          { name: isHi ? 'त्रुटि रिपोर्ट' : 'Report an Error', url: isHi ? 'https://www.vastucart.in/hi/report-error' : 'https://www.vastucart.in/report-error' },
        ]}
      />

      <section className="hn-hero hn-hero--inner">
        <img className="hn-hero-bg" src="/images/dynamic/tools/all-dosha-check/hero-wide.webp" alt="" aria-hidden="true" fetchPriority="high" />
        <div className="hn-hero-scrim" aria-hidden="true" />
        <div className="hn-hero-in">
          <div className="hn-hero-copy">
            <HnBreadcrumbs items={[{ label: isHi ? 'होम' : 'Home', href: '/' }, { label: isHi ? 'त्रुटि रिपोर्ट' : 'Report an Error' }]} />
            <p className="hn-pill-eye">{isHi ? 'गुणवत्ता एवं सटीकता जाँच' : 'Quality & Accuracy Check'}</p>
            <h1 className="hn-hero-h1">{isHi ? 'त्रुटि या समस्या रिपोर्ट करें' : 'Report an Error or Issue'}</h1>
            <p className="hn-hero-sub">{isHi ? 'यदि आपको कोई टूटा लिंक, मोबाइल लेआउट समस्या, अनुवाद त्रुटि या गणना अंतर दिखा हो तो हमें बताएँ।' : 'Spotted a broken link, layout snag, translation typo, or formula mismatch? Help us keep every calculator exact and crisp.'}</p>
          </div>
        </div>
      </section>

      <div className="hn-wrap hn-wrap--end">
        <ReportErrorForm locale={locale} />
      </div>

      <ToolFaqGuide
        eyebrow={isHi ? 'गुणवत्ता जाँच प्रश्न' : 'Troubleshooting FAQ'}
        heading={isHi ? 'गणना अंतर व रिपोर्टिंग प्रश्न' : 'Common Reporting Questions'}
        intro={isHi ? 'अन्य ऐप से अंतर के कारण, निजता और प्राथमिकता प्रक्रिया पर त्वरित स्पष्टीकरण।' : 'Why calculations occasionally differ across apps and what details help us fix issues fast.'}
        items={faqs}
      />
    </div>
  );
}
