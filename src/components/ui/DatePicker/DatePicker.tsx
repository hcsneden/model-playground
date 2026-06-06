// Native date input; onChange emits the ISO string (YYYY-MM-DD), not the event.

import React from 'react';
import type { Size } from '@/lib/types';
import { cx } from '@/lib/utils';
import styles from '../controls.module.css';

export interface DatePickerProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'onChange'> {
  id: string;
  value?: string;
  onChange?: (value: string) => void;
  min?: string;
  max?: string;
  size?: Size;
  hasError?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export function DatePicker({
  id,
  value,
  onChange,
  min,
  max,
  size = 'md',
  hasError = false,
  fullWidth = true,
  className,
  ...rest
}: DatePickerProps) {
  return (
    <input
      id={id}
      type="date"
      value={value}
      min={min}
      max={max}
      aria-invalid={hasError || undefined}
      className={cx(
        styles.control,
        styles.dateInput,
        styles[size],
        hasError && styles.error,
        !fullWidth && styles.auto,
        className
      )}
      onChange={(e) => onChange?.(e.target.value)}
      {...rest}
    />
  );
}
