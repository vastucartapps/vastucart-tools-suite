'use client';

import { useState, useRef, useEffect, useCallback, useMemo, useLayoutEffect, useId } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils/cn';
import { ChevronDown, Calendar, Search, X } from 'lucide-react';

// Use useLayoutEffect on client, useEffect on server
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// Month names in both languages
const MONTH_NAMES = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  hi: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'],
};

const MONTH_NAMES_SHORT = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  hi: ['जन', 'फर', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुला', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'],
};

interface BirthDatePickerProps {
  label?: string;
  value: Date | null;
  onChange: (date: Date | null) => void;
  minYear?: number;
  maxYear?: number;
  locale?: 'en' | 'hi';
  required?: boolean;
  error?: string;
  className?: string;
}

interface DropdownSelectProps {
  items: Array<{ value: number | string; label: string }>;
  selectedValue: number | string | null;
  onSelect: (value: number | string) => void;
  fieldLabel: string;
  emptyHint: string;
  displayValue: string;
  searchPlaceholder: string;
  locale: 'en' | 'hi';
  kind: 'day' | 'month' | 'year';
}

function DropdownSelect({
  items,
  selectedValue,
  onSelect,
  fieldLabel,
  emptyHint,
  displayValue,
  searchPlaceholder,
  locale,
  kind,
}: DropdownSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownStyle, setDropdownStyle] = useState<React.CSSProperties>({});
  const [mounted, setMounted] = useState(false);
  const listboxId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return items;
    const query = searchQuery.toLowerCase();
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(query) ||
        item.value.toString().includes(query)
    );
  }, [items, searchQuery]);

  // Calculate fixed portal position clamped strictly inside viewport (zero cropping!)
  const calculatePosition = useCallback(() => {
    if (!triggerRef.current) return;

    const rect = triggerRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;
    const padding = 12;
    const gap = 6;
    const desiredHeight = Math.min(286, viewportHeight - padding * 2);
    const minWidth = viewportWidth < 460 ? 200 : 196;
    const dropdownWidth = Math.min(
      Math.max(minWidth, rect.width),
      viewportWidth - padding * 2
    );

    const spaceBelow = viewportHeight - rect.bottom - padding - gap;
    const spaceAbove = rect.top - padding - gap;
    const openBelow = spaceBelow >= 210 || spaceBelow >= spaceAbove;
    const availHeight = Math.max(150, Math.min(desiredHeight, openBelow ? spaceBelow : spaceAbove));

    let left = rect.left;
    if (left + dropdownWidth > viewportWidth - padding) {
      left = viewportWidth - dropdownWidth - padding;
    }
    if (left < padding) left = padding;

    setDropdownStyle({
      position: 'fixed',
      top: openBelow ? rect.bottom + gap : undefined,
      bottom: !openBelow ? viewportHeight - rect.top + gap : undefined,
      left,
      width: dropdownWidth,
      maxWidth: viewportWidth - padding * 2,
      maxHeight: availHeight,
    });
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!isOpen) return;
    calculatePosition();

    const handleReposition = () => {
      requestAnimationFrame(calculatePosition);
    };

    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);
    return () => {
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [isOpen, calculatePosition]);

  // Close on outside click or Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        containerRef.current && !containerRef.current.contains(target) &&
        dropdownRef.current && !dropdownRef.current.contains(target)
      ) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setSearchQuery('');
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Auto-focus search on desktop only so mobile keyboards don't slam open unexpectedly
  useEffect(() => {
    if (isOpen && inputRef.current && typeof window !== 'undefined' && window.innerWidth >= 768) {
      inputRef.current.focus({ preventScroll: true });
    }
  }, [isOpen]);

  // Scroll selected item into view
  useEffect(() => {
    if (isOpen && selectedRef.current && listRef.current) {
      const container = listRef.current;
      const selected = selectedRef.current;
      container.scrollTop = selected.offsetTop - container.clientHeight / 2 + selected.clientHeight / 2;
    }
  }, [isOpen, selectedValue]);

  const handleSelect = (value: number | string) => {
    onSelect(value);
    setIsOpen(false);
    setSearchQuery('');
    triggerRef.current?.focus();
  };

  const dropdownContent =
    isOpen && mounted
      ? createPortal(
          <div
            ref={dropdownRef}
            className={cn('vcbp-popover', `vcbp-popover--${kind}`)}
            style={dropdownStyle}
            role="dialog"
            aria-label={fieldLabel}
          >
            <div className="vcbp-search-wrap">
              <Search className="vcbp-search-icon" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                inputMode={kind === 'month' ? 'text' : 'numeric'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="vcbp-search-input"
              />
            </div>

            <div
              ref={listRef}
              id={listboxId}
              role="listbox"
              aria-label={fieldLabel}
              className="vcbp-list"
            >
              {filteredItems.length === 0 ? (
                <div className="vcbp-empty">
                  {locale === 'en' ? 'No matches' : 'कोई मिलान नहीं'}
                </div>
              ) : (
                filteredItems.map((item) => {
                  const isSelected = selectedValue === item.value;
                  return (
                    <button
                      key={item.value}
                      ref={isSelected ? selectedRef : null}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelect(item.value)}
                      className={cn('vcbp-option', isSelected && 'is-selected')}
                    >
                      {item.label}
                    </button>
                  );
                })
              )}
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div ref={containerRef} className={cn('vcbp-field', `vcbp-field--${kind}`)}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn('vcbp-trigger', isOpen && 'is-open', selectedValue !== null && 'has-value')}
      >
        <span className="vcbp-trigger-copy">
          <span className="vcbp-trigger-kicker">{fieldLabel}</span>
          <span className={cn('vcbp-trigger-val', selectedValue === null && 'is-empty')}>
            {displayValue || emptyHint}
          </span>
        </span>
        <ChevronDown className={cn('vcbp-chevron', isOpen && 'is-open')} aria-hidden="true" />
      </button>

      {dropdownContent}
    </div>
  );
}

