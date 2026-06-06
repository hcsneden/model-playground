/**
 * Shared utilities for @model-playground/ui
 */

/**
 * Merges class names, filtering out falsy values.
 * Lightweight alternative to clsx — no dependency needed.
 *
 * @example
 * cx('base-class', isActive && 'active', error && 'error')
 */
export function cx(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Generates a stable ID for form field label associations.
 * Falls back to a random suffix if no base is provided.
 */
export function fieldId(base: string, suffix?: string): string {
  const clean = base.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  return suffix ? `${clean}-${suffix}` : clean;
}

/**
 * Runs a field value through its validation rules.
 * Returns an error message string or undefined if valid.
 */
export function validateField(
  value: unknown,
  validation?: import('@/lib/types').FieldValidation
): string | undefined {
  if (!validation) return undefined;

  const strVal = typeof value === 'string' ? value : '';
  const numVal = typeof value === 'number' ? value : parseFloat(strVal);

  if (validation.required) {
    if (value === undefined || value === null || strVal.trim() === '') {
      return validation.message ?? 'This field is required.';
    }
    if (Array.isArray(value) && value.length === 0) {
      return validation.message ?? 'Please select at least one option.';
    }
  }

  if (validation.minLength !== undefined && strVal.length < validation.minLength) {
    return validation.message ?? `Must be at least ${validation.minLength} characters.`;
  }

  if (validation.maxLength !== undefined && strVal.length > validation.maxLength) {
    return validation.message ?? `Must be no more than ${validation.maxLength} characters.`;
  }

  if (validation.min !== undefined && numVal < validation.min) {
    return validation.message ?? `Must be at least ${validation.min}.`;
  }

  if (validation.max !== undefined && numVal > validation.max) {
    return validation.message ?? `Must be no more than ${validation.max}.`;
  }

  if (validation.pattern) {
    const regex = new RegExp(validation.pattern);
    if (!regex.test(strVal)) {
      return validation.message ?? 'Invalid format.';
    }
  }

  return undefined;
}

/**
 * Validates every field in a form schema against a values map.
 * Returns a Record<fieldId, errorMessage>.
 */
export function validateForm(
  sections: import('@/lib/types').SectionSchema[],
  values: Record<string, unknown>
): Record<string, string | undefined> {
  const errors: Record<string, string | undefined> = {};
  for (const section of sections) {
    for (const field of section.fields) {
      const error = validateField(values[field.id], field.validation);
      if (error) errors[field.id] = error;
    }
  }
  return errors;
}

/**
 * Builds the initial values map for a form: each field's defaultValue, or a
 * sensible empty value (empty array for checkboxes, empty string otherwise).
 */
export function buildDefaultValues(
  schema: import('@/lib/types').FormSchema
): Record<string, unknown> {
  const values: Record<string, unknown> = {};
  for (const section of schema.sections) {
    for (const field of section.fields) {
      if (field.defaultValue !== undefined) {
        values[field.id] = field.defaultValue;
      } else if (field.type === 'checkbox' || field.type === 'checkbox-group') {
        values[field.id] = [];
      } else {
        values[field.id] = '';
      }
    }
  }
  return values;
}
