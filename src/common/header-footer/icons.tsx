import React from 'react';
import type { EcosystemIcon, FooterColumnIcon, SocialNetwork } from './site-config.schema';

interface IconProps {
  className?: string;
  size?: number;
  strokeWidth?: number;
}

/* ============================================================================
   Ornamental Heritage Marks (Inline SVG — Heritage Noir Gold via currentColor)
   ============================================================================ */

export const LotusDividerMark: React.FC<IconProps> = ({ className, size = 38 }) => (
  <svg
    width={size}
    height={Math.round(size * 0.62)}
    viewBox="0 0 84 52"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <g stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      {/* Central tall sacred petal with inner rib */}
      <path d="M42 5 C36.5 15 35.5 27 42 39 C48.5 27 47.5 15 42 5 Z" />
      <path d="M42 13 C40.2 21 40.2 29 42 36" strokeWidth="1.15" opacity="0.6" />
      {/* Inner pair */}
      <path d="M42 39 C33.5 31 29.5 21 31.5 11.5 C36.5 16 40 26 42 39 Z" />
      <path d="M42 39 C50.5 31 54.5 21 52.5 11.5 C47.5 16 44 26 42 39 Z" />
      {/* Mid sweeping pair */}
      <path d="M42 40.5 C29.5 36.5 20.5 28 16.5 18 C25 19.5 33.5 26 40.5 39" />
      <path d="M42 40.5 C54.5 36.5 63.5 28 67.5 18 C59 19.5 50.5 26 43.5 39" />
      {/* Outer cradling petals */}
      <path d="M42 42 C25.5 41.5 13 36.5 6.5 28.5 C16.5 27.5 27.5 32 37.5 40.5" />
      <path d="M42 42 C58.5 41.5 71 36.5 77.5 28.5 C67.5 27.5 56.5 32 46.5 40.5" />
      {/* Subtle lower calyx arc & jewel seed dot */}
      <path d="M25 45.5 C34 47.5 50 47.5 59 45.5" strokeWidth="1.3" opacity="0.7" />
      <circle cx="42" cy="43.5" r="1.4" fill="currentColor" stroke="none" opacity="0.85" />
    </g>
  </svg>
);

export const GoldArrowRule: React.FC<{ direction: 'left' | 'right'; className?: string }> = ({
  direction,
  className,
}) => (
  <span
    aria-hidden="true"
    className={className}
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      flex: '1 1 0%',
      maxWidth: '220px',
      color: 'var(--vc-antique-gold)',
    }}
  >
    {direction === 'left' ? (
      <>
        <span
          style={{
            flex: 1,
            height: '1px',
            background: 'linear-gradient(90deg, transparent 0%, var(--vc-champagne) 70%, var(--vc-antique-gold) 100%)',
          }}
        />
        <span
          style={{
            width: '5px',
            height: '5px',
            border: '1px solid var(--vc-antique-gold)',
            transform: 'rotate(45deg)',
            marginLeft: '4px',
            flexShrink: 0,
          }}
        />
      </>
    ) : (
      <>
        <span
          style={{
            width: '5px',
            height: '5px',
            border: '1px solid var(--vc-antique-gold)',
            transform: 'rotate(45deg)',
            marginRight: '4px',
            flexShrink: 0,
          }}
        />
        <span
          style={{
            flex: 1,
            height: '1px',
            background: 'linear-gradient(90deg, var(--vc-antique-gold) 0%, var(--vc-champagne) 30%, transparent 100%)',
          }}
        />
      </>
    )}
  </span>
);

export const CornerFiligree: React.FC<{ side: 'left' | 'right'; className?: string }> = ({ side, className }) => (
  <svg
    width="56"
    height="40"
    viewBox="0 0 56 40"
    fill="none"
    aria-hidden="true"
    className={className}
    style={{
      transform: side === 'right' ? 'scaleX(-1)' : undefined,
      pointerEvents: 'none',
    }}
  >
    <g stroke="currentColor" strokeWidth="0.9" opacity="0.45">
      <path d="M0 0 C18 2 32 14 38 40" />
      <path d="M0 8 C14 10 24 20 29 40" />
      <path d="M0 16 C10 18 16 26 20 40" />
      <path d="M4 4 C14 6 20 12 22 20" strokeDasharray="2 2" />
      <circle cx="14" cy="14" r="3" />
      <path d="M22 6 C28 10 34 10 40 6" />
      <circle cx="42" cy="8" r="1.5" fill="currentColor" />
    </g>
  </svg>
);

