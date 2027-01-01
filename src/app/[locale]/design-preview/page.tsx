import { redirect } from 'next/navigation';

/** Once a private page for comparing card designs. The address stays and leads to the tools. */
export default async function DesignPreviewPage({ params }: { params: Promise<{ locale: string }> }) {
  redirect((await params).locale === 'hi' ? '/hi/tools' : '/tools');
}
