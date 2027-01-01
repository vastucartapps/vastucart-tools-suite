import React from 'react';

export function LotusFlourish({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={Math.round(size * 0.65)} viewBox="0 0 40 26" fill="none" className={className} aria-hidden="true">
      <path d="M20 3C22.8 7.5 23.6 12.2 20 17.5C16.4 12.2 17.2 7.5 20 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M20 17.5C14.8 14.5 11.2 11 9.5 6.8C13.6 8 17.1 11.5 20 17.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M20 17.5C25.2 14.5 28.8 11 30.5 6.8C26.4 8 22.9 11.5 20 17.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M20 17.5C12.5 18 6.5 16.4 3 13C6.8 19 13 21 20 21C27 21 33.2 19 37 13C33.5 16.4 27.5 18 20 17.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="20" cy="23.5" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function SectionOrnament() {
  return (
    <div className="ts-orn-row" aria-hidden="true">
      <span className="ts-orn-line" />
      <LotusFlourish size={32} />
      <span className="ts-orn-line ts-orn-line--r" />
    </div>
  );
}

/** Scalloped Heritage Gold Seal Background for FAQ numbers, Rating icons & Share modes */
export function ScallopBadgeBg({ filled = true }: { filled?: boolean }) {
  return (
    <svg className="ts-scallop-bg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M24 3C26.8 3 28.2 5.4 30.8 6.4C33.4 7.4 36.1 6.3 38.1 8.3C40.1 10.3 39 13 40 15.6C41 18.2 43.4 19.6 43.4 22.4C43.4 25.2 41 26.6 40 29.2C39 31.8 40.1 34.5 38.1 36.5C36.1 38.5 33.4 37.4 30.8 38.4C28.2 39.4 26.8 41.8 24 41.8C21.2 41.8 19.8 39.4 17.2 38.4C14.6 37.4 11.9 38.5 9.9 36.5C7.9 34.5 9 31.8 8 29.2C7 26.6 4.6 25.2 4.6 22.4C4.6 19.6 7 18.2 8 15.6C9 13 7.9 10.3 9.9 8.3C11.9 6.3 14.6 7.4 17.2 6.4C19.8 5.4 21.2 3 24 3Z"
        fill={filled ? '#efe3cb' : '#fcfaf5'}
        stroke="#b08d57"
        strokeWidth="1.4"
      />
    </svg>
  );
}

/** True Sculptural Ogee Dark Oxblood Medallion Frame (Rating Seal & Core Number 03) */
export function OgeeOxbloodSealBg() {
  return (
    <svg className="ts-ogee-bg" viewBox="0 0 220 190" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="tsOgeeFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5a2328" />
          <stop offset="55%" stopColor="#432326" />
          <stop offset="100%" stopColor="#261214" />
        </linearGradient>
      </defs>
      <path
        d="M110 6C132 24 166 22 184 44C202 66 212 76 212 95C212 114 202 124 184 146C166 168 132 166 110 184C88 166 54 168 36 146C18 124 8 114 8 95C8 76 18 66 36 44C54 22 88 24 110 6Z"
        fill="url(#tsOgeeFill)"
        stroke="#d7bd91"
        strokeWidth="2.4"
      />
      <path
        d="M110 14C130 30 162 28 178 48C194 68 204 78 204 95C204 112 194 122 178 142C162 162 130 160 110 176C90 160 58 162 42 142C26 122 16 112 16 95C16 78 26 68 42 48C58 28 90 30 110 14Z"
        fill="none"
        stroke="#b08d57"
        strokeWidth="1"
        opacity="0.7"
      />
    </svg>
  );
}

export function ScalesGlyph({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v18M5 7h14M5 7l-3 7h6l-3-7zM19 7l-3 7h6l-3-7zM8 21h8" />
    </svg>
  );
}

export function BookQuillGlyph({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 5h7a3 3 0 0 1 3 3v12a2.5 2.5 0 0 0-2.5-2.5H2zM22 5h-7a3 3 0 0 0-3 3v12a2.5 2.5 0 0 1 2.5-2.5H22z" />
    </svg>
  );
}

export function ClockGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function VideoGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="6" width="14" height="12" rx="2" />
      <path d="M16 10l6-3v10l-6-3z" />
    </svg>
  );
}

export function HeadsetGlyph({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 13a8 8 0 0 1 16 0" />
      <rect x="3" y="13" width="4" height="6" rx="1.5" />
      <rect x="17" y="13" width="4" height="6" rx="1.5" />
      <path d="M19 19a4 4 0 0 1-4 3h-2" />
    </svg>
  );
}

export function WhatsAppGlyph({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20l1.1-5.2A8.5 8.5 0 1 1 21 11.5z" />
      <path d="M9.5 9c.5 1.5 2 3 3.5 3.5l1.2-1 1.5.8-.5 1.5c-1.8.2-4.8-2.2-5.7-4l1-1.3z" />
    </svg>
  );
}

export function FacebookGlyph({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2c0-.6.4-1 1-1z" />
    </svg>
  );
}

export function PinterestGlyph({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3a9 9 0 0 0-3.3 17.4c-.1-.7-.2-1.8 0-2.6l1.3-5.4s-.3-.7-.3-1.6c0-1.5.9-2.6 2-2.6.9 0 1.3.7 1.3 1.5 0 .9-.6 2.3-.9 3.6-.3 1.1.5 2 1.6 2 1.9 0 3.3-2 3.3-4.9 0-2.6-1.9-4.4-4.5-4.4-3.1 0-4.9 2.3-4.9 4.7 0 .9.4 1.9.8 2.4.1.1.1.2.1.3l-.3 1.2c-.1.2-.2.2-.4.1-1.3-.6-2.1-2.5-2.1-4.1 0-3.3 2.4-6.4 7-6.4 3.7 0 6.5 2.6 6.5 6.1 0 3.6-2.3 6.6-5.5 6.6-1.1 0-2.1-.6-2.4-1.2l-.7 2.5c-.2.9-.9 2-1.3 2.7A9 9 0 1 0 12 3z" />
    </svg>
  );
}

export function LinkGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5" />
      <path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5" />
    </svg>
  );
}

export function ShareNodesGlyph({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
    </svg>
  );
}
