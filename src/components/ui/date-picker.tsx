'use client';

import { useState, useRef, useEffect, useCallback, useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface DatePickerProps {
  label?: string;
  value: Date | null;
  onChange: (date: Date | null) => void;
  placeholder?: string;
  minYear?: number;
  maxYear?: number;
  locale?: 'en' | 'hi';
  required?: boolean;
  error?: string;
  className?: string;
}

const MONTH_NAMES = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  hi: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'],
};

const MONTH_NAMES_SHORT = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  hi: ['जन', 'फर', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुला', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'],
};

const DAY_NAMES = {
  en: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
  hi: ['र', 'सो', 'मं', 'बु', 'गु', 'शु', 'श'],
};

export function DatePicker({
  label,
  value,
  onChange,
  placeholder,
  minYear = 1900,
  maxYear = new Date().getFullYear(),
  locale = 'en',
  required,
  error,
  className,
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [viewDate, setViewDate] = useState(() => value || new Date(2000, 0, 1));
  const [viewMode, setViewMode] = useState<'days' | 'months' | 'years'>('days');
  const [popStyle, setPopStyle] = useState<React.CSSProperties>({});
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const inputId = label?.toLowerCase().replace(/\s+/g, '-') || 'date-picker';

  useEffect(() => {
    setMounted(true);
  }, []);

  const calculatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const padding = 12;
    const gap = 6;
    const popWidth = Math.min(318, vw - padding * 2);
    const spaceBelow = vh - rect.bottom - padding - gap;
    const spaceAbove = rect.top - padding - gap;
    const openBelow = spaceBelow >= 340 || spaceBelow >= spaceAbove;
    let left = rect.left;
    if (left + popWidth > vw - padding) left = vw - popWidth - padding;
    if (left < padding) left = padding;
    setPopStyle({
      position: 'fixed',
      top: openBelow ? rect.bottom + gap : undefined,
      bottom: !openBelow ? vh - rect.top + gap : undefined,
      left,
      width: popWidth,
      maxHeight: Math.max(240, Math.min(400, openBelow ? spaceBelow : spaceAbove)),
      overflowY: 'auto',
    });
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!isOpen) return;
    calculatePosition();
    const handle = () => requestAnimationFrame(calculatePosition);
    window.addEventListener('resize', handle);
    window.addEventListener('scroll', handle, true);
    return () => {
      window.removeEventListener('resize', handle);
      window.removeEventListener('scroll', handle, true);
    };
  }, [isOpen, calculatePosition]);

  useEffect(() => {
    if (!isOpen) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        containerRef.current && !containerRef.current.contains(target) &&
        popRef.current && !popRef.current.contains(target)
      ) {
        setIsOpen(false);
        setViewMode('days');
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setViewMode('days');
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const getDaysInMonth = useCallback((year: number, month: number) => new Date(year, month + 1, 0).getDate(), []);
  const getFirstDayOfMonth = useCallback((year: number, month: number) => new Date(year, month, 1).getDay(), []);

  const generateCalendarDays = useCallback(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const daysInPrevMonth = getDaysInMonth(year, month - 1);
    const days: Array<{ day: number; isCurrentMonth: boolean; date: Date }> = [];
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({ day: daysInPrevMonth - i, isCurrentMonth: false, date: new Date(year, month - 1, daysInPrevMonth - i) });
    }
    for (let day = 1; day <= daysInMonth; day++) {
      days.push({ day, isCurrentMonth: true, date: new Date(year, month, day) });
    }
    const remaining = 42 - days.length;
    for (let day = 1; day <= remaining; day++) {
      days.push({ day, isCurrentMonth: false, date: new Date(year, month + 1, day) });
    }
    return days;
  }, [viewDate, getDaysInMonth, getFirstDayOfMonth]);

  const generateYears = useCallback(() => {
    const years: number[] = [];
    for (let year = maxYear; year >= minYear; year--) years.push(year);
    return years;
  }, [minYear, maxYear]);

  const handleDaySelect = (date: Date) => {
    onChange(date);
    setIsOpen(false);
    setViewMode('days');
  };

  const formatDisplayValue = () => {
    if (!value) return '';
    return `${value.getDate()} ${MONTH_NAMES_SHORT[locale][value.getMonth()]} ${value.getFullYear()}`;
  };

  const isSelected = (date: Date) =>
    Boolean(value && date.getDate() === value.getDate() && date.getMonth() === value.getMonth() && date.getFullYear() === value.getFullYear());

  const isToday = (date: Date) => {
    const today = new Date();
    return date.getDate() === today.getDate() && date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear();
  };

  return (
    <div ref={containerRef} className={cn('vcbp-root', className)}>
      {label && (
        <label htmlFor={inputId} className="vcbp-label">
          <Calendar className="vcbp-label-icon" aria-hidden="true" />
          <span>{label}</span>
          {required && <span className="vcbp-req" aria-hidden="true">*</span>}
        </label>
      )}

      <button
        ref={triggerRef}
        type="button"
        id={inputId}
        onClick={() => {
          setIsOpen((prev) => !prev);
          if (!isOpen && value) setViewDate(value);
        }}
        className={cn('vcbp-trigger', isOpen && 'is-open', Boolean(value) && 'has-value')}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <span className={cn('vcbp-trigger-val', !value && 'is-empty')}>
          {value ? formatDisplayValue() : placeholder || (locale === 'en' ? 'Select date' : 'तिथि चुनें')}
        </span>
        <Calendar className="vcbp-chevron" aria-hidden="true" />
      </button>

      {error && (
        <p className="vcbp-error" role="alert">
          {error}
        </p>
      )}

      {isOpen && mounted
        ? createPortal(
            <div ref={popRef} className="vcdp-pop" style={popStyle} role="dialog" aria-label={locale === 'en' ? 'Date picker' : 'तिथि चयनकर्ता'}>
              <div className="vcdp-head">
                <button
                  type="button"
                  onClick={() =>
                    viewMode === 'days'
                      ? setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))
                      : setViewDate(new Date(viewDate.getFullYear() - 1, viewDate.getMonth(), 1))
                  }
                  className="vcdp-nav"
                  aria-label={locale === 'en' ? 'Previous' : 'पिछला'}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (viewMode === 'days') setViewMode('months');
                    else if (viewMode === 'months') setViewMode('years');
                  }}
                  className="vcdp-title"
                >
                  {viewMode === 'years'
                    ? `${minYear} – ${maxYear}`
                    : viewMode === 'months'
                    ? viewDate.getFullYear()
                    : `${MONTH_NAMES[locale][viewDate.getMonth()]} ${viewDate.getFullYear()}`}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    viewMode === 'days'
                      ? setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))
                      : setViewDate(new Date(viewDate.getFullYear() + 1, viewDate.getMonth(), 1))
                  }
                  className="vcdp-nav"
                  aria-label={locale === 'en' ? 'Next' : 'अगला'}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {viewMode === 'days' && (
                <>
                  <div className="vcdp-days-head">
                    {DAY_NAMES[locale].map((day) => (
                      <div key={day} className="vcdp-dow">{day}</div>
                    ))}
                  </div>
                  <div className="vcdp-grid">
                    {generateCalendarDays().map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleDaySelect(item.date)}
                        disabled={item.date.getFullYear() < minYear || item.date.getFullYear() > maxYear}
                        className={cn(
                          'vcdp-cell',
                          !item.isCurrentMonth && 'is-muted',
                          isToday(item.date) && 'is-today',
                          isSelected(item.date) && 'is-selected'
                        )}
                      >
                        {item.day}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {viewMode === 'months' && (
                <div className="vcdp-months">
                  {MONTH_NAMES_SHORT[locale].map((month, idx) => (
                    <button
                      key={month}
                      type="button"
                      onClick={() => {
                        setViewDate(new Date(viewDate.getFullYear(), idx, 1));
                        setViewMode('days');
                      }}
                      className={cn('vcdp-cell', viewDate.getMonth() === idx && 'is-selected')}
                    >
                      {month}
                    </button>
                  ))}
                </div>
              )}

              {viewMode === 'years' && (
                <div className="vcdp-years">
                  {generateYears().map((year) => (
                    <button
                      key={year}
                      type="button"
                      onClick={() => {
                        setViewDate(new Date(year, viewDate.getMonth(), 1));
                        setViewMode('months');
                      }}
                      className={cn('vcdp-cell', viewDate.getFullYear() === year && 'is-selected')}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              )}

              <div className="vcdp-foot">
                <button type="button" className="muted" onClick={() => { onChange(null); setIsOpen(false); }}>
                  {locale === 'en' ? 'Clear' : 'हटाएं'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const today = new Date();
                    if (today.getFullYear() <= maxYear && today.getFullYear() >= minYear) handleDaySelect(today);
                  }}
                >
                  {locale === 'en' ? 'Today' : 'आज'}
                </button>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
