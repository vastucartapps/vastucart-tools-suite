'use client';

import { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils/cn';
import { MapPin, Search, ChevronDown, X } from 'lucide-react';
import { searchPlaces, type Place } from '@/lib/astrology/data/places-india';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface PlacePickerProps {
  label?: string;
  value: Place | null;
  onChange: (place: Place | null) => void;
  locale?: 'en' | 'hi';
  required?: boolean;
  error?: string;
  showManualInput?: boolean;
  className?: string;
}

export function PlacePicker({
  label,
  value,
  onChange,
  locale = 'en',
  required,
  error,
  showManualInput = false,
  className,
}: PlacePickerProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [showManual, setShowManual] = useState(false);
  const [manualLat, setManualLat] = useState('');
  const [manualLng, setManualLng] = useState('');
  const [manualTz, setManualTz] = useState('5.5');
  const [dropdownStyle, setDropdownStyle] = useState<React.CSSProperties>({});
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const searchResults = useMemo(() => {
    if (!query || query.length < 2) return [];
    return searchPlaces(query, 10);
  }, [query]);

  const calculatePosition = useCallback(() => {
    if (!inputRef.current) return;
    const rect = inputRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;
    const padding = 12;
    const gap = 6;
    const desiredHeight = Math.min(showManual ? 420 : 300, viewportHeight - padding * 2);
    const spaceBelow = viewportHeight - rect.bottom - padding - gap;
    const spaceAbove = rect.top - padding - gap;
    const openBelow = spaceBelow >= 220 || spaceBelow >= spaceAbove;
    const availHeight = Math.max(160, Math.min(desiredHeight, openBelow ? spaceBelow : spaceAbove));

    let left = rect.left;
    const width = Math.min(rect.width, viewportWidth - padding * 2);
    if (left + width > viewportWidth - padding) left = viewportWidth - width - padding;
    if (left < padding) left = padding;

    setDropdownStyle({
      position: 'fixed',
      top: openBelow ? rect.bottom + gap : undefined,
      bottom: !openBelow ? viewportHeight - rect.top + gap : undefined,
      left,
      width,
      maxWidth: viewportWidth - padding * 2,
      maxHeight: availHeight,
    });
  }, [showManual]);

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
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const handleSelect = useCallback((place: Place) => {
    onChange(place);
    setQuery('');
    setIsOpen(false);
  }, [onChange]);

  const handleManualSubmit = useCallback(() => {
    const lat = parseFloat(manualLat);
    const lng = parseFloat(manualLng);
    const tz = parseFloat(manualTz);
    if (!isNaN(lat) && !isNaN(lng) && !isNaN(tz)) {
      onChange({
        name: locale === 'en' ? 'Custom Location' : 'कस्टम स्थान',
        state: locale === 'en' ? 'Manual Entry' : 'मैनुअल',
        lat,
        lng,
        tz,
      });
      setShowManual(false);
      setIsOpen(false);
    }
  }, [manualLat, manualLng, manualTz, locale, onChange]);

  const handleClear = useCallback(() => {
    onChange(null);
    setQuery('');
    setManualLat('');
    setManualLng('');
  }, [onChange]);

  const labels = {
    search: locale === 'en' ? 'Search city or town…' : 'शहर या कस्बा खोजें…',
    noResults: locale === 'en' ? 'No places found' : 'कोई स्थान नहीं मिला',
    typeToSearch: locale === 'en' ? 'Type at least 2 letters to search' : 'खोजने के लिए कम से कम 2 अक्षर लिखें',
    manualEntry: locale === 'en' ? 'Enter coordinates manually' : 'निर्देशांक मैनुअली दर्ज करें',
    latitude: locale === 'en' ? 'Latitude' : 'अक्षांश',
    longitude: locale === 'en' ? 'Longitude' : 'देशांतर',
    timezone: locale === 'en' ? 'Timezone (UTC)' : 'समय क्षेत्र (UTC)',
    apply: locale === 'en' ? 'Apply' : 'लागू करें',
    selected: locale === 'en' ? 'Selected: ' : 'चयनित: ',
  };

  return (
    <div ref={containerRef} className={cn('vcbp-root', className)}>
      {label && (
        <div className="vcbp-label">
          <MapPin className="vcbp-label-icon" aria-hidden="true" />
          <span>{label}</span>
          {required && <span className="vcbp-req" aria-hidden="true">*</span>}
        </div>
      )}

      <div className={cn('vcpp-input-wrap', isOpen && 'is-open', error && 'is-error')}>
        <Search className="vcpp-icon" aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          aria-label={label || labels.search}
          autoComplete="off"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={value ? `${value.name}, ${value.state}` : labels.search}
          className={cn('vcpp-input', value && !query && 'has-value')}
        />
        {(value || query) && (
          <button
            type="button"
            onClick={handleClear}
            className="vcpp-clear"
            aria-label={locale === 'en' ? 'Clear place' : 'स्थान हटाएं'}
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {isOpen && mounted
        ? createPortal(
            <div ref={dropdownRef} className="vcbp-popover" style={dropdownStyle} role="dialog" aria-label={label || 'Place picker'}>
              <div className="vcbp-list">
                {query.length < 2 ? (
                  <div className="vcbp-empty">
                    <MapPin className="w-5 h-5 mx-auto mb-1 opacity-60" aria-hidden="true" />
                    {labels.typeToSearch}
                  </div>
                ) : searchResults.length === 0 ? (
                  <div className="vcbp-empty">{labels.noResults}</div>
                ) : (
                  searchResults.map((place, index) => {
                    const isSelected = value?.name === place.name && value?.state === place.state;
                    return (
                      <button
                        key={`${place.name}-${place.state}-${index}`}
                        type="button"
                        onClick={() => handleSelect(place)}
                        className={cn('vcpp-option', isSelected && 'is-selected')}
                      >
                        <MapPin className="vcpp-opt-pin" aria-hidden="true" />
                        <span>
                          <strong>{place.name}</strong>
                          <small>{place.state}</small>
                        </span>
                      </button>
                    );
                  })
                )}
              </div>

              {showManualInput && (
                <div className="vcpp-manual">
                  <button
                    type="button"
                    onClick={() => setShowManual((prev) => !prev)}
                    className="vcpp-manual-toggle"
                  >
                    <span>{labels.manualEntry}</span>
                    <ChevronDown className={cn('vcbp-chevron', showManual && 'is-open')} aria-hidden="true" />
                  </button>
                  {showManual && (
                    <div className="vcpp-manual-body">
                      <div className="vcpp-manual-grid">
                        <label>
                          <span>{labels.latitude}</span>
                          <input type="number" step="0.0001" value={manualLat} onChange={(e) => setManualLat(e.target.value)} placeholder="28.6139" className="vcbp-search-input" style={{ paddingLeft: 10 }} />
                        </label>
                        <label>
                          <span>{labels.longitude}</span>
                          <input type="number" step="0.0001" value={manualLng} onChange={(e) => setManualLng(e.target.value)} placeholder="77.2090" className="vcbp-search-input" style={{ paddingLeft: 10 }} />
                        </label>
                      </div>
                      <label style={{ display: 'block' }}>
                        <span>{labels.timezone}</span>
                        <input type="number" step="0.5" value={manualTz} onChange={(e) => setManualTz(e.target.value)} placeholder="5.5" className="vcbp-search-input" style={{ paddingLeft: 10 }} />
                      </label>
                      <button
                        type="button"
                        onClick={handleManualSubmit}
                        disabled={!manualLat || !manualLng}
                        className="vcpp-apply-btn"
                      >
                        {labels.apply}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>,
            document.body
          )
        : null}

      {value && !isOpen && (
        <div className="vcbp-selected-chip">
          <span className="vcbp-selected-copy">
            <MapPin className="vcbp-selected-icon" aria-hidden="true" />
            <span>
              {labels.selected}
              <strong>{value.name}, {value.state}</strong>
            </span>
          </span>
          <span className="vcpp-coords">({value.lat.toFixed(2)}°, {value.lng.toFixed(2)}°)</span>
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
