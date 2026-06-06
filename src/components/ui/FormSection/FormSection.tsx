// Groups fields under an optional heading in a two-column grid.
// Fields set their span via FormField's width prop ('full' | 'half').

import React from 'react';
import { cx } from '@/lib/utils';
import styles from './FormSection.module.css';

export interface FormSectionProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormSection({
  title,
  description,
  children,
  className,
}: FormSectionProps) {
  return (
    <section className={cx(styles.section, className)}>
      {(title || description) && (
        <div className={styles.header}>
          {title && <h3 className={styles.title}>{title}</h3>}
          {description && <p className={styles.description}>{description}</p>}
        </div>
      )}
      <div className={styles.grid}>{children}</div>
    </section>
  );
}
