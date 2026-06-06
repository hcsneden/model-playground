// Small pill label for tagging field types or showing status.

import React from 'react';
import type { BadgeVariant } from '@/lib/types';
import { cx } from '@/lib/utils';
import styles from './Badge.module.css';

export interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span className={cx(styles.badge, styles[variant], className)}>
      {children}
    </span>
  );
}
