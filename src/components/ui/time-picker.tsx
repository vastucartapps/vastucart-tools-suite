'use client';

import { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useId } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils/cn';
import { ChevronDown, Clock, Search } from 'lucide-react';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface TimePickerProps {
  label?: string;
  hour: string;
  minute: string;
  onHourChange: (hour: string) => void;
  onMinuteChange: (minute: string) => void;
  locale?: 'en' | 'hi';
  required?: boolean;
  error?: string;
  className?: string;
}

interface TimeDropdownProps {
  items: Array<{ value: string; label: string }>;
  selectedValue: string;
  onSelect: (value: string) => void;
  fieldLabel: string;
  emptyHint: string;
  displayValue: string;
  searchPlaceholder: string;
  locale: 'en' | 'hi';
}

function TimeDropdown({
  items,
  selectedValue,
  onSelect,
  fieldLabel,
  emptyHint,
  displayValue,
  searchPlaceholder,
  locale,
}: TimeDropdownProps) {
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
      (item) => item.label.toLowerCase().includes(query) || item.value.includes(query)
    );
  }, [items, searchQuery]);

  const calculatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;
    const padding = 12;
    const gap = 6;
    const desiredHeight = Math.min(276, viewportHeight - padding * 2);
    const dropdownWidth = Math.min(Math.max(168, rect.width), viewportWidth - padding * 2);
    const spaceBelow = viewportHeight - rect.bottom - padding - gap;
    const spaceAbove = rect.top - padding - gap;
    const openBelow = spaceBelow >= 200 || spaceBelow >= spaceAbove;
    const availHeight = Math.max(140, Math.min(desiredHeight, openBelow ? spaceBelow : spaceAbove));

    let left = rect.left;
    if (left + dropdownWidth > viewportWidth - padding) left = viewportWidth - dropdownWidth - padding;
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
        dropdownRef.current && !dropdownRef.current.contains(target)
      ) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setSearchQuery('');
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current && typeof window !== 'undefined' && window.innerWidth >= 768) {
      inputRef.current.focus({ preventScroll: true });
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && selectedRef.current && listRef.current) {
      const container = listRef.current;
      const selected = selectedRef.current;
      container.scrollTop = selected.offsetTop - container.clientHeight / 2 + selected.clientHeight / 2;
    }
  }, [isOpen, selectedValue]);

  const handleSelect = (val: string) => {
    onSelect(val);
    setIsOpen(false);
    setSearchQuery('');
    triggerRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="vcbp-field">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn('vcbp-trigger', isOpen && 'is-open', selectedValue !== '' && 'has-value')}
      >
        <span className="vcbp-trigger-copy">
          <span className="vcbp-trigger-kicker">{fieldLabel}</span>
          <span className={cn('vcbp-trigger-val', !displayValue && 'is-empty')}>
            {displayValue || emptyHint}
          </span>
        </span>
        <ChevronDown className={cn('vcbp-chevron', isOpen && 'is-open')} aria-hidden="true" />
      </button>

      {isOpen && mounted
        ? createPortal(
            <div ref={dropdownRef} className="vcbp-popover" style={dropdownStyle} role="dialog" aria-label={fieldLabel}>
              <div className="vcbp-search-wrap">
                <Search className="vcbp-search-icon" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="text"
                  inputMode="numeric"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="vcbp-search-input"
                />
              </div>
              <div ref={listRef} id={listboxId} role="listbox" aria-label={fieldLabel} className="vcbp-list">
                {filteredItems.length === 0 ? (
                  <div className="vcbp-empty">{locale === 'en' ? 'No matches' : 'कोई मिलान नहीं'}</div>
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
        : null}
    </div>
  );
}

export function TimePicker({
  label,
  hour,
  minute,
  onHourChange,
  onMinuteChange,
  locale = 'en',
  required,
  error,
  className,
}: TimePickerProps) {
  const hours = useMemo(
    () => Array.from({ length: 24 }, (_, i) => ({ value: String(i).padStart(2, '0'), label: String(i).padStart(2, '0') })),
    []
  );
  const minutes = useMemo(
    () => Array.from({ length: 60 }, (_, i) => ({ value: String(i).padStart(2, '0'), label: String(i).padStart(2, '0') })),
    []
  );

  const labels = {
    hour: locale === 'en' ? 'Hour' : 'घंटा',
    minute: locale === 'en' ? 'Minute' : 'मिनट',
    emptyHour: 'HH',
    emptyMin: 'MM',
    searchHour: locale === 'en' ? 'Type hour…' : 'घंटा लिखें…',
    searchMinute: locale === 'en' ? 'Type min…' : 'मिनट लिखें…',
  };

  const formatTimeDisplay = () => {
    const h = parseInt(hour, 10);
    const period = h >= 12 ? (locale === 'en' ? 'PM' : 'अपराह्न') : (locale === 'en' ? 'AM' : 'पूर्वाह्न');
    const hour12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
    return `${hour12}:${minute} ${period}`;
  };

  return (
    <div className={cn('vcbp-root', className)}>
      {label && (
        <div className="vcbp-label">
          <Clock className="vcbp-label-icon" aria-hidden="true" />
          <span>{label}</span>
          {required && <span className="vcbp-req" aria-hidden="true">*</span>}
        </div>
      )}

      <div className="vctp-row">
        <TimeDropdown
          items={hours}
          selectedValue={hour}
          onSelect={onHourChange}
          fieldLabel={labels.hour}
          emptyHint={labels.emptyHour}
          displayValue={hour}
          searchPlaceholder={labels.searchHour}
          locale={locale}
        />
        <span className="vctp-colon" aria-hidden="true">:</span>
        <TimeDropdown
          items={minutes}
          selectedValue={minute}
          onSelect={onMinuteChange}
          fieldLabel={labels.minute}
          emptyHint={labels.emptyMin}
          displayValue={minute}
          searchPlaceholder={labels.searchMinute}
          locale={locale}
        />
      </div>

      {hour !== '' && minute !== '' && (
        <div className="vcbp-selected-chip">
          <span className="vcbp-selected-copy">
            <Clock className="vcbp-selected-icon" aria-hidden="true" />
            <span>
              {locale === 'en' ? 'Selected: ' : 'चयनित: '}
              <strong>{hour}:{minute} ({formatTimeDisplay()})</strong>
            </span>
          </span>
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