export const OgeeEcoCardFrame: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 140 112"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="vcEcoBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fdfaf3" />
        <stop offset="100%" stopColor="#f5ecdd" />
      </linearGradient>
    </defs>
    {/* Scalloped ogee arch outer card */}
    <path
      d="M70 3 C57 3 50 11 39 11 L16 11 C8 11 4 17 4 24 L4 88 C4 95 8 101 16 101 L39 101 C50 101 57 109 70 109 C83 109 90 101 101 101 L124 101 C132 101 136 95 136 88 L136 24 C136 17 132 11 124 11 L101 11 C90 11 83 3 70 3 Z"
      fill="url(#vcEcoBg)"
      stroke="#b08d57"
      strokeOpacity="0.45"
      strokeWidth="1.2"
    />
    {/* Fine inner frame */}
    <path
      d="M70 7 C59 7 52 14.5 41 14.5 L18 14.5 C11.5 14.5 8 19 8 25 L8 87 C8 93 11.5 97.5 18 97.5 L41 97.5 C52 97.5 59 105 70 105 C81 105 88 97.5 99 97.5 L122 97.5 C128.5 97.5 132 93 132 87 L132 25 C132 19 128.5 14.5 122 14.5 L99 14.5 C88 14.5 81 7 70 7 Z"
      fill="none"
      stroke="#d7bd91"
      strokeOpacity="0.5"
      strokeWidth="0.8"
    />
  </svg>
);

export const CardBottomFlourish: React.FC<{ className?: string }> = ({ className }) => (
  <svg width="70" height="12" viewBox="0 0 80 14" fill="none" aria-hidden="true" className={className}>
    <path d="M3 7 H28 M52 7 H77" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
    <circle cx="28" cy="7" r="1.2" fill="currentColor" opacity="0.6" />
    <circle cx="52" cy="7" r="1.2" fill="currentColor" opacity="0.6" />
    <path d="M32 7 C36 3.5 39 3.5 40 7 C41 3.5 44 3.5 48 7 C44 10.5 41 10.5 40 7 C39 10.5 36 10.5 32 7Z" stroke="currentColor" strokeWidth="1" fill="none" />
    <circle cx="40" cy="7" r="1.1" fill="currentColor" />
  </svg>
);

/* ============================================================================
   UI & Utility Icons (Inline SVG — zero lucide 1.x breaking risk)
   ============================================================================ */

export const MegaphoneIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="m3 11 18-5v12L3 13v-2Z" />
    <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
  </svg>
);

export const PhoneIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export const MailIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export const MapPinIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const UserIcon: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
  </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <circle cx="11" cy="11" r="7.5" />
    <path d="m20.5 20.5-4.35-4.35" />
  </svg>
);

