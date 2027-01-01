'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Link } from '@/i18n/navigation';

export interface DirectoryToolItem {
  slug: string;
  category: 'numerology' | 'astrology' | 'vastu' | 'muhurat';
  categoryLabel: string;
  title: string;
  description: string;
  inputLabel: string;
  imageSrc: string;
  featured?: boolean;
}

interface Props {
  locale: 'en' | 'hi';
  tools: DirectoryToolItem[];
  showCategoryFilters?: boolean;
  initialCategory?: string;
}

export function ToolsDirectoryGrid({ locale, tools, showCategoryFilters = true, initialCategory = 'all' }: Props) {
  const isHi = locale === 'hi';
  const searchParams = useSearchParams();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState(initialCategory);

  useEffect(() => {
    const q = searchParams?.get('q');
    if (q) setQuery(q);
  }, [searchParams]);

  const cats = [
    { id: 'all', en: 'All Tools', hi: 'सभी टूल्स' },
    { id: 'astrology', en: 'Astrology', hi: 'ज्योतिष' },
    { id: 'numerology', en: 'Numerology', hi: 'अंकशास्त्र' },
    { id: 'vastu', en: 'Vastu', hi: 'वास्तु' },
    { id: 'muhurat', en: 'Muhurat', hi: 'मुहूर्त' },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((t) => {
      if (cat !== 'all' && t.category !== cat) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q) ||
        t.slug.includes(q)
      );
    });
  }, [tools, query, cat]);

  return (
    <div>
      <div className="hn-toolbar">
        <div className="hn-search-wrap">
          <svg className="hn-search-ico" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="hn-search-input"
            placeholder={isHi ? 'टूल खोजें (कुंडली, मूलांक, वास्तु)…' : 'Search tools (Kundli, Life Path, Vastu)…'}
            aria-label={isHi ? 'टूल खोजें' : 'Search tools'}
          />
        </div>

        {showCategoryFilters && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {cats.map((c) => {
              const count = c.id === 'all' ? tools.length : tools.filter((t) => t.category === c.id).length;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCat(c.id)}
                  className={`b1-pill ${cat === c.id ? 'active' : ''}`}
                  aria-pressed={cat === c.id}
                >
                  <span>{isHi ? c.hi : c.en}</span>
                  <span style={{ opacity: 0.72, fontSize: 11.5 }}>{count}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '42px 20px', background: '#fbf5e8', borderRadius: 14, border: '1px solid rgba(176,141,87,0.44)' }}>
          <p style={{ margin: '0 0 14px', fontSize: 14.5, color: '#4c392e' }}>
            {isHi ? 'इस खोज से मेल खाने वाला कोई टूल नहीं मिला।' : 'No live calculators matched your search.'}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
            <button type="button" onClick={() => { setQuery(''); setCat('all'); }} className="hn-btn-parch">{isHi ? 'सभी दिखाएँ' : 'Show All Tools'}</button>
            <Link href="/request-tool" className="hn-btn-ox">{isHi ? 'नया टूल सुझाएँ →' : 'Request a New Tool →'}</Link>
          </div>
        </div>
      ) : (
        <div className="hn-tool-grid">
          {filtered.map((t) => (
            <Link
              key={t.slug}
              href={`/tools/${t.slug}`}
              className={`hn-tool-card${t.featured ? ' hn-tool-card--obsidian' : ''}`}
            >
              <div className="hn-tool-media">
                <img src={t.imageSrc} alt={t.title} loading="eager" decoding="async" />
                <span className="hn-tool-cat-pill">{t.categoryLabel}</span>
              </div>
              <div className="hn-tool-body">
                <h3 className="hn-tool-title">{t.title}</h3>
                <p className="hn-tool-desc">{t.description}</p>
                <div className="hn-tool-foot">
                  <span className="hn-tool-meta">{t.inputLabel}</span>
                  <span className="hn-tool-cta">{isHi ? 'टूल खोलें →' : 'Open Tool →'}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
