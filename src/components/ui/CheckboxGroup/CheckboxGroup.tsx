// One or more checkboxes sharing a string[] value of the selected options.

import React from 'react';
import type { FieldOption } from '@/lib/types';
import { cx } from '@/lib/utils';
import styles from './CheckboxGroup.module.css';

export interface CheckboxGroupProps {
  id: string;
  options: FieldOption[];
  value: string[];
  onChange: (value: string[]) => void;
  single?: boolean;
  hasError?: boolean;
  disabled?: boolean;
  className?: string;
}

export function CheckboxGroup({
  id,
  options,
  value,
  onChange,
  single = false,
  hasError = false,
  disabled = false,
  className,
}: CheckboxGroupProps) {
  const toggle = (optionValue: string, checked: boolean) => {
    if (single) {
      onChange(checked ? [optionValue] : []);
      return;
    }
    onChange(
      checked
        ? [...value, optionValue]
        : value.filter((v) => v !== optionValue)
    );
  };

  return (
    <div
      role="group"
      className={cx(styles.group, hasError && styles.error, className)}
    >
      {options.map((option) => {
        const optionId = `${id}-${option.value}`;
        const isDisabled = disabled || option.disabled;

        return (
          <label
            key={option.value}
            htmlFor={optionId}
            className={cx(styles.option, isDisabled && styles.disabled)}
          >
            <input
              type="checkbox"
              id={optionId}
              className={styles.checkbox}
              checked={value.includes(option.value)}
              disabled={isDisabled}
              onChange={(e) => toggle(option.value, e.target.checked)}
            />
            <span>{option.label}</span>
          </label>
        );
      })}
    </div>
  );
}
