/**
 * Shared types for @model-playground/ui
 *
 * These are the core interfaces that power the form schema system.
 * The app layer uses FormSchema to describe a form; the component layer
 * uses these types to render it. Keep them in sync if you extend either side.
 */

// ─── Field Types ────────────────────────────────────────────────────────────

export type FieldType =
  | 'text'
  | 'email'
  | 'tel'
  | 'url'
  | 'password'
  | 'number'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'checkbox-group'
  | 'date'
  | 'radio';

// ─── Validation ─────────────────────────────────────────────────────────────

export interface FieldValidation {
  required?: boolean;
  min?: number;
  max?: number;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  message?: string; // custom error message
}

// ─── Field Schema ────────────────────────────────────────────────────────────

export interface FieldOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface FieldSchema {
  id: string;
  type: FieldType;
  label: string;
  placeholder?: string;
  helperText?: string;
  defaultValue?: string | boolean | string[];
  options?: FieldOption[];        // for select, checkbox-group, radio
  validation?: FieldValidation;
  width?: 'full' | 'half';        // layout hint
  disabled?: boolean;
}

// ─── Section Schema ───────────────────────────────────────────────────────────

export interface SectionSchema {
  id: string;
  title?: string;
  description?: string;
  fields: FieldSchema[];
}

// ─── Form Schema ─────────────────────────────────────────────────────────────

export interface FormSchema {
  id: string;
  title: string;
  description?: string;
  submitLabel?: string;
  sections: SectionSchema[];
}

// ─── Component Size / Variant Tokens ─────────────────────────────────────────

export type Size = 'sm' | 'md' | 'lg';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';

export type BadgeVariant = 'default' | 'brand' | 'success' | 'warning' | 'error';

// ─── Form State ───────────────────────────────────────────────────────────────

export type FieldError = string | undefined;

export interface FormState {
  values: Record<string, unknown>;
  errors: Record<string, FieldError>;
  touched: Record<string, boolean>;
  isSubmitting: boolean;
}
