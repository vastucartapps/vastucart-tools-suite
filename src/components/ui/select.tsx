'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string | number;
  label: string;
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  label?: string;
  error?: string;
  hint?: string;
  options: SelectOption[];
  placeholder?: string;
  onChange?: (value: string) => void;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, hint, options, placeholder, onChange, id, ...props }, ref) => {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="vcbp-root">
        {label && (
          <label htmlFor={selectId} className="vcbp-label">
            <span>{label}</span>
            {props.required && <span className="vcbp-req" aria-hidden="true">*</span>}
          </label>
        )}

        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={cn('vcbp-trigger vcsel-native', !props.value && 'is-empty', error && 'is-error', className)}
            onChange={(e) => onChange?.(e.target.value)}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <ChevronDown className="vcbp-chevron vcsel-native-chev" aria-hidden="true" />
        </div>

        {error && (
          <p id={`${selectId}-error`} className="vcbp-error" role="alert">
            {error}
          </p>
        )}

        {hint && !error && <p className="mt-1.5 text-xs text-[#7b6b5f]">{hint}</p>}
      </div>
    );
  }
);

Select.displayName = 'Select';

export { Select };
