// Text input; renders a <textarea> when multiline. Use inside a <FormField>.

import React from 'react';
import type { Size } from '@/lib/types';
import { cx } from '@/lib/utils';
import styles from '../controls.module.css';

export interface TextInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  id: string;
  multiline?: boolean;
  /** Visible rows when multiline */
  rows?: number;
  size?: Size;
  hasError?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export function TextInput({
  id,
  multiline = false,
  rows = 3,
  size = 'md',
  hasError = false,
  fullWidth = true,
  className,
  ...rest
}: TextInputProps) {
  const classes = cx(
    styles.control,
    styles[size],
    hasError && styles.error,
    !fullWidth && styles.auto,
    className
  );

  if (multiline) {
    return (
      <textarea
        id={id}
        rows={rows}
        aria-invalid={hasError || undefined}
        className={cx(classes, styles.textarea)}
        {...(rest as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
      />
    );
  }

  return (
    <input
      id={id}
      aria-invalid={hasError || undefined}
      className={classes}
      {...rest}
    />
  );
}
