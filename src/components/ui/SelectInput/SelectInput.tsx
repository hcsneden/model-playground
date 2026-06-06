// Styled native <select>. Native keeps keyboard nav and mobile pickers for free.

import React from 'react';
import type { FieldOption, Size } from '@/lib/types';
import { cx } from '@/lib/utils';
import styles from '../controls.module.css';

export interface SelectInputProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  id: string;
  options: FieldOption[];
  placeholder?: string;
  size?: Size;
  hasError?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export function SelectInput({
  id,
  options,
  placeholder,
  size = 'md',
  hasError = false,
  fullWidth = true,
  className,
  value,
  ...rest
}: SelectInputProps) {
  return (
    <select
      id={id}
      aria-invalid={hasError || undefined}
      value={value}
      className={cx(
        styles.control,
        styles.select,
        styles[size],
        hasError && styles.error,
        !fullWidth && styles.auto,
        className
      )}
      {...rest}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} disabled={opt.disabled}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
