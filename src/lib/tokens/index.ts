/**
 * Design tokens for @model-playground/ui
 *
 * Single source of truth for spacing, color, radius, and typography.
 * Import from here rather than hard-coding values. If you want to extend
 * the palette or add new tokens, this is the only file you need to touch.
 */

export const colors = {
  // Brand — golden yellow
  brand: {
    50:  '#f5edcc',
    100: '#eedda0',
    200: '#e5ca6e',
    300: '#d9b845',
    400: '#c4a83c',
    500: '#b09430',
    600: '#987d25',
    700: '#7d661b',
    800: '#614f12',
    900: '#46390a',
  },

  // Neutrals
  gray: {
    0:   '#ffffff',
    50:  '#f8f9fb',
    100: '#f0f2f5',
    200: '#e4e7ec',
    300: '#d0d5dd',
    400: '#98a2b3',
    500: '#667085',
    600: '#475467',
    700: '#344054',
    800: '#1d2939',
    900: '#101828',
  },

  // Page palette
  page: {
    bg:      '#5a6b80',
    header:  '#bed0e4',
    surface: '#d5e0ec',
  },

  // Semantic
  error: {
    50:  '#fef3f2',
    300: '#fda29b',
    500: '#f04438',
    700: '#b42318',
  },
  warning: {
    50:  '#fffaeb',
    300: '#fec84b',
    500: '#f79009',
    700: '#b54708',
  },
  success: {
    50:  '#ecfdf3',
    300: '#6ce9a6',
    500: '#12b76a',
    700: '#027a48',
  },
} as const;

export const spacing = {
  0:   '0px',
  1:   '4px',
  2:   '8px',
  3:   '12px',
  4:   '16px',
  5:   '20px',
  6:   '24px',
  8:   '32px',
  10:  '40px',
  12:  '48px',
  16:  '64px',
} as const;

export const radius = {
  none: '0px',
  sm:   '4px',
  md:   '8px',
  lg:   '12px',
  xl:   '16px',
  full: '9999px',
} as const;

export const fontFamily = {
  sans: "'IBM Plex Sans', system-ui, -apple-system, sans-serif",
  mono: "'IBM Plex Mono', 'Fira Code', monospace",
} as const;

export const fontSize = {
  xs:   '11px',
  sm:   '13px',
  base: '14px',
  md:   '16px',
  lg:   '18px',
  xl:   '20px',
  '2xl':'24px',
  '3xl':'30px',
} as const;

export const fontWeight = {
  regular: '400',
  medium:  '500',
  semibold:'600',
  bold:    '700',
} as const;

export const lineHeight = {
  tight:  '1.25',
  normal: '1.5',
  relaxed:'1.75',
} as const;

export const shadow = {
  xs:  '0 1px 2px rgba(16,24,40,0.05)',
  sm:  '0 1px 3px rgba(16,24,40,0.10), 0 1px 2px rgba(16,24,40,0.06)',
  md:  '0 4px 8px -2px rgba(16,24,40,0.10), 0 2px 4px -2px rgba(16,24,40,0.06)',
  lg:  '0 12px 16px -4px rgba(16,24,40,0.08), 0 4px 6px -2px rgba(16,24,40,0.03)',
  xl:  '0 20px 24px -4px rgba(16,24,40,0.08), 0 8px 8px -4px rgba(16,24,40,0.03)',
} as const;

export const transition = {
  fast:   '100ms ease',
  base:   '150ms ease',
  slow:   '250ms ease',
} as const;

// CSS custom properties — inject these at :root for CSS-side access
export const cssVars = `
  :root {
    --cf-color-brand:         ${colors.brand[400]};
    --cf-color-brand-hover:   ${colors.brand[500]};
    --cf-color-brand-light:   ${colors.brand[50]};
    --cf-color-error:         ${colors.error[500]};
    --cf-color-success:       ${colors.success[500]};
    --cf-color-warning:       ${colors.warning[500]};
    --cf-color-text:          #1a2332;
    --cf-color-text-muted:    #586070;
    --cf-color-border:        ${colors.gray[300]};
    --cf-color-border-strong: #1a2332;
    --cf-color-bg:            ${colors.gray[0]};
    --cf-color-page-bg:       ${colors.page.bg};
    --cf-color-header-bg:     ${colors.page.header};
    --cf-color-surface:       ${colors.page.surface};
    --cf-font-sans:           ${fontFamily.sans};
    --cf-font-mono:           ${fontFamily.mono};
    --cf-radius-sm:           ${radius.sm};
    --cf-radius-md:           ${radius.md};
    --cf-radius-lg:           ${radius.lg};
    --cf-shadow-xs:           ${shadow.xs};
    --cf-shadow-sm:           ${shadow.sm};
  }
`;