export const HeartIcon: React.FC<IconProps> = ({ size = 19, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

export const CartIcon: React.FC<IconProps> = ({ size = 19, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <circle cx="8" cy="21" r="1" />
    <circle cx="19" cy="21" r="1" />
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
  </svg>
);

export const CalendarIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <rect x="3" y="4" width="18" height="17" rx="2" />
    <path d="M16 2v4M8 2v4M3 9h18M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01" />
  </svg>
);

export const HomeIcon: React.FC<IconProps> = ({ size = 19, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 3.2 3.2 10.6c-.4.3-.2 1 .4 1H5v8.2c0 .6.4 1 1 1h4.2v-5.5h3.6v5.5H18c.6 0 1-.4 1-1v-8.2h1.4c.6 0 .8-.7.4-1L12 3.2z" />
  </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const ChevronRightIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export const MenuIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true" className={className}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true" className={className}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const ArrowRightIcon: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);

/* ============================================================================
   Footer Column Icons
   ============================================================================ */

export const FooterColumnGlyph: React.FC<{ icon: FooterColumnIcon; size?: number }> = ({ icon, size = 28 }) => {
  switch (icon) {
    case 'calendar':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="6.5" width="20" height="17" rx="3" />
          <path d="M9.5 4v4.5M18.5 4v4.5M4 11.5h20" />
          <rect x="7.8" y="14.6" width="2.4" height="2.4" rx="0.5" fill="currentColor" stroke="none" />
          <rect x="12.8" y="14.6" width="2.4" height="2.4" rx="0.5" fill="currentColor" stroke="none" />
          <rect x="17.8" y="14.6" width="2.4" height="2.4" rx="0.5" fill="currentColor" stroke="none" />
          <rect x="7.8" y="18.6" width="2.4" height="2.4" rx="0.5" fill="currentColor" stroke="none" />
          <rect x="12.8" y="18.6" width="2.4" height="2.4" rx="0.5" fill="currentColor" stroke="none" />
          <rect x="17.8" y="18.6" width="2.4" height="2.4" rx="0.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'compass':
      /* Bold open-air compass needle + cardinal ticks (the outer gold ring IS the bezel — no circle-in-circle!) */
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 3.2v2.2M14 22.6v2.2M3.2 14h2.2M22.6 14h2.2" opacity="0.72" />
          <path d="M19.8 8.2 16 16l-7.8 3.8L12 12l7.8-3.8Z" />
          <path d="M19.8 8.2 12 12l4 4 3.8-7.8Z" fill="currentColor" fillOpacity="0.32" stroke="none" />
          <circle cx="14" cy="14" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'headset':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5.5 15v-1a8.5 8.5 0 0 1 17 0v1" />
          <rect x="4.5" y="14" width="4.2" height="6.8" rx="2.1" fill="currentColor" fillOpacity="0.16" />
          <rect x="19.3" y="14" width="4.2" height="6.8" rx="2.1" fill="currentColor" fillOpacity="0.16" />
          <path d="M21.4 20.8c0 2.3-2.2 3.7-5.6 3.7h-1.6" />
          <circle cx="13.5" cy="24.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'lotus':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 5.2c-2.6 3.8-3 8.8 0 14.3 3-5.5 2.6-10.5 0-14.3Z" fill="currentColor" fillOpacity="0.14" />
          <path d="M14 19.5c-3.9-2.2-6-6.2-5.7-10.6 3.1 1.8 5 5.8 5.7 10.6Z" />
          <path d="M14 19.5c3.9-2.2 6-6.2 5.7-10.6-3.1 1.8-5 5.8-5.7 10.6Z" />
          <path d="M14 20.4c-5.2-.6-8.9-3.4-10.9-7.6 4 .5 7.6 3.1 9.8 7" />
          <path d="M14 20.4c5.2-.6 8.9-3.4 10.9-7.6-4 .5-7.6 3.1-9.8 7" />
          <path d="M7.8 22.8c3.8 1.2 8.6 1.2 12.4 0" strokeWidth="1.5" />
        </svg>
      );
    case 'book':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3.5 7.2a2.4 2.4 0 0 1 2.4-2.4H11a3 3 0 0 1 3 3v14.8a2.5 2.5 0 0 0-2.5-2.2H5.9a2.4 2.4 0 0 0-2.4 2.2V7.2Z" />
          <path d="M24.5 7.2a2.4 2.4 0 0 0-2.4-2.4H17a3 3 0 0 0-3 3v14.8a2.5 2.5 0 0 1 2.5-2.2h5.6a2.4 2.4 0 0 1 2.4 2.2V7.2Z" />
          <path d="M7 10h3.5M7 13.5h3.5M17.5 10H21M17.5 13.5H21" opacity="0.72" />
        </svg>
      );
    case 'clock':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 3.4v2M14 22.6v2M3.4 14h2M22.6 14h2" opacity="0.7" />
          <circle cx="14" cy="14" r="9.4" />
          <path d="M14 8.5V14l4.2 2.4" />
          <circle cx="14" cy="14" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'layers':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m14 4.5 10 5-10 5-10-5 10-5Z" fill="currentColor" fillOpacity="0.14" />
          <path d="m4 14.2 10 5 10-5" />
          <path d="m4 19 10 5 10-5" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m14 3.8 2.9 6.6L23.6 14l-6.7 3.6L14 24.2l-2.9-6.6L4.4 14l6.7-3.6L14 3.8Z" fill="currentColor" fillOpacity="0.14" />
        </svg>
      );
  }
};

/* ============================================================================
   Ecosystem Card Icons (9 matching heritage line-art glyphs)
   ============================================================================ */

