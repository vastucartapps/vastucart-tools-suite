'use client';

import React, { useEffect, useRef, useState } from 'react';
import { getEcosystemConfig } from '@/lib/tools/ecosystem-config';
import { CuratedStoreProducts, type StoreProductItem } from './CuratedStoreProducts';
import { ConsultationsBanner, type ConsultationRowItem } from './ConsultationsBanner';

/**
 * Shape returned by ads.vastucart.in/api/ecosystem-catalog via same-origin /api/n/tools.
 * Minor units (paise/cents) are formatted verbatim without currency conversion.
 * When price_state is 'suspect' or 'absent', prices are intentionally omitted.
 */
interface CatalogFeedItem {
  id: string;
  kind?: 'product' | 'consultation';
  title: string;
  description?: string;
  badge?: string;
  duration?: string;
  mode?: string;
  url: string;
  image?: { src?: string; alt?: string };
  price?: {
    amount: number;
    currency: string;
    mrp?: number;
    price_state?: 'trusted' | 'suspect' | 'absent';
  } | null;
}

interface CatalogFeedResponse {
  site_id?: string | null;
  placement?: { id?: string; label?: string; ctaText?: string } | null;
  items?: CatalogFeedItem[];
}

export interface EcosystemPlacementsProps {
  slug: string;
  locale: 'en' | 'hi';
  /** Derived non-PII categorical context only (e.g., planet/rashi/life_path/tool label). Never send DOB, name, place, or phone. */
  context?: string;
}

function safeHref(url?: string): string | null {
  if (typeof url !== 'string') return null;
  if (/^https:\/\//i.test(url) || (url.startsWith('/') && !url.startsWith('//'))) return url;
  return null;
}

function formatMinorPrice(
  price: CatalogFeedItem['price'],
  locale: 'en' | 'hi',
): { formatted: string; oldFormatted?: string } {
  if (!price || typeof price.amount !== 'number') return { formatted: '' };
  if (price.price_state === 'suspect' || price.price_state === 'absent') return { formatted: '' };
  const intl = locale === 'hi' ? 'hi-IN' : 'en-IN';
  const fmt = (minor: number) => {
    const major = minor / 100;
    try {
      return new Intl.NumberFormat(intl, {
        style: 'currency',
        currency: price.currency || 'INR',
        maximumFractionDigits: major % 1 ? 2 : 0,
      }).format(major);
    } catch {
      return `${price.currency || ''} ${major}`.trim();
    }
  };
  return {
    formatted: fmt(price.amount),
    oldFormatted: price.mrp && price.mrp > price.amount ? fmt(price.mrp) : undefined,
  };
}

function sendBeaconEvents(
  siteId: string | null | undefined,
  locale: 'en' | 'hi',
  events: Array<{ item_id: string; placement_id: string; event_type: 'impression' | 'click' }>,
) {
  if (!siteId || !events.length || typeof window === 'undefined') return;
  const body = JSON.stringify({
    site_id: siteId,
    path: window.location.pathname,
    language: locale,
    device: window.matchMedia?.('(max-width:767px)').matches ? 'mobile' : 'desktop',
    events,
  });
  try {
    if (navigator.sendBeacon?.('/api/n/events', new Blob([body], { type: 'application/json' }))) return;
  } catch { /* fall through */ }
  fetch('/api/n/events', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body,
    keepalive: true,
  }).catch(() => { /* reporting must never break a page */ });
}

function usePlacementFeed(
  placement: string,
  kinds: 'product' | 'consultation',
  topic: string,
  context: string,
  limit: number,
  locale: 'en' | 'hi',
) {
  const [data, setData] = useState<CatalogFeedResponse | null>(null);
  const sentRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (limit <= 0) return;
    let alive = true;
    const params = new URLSearchParams({
      placement,
      kinds,
      topic,
      context,
      limit: String(limit),
      lang: locale,
    });
    fetch(`/api/n/tools?${params.toString()}`, { headers: { accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : null))
      .then((json: CatalogFeedResponse | null) => {
        if (!alive || !json || !Array.isArray(json.items) || json.items.length === 0) return;
        setData(json);
      })
      .catch(() => { /* fail silent: leave page clean */ });
    return () => { alive = false; };
  }, [placement, kinds, topic, context, limit, locale]);

  useEffect(() => {
    if (!data?.items?.length || sentRef.current || !containerRef.current) return;
    const node = containerRef.current;
    const pid = data.placement?.id ?? placement;
    const fire = () => {
      if (sentRef.current) return;
      sentRef.current = true;
      sendBeaconEvents(
        data.site_id,
        locale,
        data.items!.map((it) => ({ item_id: it.id, placement_id: pid, event_type: 'impression' })),
      );
    };
    if (typeof IntersectionObserver !== 'undefined') {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            io.disconnect();
            fire();
          }
        },
        { threshold: 0.5 },
      );
      io.observe(node);
      return () => io.disconnect();
    }
    fire();
  }, [data, placement, locale]);

  return { data, containerRef };
}

/**
 * Heritage Noir live bridge to ads.vastucart.in (store products & consultations).
 * Renders the exact approved CuratedStoreProducts and ConsultationsBanner sections
 * whenever live inventory is returned; renders nothing (zero blank space) when
 * ECOSYSTEM_API_KEY is unset, offline, or unpopulated.
 */
