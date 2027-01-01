'use client';

import { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { toolCategoryPath } from '@/config/routes';
import { LegalDisclaimer } from './legal-disclaimer';
import { ToolIcon } from '@/components/ui/tool-icon';
import { NetworkRelated } from './network-related';

interface ToolLayoutProps {
  title: string;
  description: string;
  icon: ReactNode;
  iconName?: string;
  category: 'numerology' | 'astrology' | 'vastu' | 'muhurat';
  categoryLabel: string;
  children: ReactNode;
  isPremium?: boolean;
  /** False for a tool with its own result page: products and consultations belong beside a result, not a form. */
  showRelated?: boolean;
}

export function ToolLayout({
  title,
  description,
  icon,
  iconName,
  category,
  categoryLabel,
  children,
  isPremium = false,
  showRelated = true,
}: ToolLayoutProps) {
  const locale = useLocale();

  const categoryColors = {
    numerology: 'from-[#6b2227] to-[#3d1417]',
    astrology: 'from-warmaccent-500 to-warmaccent-600',
    vastu: 'from-warmaccent-600 to-deepteal-600',
    muhurat: 'from-amber-500 to-amber-600',
  };

  return (
    <div className="min-h-screen bg-[#f6e9cf] pattern-zodiac">
      {/* Breadcrumbs */}
      <nav className="max-w-4xl mx-auto px-4 pt-6">
        <ol className="flex items-center gap-2 text-sm text-[#4a332a]">
          <li>
            <Link
              href="/"
              className="flex items-center gap-1 hover:text-[#6d181c] transition-colors"
            >
              <Home className="w-4 h-4" />
              <span className="sr-only">{locale === 'hi' ? 'होम' : 'Home'}</span>
            </Link>
          </li>
          <ChevronRight className="w-4 h-4" />
          <li>
            <Link
              href="/tools"
              className="hover:text-[#6d181c] transition-colors"
            >
              {locale === 'hi' ? 'टूल्स' : 'Tools'}
            </Link>
          </li>
          <ChevronRight className="w-4 h-4" />
          <li>
            <Link
              href={toolCategoryPath(category)}
              className="hover:text-[#6d181c] transition-colors"
            >
              {categoryLabel}
            </Link>
          </li>
          <ChevronRight className="w-4 h-4" />
          <li className="text-[#2b1a16] font-medium truncate">{title}</li>
        </ol>
      </nav>

      {/* Tool Header */}
      <header className="max-w-4xl mx-auto px-4 py-12 text-center">
        {/* Category Badge */}
        <div className="mb-6">
          <span
            className={cn(
              'inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium',
              'bg-gradient-to-r text-white shadow-sm',
              categoryColors[category]
            )}
          >
            {categoryLabel}
          </span>
        </div>

        {/* Icon with glow effect */}
        <div className="relative inline-block mb-8">
          {/* Glow effect */}
          <div
            className={cn(
              'absolute inset-0 rounded-3xl blur-xl opacity-30',
              `bg-gradient-to-br ${categoryColors[category]}`
            )}
          />

          <div
            className={cn(
              'relative w-24 h-24 rounded-3xl flex items-center justify-center',
              'bg-gradient-to-br shadow-elevation-4',
              categoryColors[category]
            )}
          >
            {iconName ? (
              <ToolIcon name={iconName} className="w-10 h-10 text-white" />
            ) : icon ? (
              <div className="text-white text-5xl">{icon}</div>
            ) : null}
          </div>
        </div>

        {/* Title */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <h1 className="text-heading-1 md:text-display-2 font-bold text-[#2b1a16] tracking-tight">
            {title}
          </h1>
          {isPremium && (
            <span className="badge-pro text-xs px-3 py-1">PRO</span>
          )}
        </div>

        {/* Description */}
        <p className="text-body-lg text-[#4a332a] max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 pb-16">
        {children}
        {showRelated && <NetworkRelated placement="tool-result-related" topic={category} context={`${title} ${categoryLabel}`} />}

        {/* Legal Disclaimer */}
        <LegalDisclaimer locale={locale as 'en' | 'hi'} />
      </div>
    </div>
  );
}