export const EcosystemGlyph: React.FC<{ icon: EcosystemIcon; size?: number }> = ({ icon, size = 28 }) => {
  switch (icon) {
    case 'lotus':
      return <LotusDividerMark size={size + 8} />;
    case 'book':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2V6Z" />
          <path d="M22 6a2 2 0 0 0-2-2h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2V6Z" />
          <path d="M6 8h2M6 11h2M16 8h2M16 11h2" opacity="0.7" />
        </svg>
      );
    case 'calendar':
      return <CalendarIcon size={size} />;
    case 'moon-star':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 14.5A7 7 0 0 1 9.5 6a7 7 0 0 1 .4-2.3A8 8 0 1 0 20.3 14.1a7 7 0 0 1-2.3.4Z" />
          <path d="m17 5 .8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8L17 5Z" />
        </svg>
      );
    case 'pen-line':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
          <path d="M8 9h4M8 13h3M8 17h5" opacity="0.7" />
          <path d="m18.5 3.5 2 2L14 12l-3 1 1-3 6.5-6.5Z" />
        </svg>
      );
    case 'bag':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 8h12l1.2 12a1.5 1.5 0 0 1-1.5 1.6H6.3A1.5 1.5 0 0 1 4.8 20L6 8Z" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        </svg>
      );
    case 'kundali':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="1" />
          <path d="M3 3l18 18M21 3 3 21M12 3l9 9-9 9-9-9 9-9Z" />
        </svg>
      );
    case 'users':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="3" />
          <circle cx="16.5" cy="9" r="2.6" />
          <path d="M3 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M14.5 19c0-2.5 1.8-4.2 4.2-4.2 1.2 0 2 .3 2.8 1" />
        </svg>
      );
    case 'rings':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="9" cy="14" r="5" />
          <circle cx="15" cy="14" r="5" />
          <path d="M9 6.5 10.5 8 9 9.5 7.5 8 9 6.5Z" />
        </svg>
      );
    default:
      return <LotusDividerMark size={size + 6} />;
  }
};

/* ============================================================================
   Social Icons (Inline SVG — safe on lucide-react 1.x)
   ============================================================================ */

export const SocialGlyph: React.FC<{ network: SocialNetwork; size?: number }> = ({ network, size = 15 }) => {
  switch (network) {
    case 'youtube':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.28 5 12 5 12 5s-6.28 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.72 19 12 19 12 19s6.28 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'facebook':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 9h3V5.5h-3c-2.5 0-4 1.5-4 4V12H7.5v3.5H10V22h3.5v-6.5h3l.5-3.5h-3.5V10c0-.6.4-1 1-1Z" />
        </svg>
      );
    case 'pinterest':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.2 2C6.8 2 4 5.8 4 9.1c0 1.9.8 3.6 2.3 4.2.2.1.4 0 .5-.2l.3-1.2c.1-.2 0-.3-.1-.5-.5-.6-.8-1.4-.8-2.3 0-2.9 2.2-5.6 5.8-5.6 3.2 0 4.9 1.9 4.9 4.5 0 3.4-1.5 6.3-3.7 6.3-1.2 0-2.2-1-1.9-2.3.4-1.5 1.1-3.1 1.1-4.2 0-1-.5-1.8-1.6-1.8-1.3 0-2.3 1.3-2.3 3.1 0 1.1.4 1.9.4 1.9l-1.5 6.3c-.4 1.9-.1 4.2 0 4.4 0 .1.2.2.3.1.1-.2 1.8-2.2 2.4-4.2l.8-3.1c.4.8 1.6 1.5 2.9 1.5 3.8 0 6.4-3.5 6.4-8.1C20.2 5.3 16.9 2 12.2 2Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.9 8.5H3.6V20h3.3V8.5ZM5.25 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13.4c0-3.4-1.8-5-4.3-5-2 0-2.9 1.1-3.4 1.9V8.5H9.4V20h3.3v-6.1c0-1.6.3-3.1 2.2-3.1s1.9 1.8 1.9 3.2V20h3.6v-6.6Z" />
        </svg>
      );
    case 'x':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.9 3H22l-6.8 7.8L23 21h-6.2l-4.9-6.4L6.3 21H3.2l7.3-8.3L2.8 3h6.4l4.4 5.8L18.9 3Zm-1.1 16.2h1.7L8.2 4.7H6.4l11.4 14.5Z" />
        </svg>
      );
    case 'threads':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17.6 10.6c-.4-3.7-2.4-6.1-5.8-6.1-3.8 0-6.5 2.9-6.5 7.5s2.7 7.5 6.8 7.5c2.8 0 4.8-1 6-3" />
          <path d="M9.6 11.4c0-1.9 1.3-3 3-3 2 0 3.1 1.4 3.1 3.7 0 2.7-1.4 4.2-3.5 4.2-1.8 0-3-1-3-2.5 0-1.6 1.4-2.6 3.5-2.6 2.7 0 5.1 1.1 5.1 3.8" />
        </svg>
      );
  }
};
