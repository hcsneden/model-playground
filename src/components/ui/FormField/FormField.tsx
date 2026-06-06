// Wraps an input with its label, helper text, and error message.

import React from 'react';
import type { Size } from '@/lib/types';
import { cx } from '@/lib/utils';
import styles from './FormField.module.css';

export interface FormFieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  size?: Size;
  width?: 'full' | 'half';
  /** Visually hides the label while keeping it accessible */
  hideLabel?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function FormField({
  label,
  htmlFor,
  error,
  helperText,
  required,
  size = 'md',
  width = 'full',
  hideLabel = false,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cx(styles.field, className)} data-width={width}>
      <label
        htmlFor={htmlFor}
        className={cx(
          styles.label,
          styles[size],
          error && styles.labelError,
          hideLabel && styles.srOnly
        )}
      >
        {label}
        {required && (
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        )}
      </label>

      {children}

      {helperText && !error && <p className={styles.helper}>{helperText}</p>}

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