export function BirthDatePicker({
  label,
  value,
  onChange,
  minYear = 1900,
  maxYear = new Date().getFullYear(),
  locale = 'en',
  required,
  error,
  className,
}: BirthDatePickerProps) {
  const selectedDay = value ? value.getDate() : null;
  const selectedMonth = value ? value.getMonth() : null;
  const selectedYear = value ? value.getFullYear() : null;

  const days = useMemo(() => {
    const daysInMonth =
      selectedMonth !== null && selectedYear !== null
        ? new Date(selectedYear, selectedMonth + 1, 0).getDate()
        : 31;
    return Array.from({ length: daysInMonth }, (_, i) => ({
      value: i + 1,
      label: (i + 1).toString().padStart(2, '0'),
    }));
  }, [selectedMonth, selectedYear]);

  const months = useMemo(() => {
    return MONTH_NAMES[locale].map((name, index) => ({
      value: index,
      label: name,
    }));
  }, [locale]);

  const years = useMemo(() => {
    const yearList: Array<{ value: number; label: string }> = [];
    for (let year = maxYear; year >= minYear; year--) {
      yearList.push({ value: year, label: year.toString() });
    }
    return yearList;
  }, [minYear, maxYear]);

  const handleDaySelect = useCallback(
    (day: number | string) => {
      const newDay = typeof day === 'string' ? parseInt(day, 10) : day;
      const currentMonth = selectedMonth ?? 0;
      const currentYear = selectedYear ?? 2000;
      const maxDay = new Date(currentYear, currentMonth + 1, 0).getDate();
      onChange(new Date(currentYear, currentMonth, Math.min(newDay, maxDay)));
    },
    [selectedMonth, selectedYear, onChange]
  );

  const handleMonthSelect = useCallback(
    (month: number | string) => {
      const newMonth = typeof month === 'string' ? parseInt(month, 10) : month;
      const currentDay = selectedDay ?? 1;
      const currentYear = selectedYear ?? 2000;
      const maxDay = new Date(currentYear, newMonth + 1, 0).getDate();
      onChange(new Date(currentYear, newMonth, Math.min(currentDay, maxDay)));
    },
    [selectedDay, selectedYear, onChange]
  );

  const handleYearSelect = useCallback(
    (year: number | string) => {
      const newYear = typeof year === 'string' ? parseInt(year, 10) : year;
      const currentDay = selectedDay ?? 1;
      const currentMonth = selectedMonth ?? 0;
      const maxDay = new Date(newYear, currentMonth + 1, 0).getDate();
      onChange(new Date(newYear, currentMonth, Math.min(currentDay, maxDay)));
    },
    [selectedDay, selectedMonth, onChange]
  );

  const labels = {
    day: locale === 'en' ? 'Day' : 'दिन',
    month: locale === 'en' ? 'Month' : 'महीना',
    year: locale === 'en' ? 'Year' : 'वर्ष',
    emptyDay: locale === 'en' ? 'DD' : 'दिन',
    emptyMonth: locale === 'en' ? 'MMM' : 'माह',
    emptyYear: locale === 'en' ? 'YYYY' : 'वर्ष',
    searchDay: locale === 'en' ? 'Type day…' : 'दिन लिखें…',
    searchMonth: locale === 'en' ? 'Type month…' : 'महीना लिखें…',
    searchYear: locale === 'en' ? 'Type year…' : 'वर्ष लिखें…',
    clearDate: locale === 'en' ? 'Clear birth date' : 'जन्म तिथि हटाएं',
  };

  const dayDisplay = selectedDay !== null ? selectedDay.toString().padStart(2, '0') : '';
  const monthDisplay = selectedMonth !== null ? MONTH_NAMES_SHORT[locale][selectedMonth] : '';
  const yearDisplay = selectedYear !== null ? selectedYear.toString() : '';

  return (
    <div className={cn('vcbp-root', className)}>
      {label && (
        <div className="vcbp-label">
          <Calendar className="vcbp-label-icon" aria-hidden="true" />
          <span>{label}</span>
          {required && <span className="vcbp-req" aria-hidden="true">*</span>}
        </div>
      )}

      <div className="vcbp-row">
        <DropdownSelect
          kind="day"
          items={days}
          selectedValue={selectedDay}
          onSelect={handleDaySelect}
          fieldLabel={labels.day}
          emptyHint={labels.emptyDay}
          displayValue={dayDisplay}
          searchPlaceholder={labels.searchDay}
          locale={locale}
        />

        <DropdownSelect
          kind="month"
          items={months}
          selectedValue={selectedMonth}
          onSelect={handleMonthSelect}
          fieldLabel={labels.month}
          emptyHint={labels.emptyMonth}
          displayValue={monthDisplay}
          searchPlaceholder={labels.searchMonth}
          locale={locale}
        />

        <DropdownSelect
          kind="year"
          items={years}
          selectedValue={selectedYear}
          onSelect={handleYearSelect}
          fieldLabel={labels.year}
          emptyHint={labels.emptyYear}
          displayValue={yearDisplay}
          searchPlaceholder={labels.searchYear}
          locale={locale}
        />
      </div>

      {value && (
        <div className="vcbp-selected-chip">
          <span className="vcbp-selected-copy">
            <Calendar className="vcbp-selected-icon" aria-hidden="true" />
            <span>
              {locale === 'en' ? 'Selected: ' : 'चयनित: '}
              <strong>
                {value.getDate()} {MONTH_NAMES_SHORT[locale][value.getMonth()]} {value.getFullYear()}
              </strong>
            </span>
          </span>
          <button
            type="button"
            className="vcbp-selected-clear"
            aria-label={labels.clearDate}
            onClick={() => onChange(null)}
          >
            <X className="vcbp-selected-x" aria-hidden="true" />
          </button>
        </div>
      )}

      {error && (
        <p className="vcbp-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