export function EcosystemPlacements({ slug, locale, context }: EcosystemPlacementsProps) {
  const isHi = locale === 'hi';
  const cfg = getEcosystemConfig(slug);
  const safeContext = (context || slug).slice(0, 120);

  const productsFeed = usePlacementFeed(
    'tool-result-products',
    'product',
    cfg.topic,
    safeContext,
    cfg.productLimit,
    locale,
  );
  const consultsFeed = usePlacementFeed(
    'tool-result-consultations',
    'consultation',
    cfg.topic,
    safeContext,
    cfg.consultLimit,
    locale,
  );

  const rawProducts = (productsFeed.data?.items ?? []).filter((it) => safeHref(it.url));
  const rawConsults = (consultsFeed.data?.items ?? []).filter((it) => safeHref(it.url));

  if (rawProducts.length === 0 && rawConsults.length === 0) return null;

  const productItems: StoreProductItem[] = rawProducts.map((it) => {
    const p = formatMinorPrice(it.price, locale);
    return {
      id: it.id,
      name: it.title,
      reason: it.description,
      priceFormatted: p.formatted,
      oldPriceFormatted: p.oldFormatted,
      badge: it.badge,
      imageSrc: safeHref(it.image?.src) ?? undefined,
      imageAlt: it.image?.alt ?? it.title,
      href: safeHref(it.url)!,
    };
  });

  const consultItems: ConsultationRowItem[] = rawConsults.map((it) => {
    const p = formatMinorPrice(it.price, locale);
    return {
      id: it.id,
      name: it.title,
      description: it.description ?? '',
      duration: it.duration,
      mode: it.mode,
      priceFormatted: p.formatted || undefined,
      seePriceLabel: isHi ? 'शुल्क देखें' : 'See fee',
      badge: it.badge,
      imageSrc: safeHref(it.image?.src) ?? undefined,
      imageAlt: it.image?.alt ?? it.title,
      href: safeHref(it.url)!,
    };
  });

  const onStripClick = (
    feed: CatalogFeedResponse | null,
    placement: string,
    e: React.MouseEvent<HTMLDivElement>,
  ) => {
    const anchor = (e.target as HTMLElement).closest('a[href]') as HTMLAnchorElement | null;
    if (!anchor || !feed?.items?.length) return;
    const match = feed.items.find((it) => it.url === anchor.getAttribute('href'));
    if (!match) return;
    sendBeaconEvents(feed.site_id, locale, [
      { item_id: match.id, placement_id: feed.placement?.id ?? placement, event_type: 'click' },
    ]);
  };

  const productsBlock = productItems.length > 0 && (
    <div
      ref={productsFeed.containerRef}
      className="b1-no-print"
      onClick={(e) => onStripClick(productsFeed.data, 'tool-result-products', e)}
    >
      <CuratedStoreProducts
        eyebrow={isHi ? 'सुझावित सामग्री' : 'Curated Companion Items'}
        heading={productsFeed.data?.placement?.label ?? (isHi ? 'इस परिणाम से जुड़ी सामग्री' : 'Items Selected for This Reading')}
        subtitle={
          isHi
            ? 'आपके परिणाम के अनुसार चुने गए प्रामाणिक उत्पाद। खरीद पूरी तरह वैकल्पिक है।'
            : 'Authentic store items matched to your reading category. Every recommendation is completely optional.'
        }
        items={productItems}
        ctaLabel={productsFeed.data?.placement?.ctaText ?? (isHi ? 'उत्पाद देखें' : 'View item')}
        footerNote={
          isHi
            ? 'मूल्य और उपलब्धता सीधे store.vastucart.in से प्राप्त किए जाते हैं।'
            : 'Prices and availability are synced directly from store.vastucart.in.'
        }
      />
    </div>
  );

  const consultsBlock = consultItems.length > 0 && (
    <div
      ref={consultsFeed.containerRef}
      className="b1-no-print"
      onClick={(e) => onStripClick(consultsFeed.data, 'tool-result-consultations', e)}
    >
      <ConsultationsBanner
        heading={consultsFeed.data?.placement?.label ?? (isHi ? 'व्यक्तिगत परामर्श' : 'Speak With an Expert')}
        subtitle={
          isHi
            ? 'अपने परिणाम पर अनुभवी ज्योतिषी या वास्तु विशेषज्ञ से शांत, गोपनीय मार्गदर्शन प्राप्त करें।'
            : 'Receive calm, personal guidance on your reading from an experienced astrologer or Vastu specialist.'
        }
        items={consultItems}
        ctaLabel={consultsFeed.data?.placement?.ctaText ?? (isHi ? 'परामर्श बुक करें' : 'Book session')}
      />
    </div>
  );

  return (
    <div className="b1-no-print" data-ecosystem-slug={slug} data-ecosystem-order={cfg.order}>
      {cfg.order === 'consult-first' || cfg.order === 'consult-only' ? (
        <>
          {consultsBlock}
          {productsBlock}
        </>
      ) : (
        <>
          {productsBlock}
          {consultsBlock}
        </>
      )}
    </div>
  );
}
