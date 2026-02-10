// Design tokens from DESIGN-SPEC.md

export const colors = {
  primary: '#2563EB',
  primaryHover: '#1D4ED8',
  primaryLight: '#EFF6FF',
  secondary: '#475569',
  success: '#16A34A',
  successLight: '#F0FDF4',
  warning: '#D97706',
  error: '#DC2626',
  errorLight: '#FEF2F2',
  background: '#FFFFFF',
  surface: '#F8FAFC',
  border: '#E2E8F0',
  textPrimary: '#0F172A',
  textSecondary: '#64748B',
  textMuted: '#94A3B8',
  // Timezone-specific colors
  timezoneBadgeBg: '#FEF3C7',
  timezoneBadgeText: '#92400E',
  timezoneInfoBannerBg: '#EFF6FF',
  timezoneInfoBannerBorder: '#BFDBFE',
  timezoneInfoBannerText: '#1E40AF',
  infoIconColor: '#2563EB',
};

export const typography = {
  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  h1: {
    fontSize: '28px',
    fontWeight: 700,
    lineHeight: '36px',
  },
  h2: {
    fontSize: '20px',
    fontWeight: 600,
    lineHeight: '28px',
  },
  h3: {
    fontSize: '16px',
    fontWeight: 600,
    lineHeight: '24px',
  },
  body: {
    fontSize: '15px',
    fontWeight: 400,
    lineHeight: '24px',
  },
  bodySmall: {
    fontSize: '13px',
    fontWeight: 400,
    lineHeight: '20px',
  },
  caption: {
    fontSize: '12px',
    fontWeight: 500,
    lineHeight: '16px',
  },
  button: {
    fontSize: '15px',
    fontWeight: 500,
    lineHeight: '20px',
  },
};

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  '2xl': '32px',
  '3xl': '48px',
  '4xl': '64px',
};

export const borderRadius = {
  small: '6px',
  medium: '8px',
  large: '12px',
  pill: '9999px',
};

export const shadows = {
  small: '0 1px 2px rgba(0,0,0,0.05)',
  medium: '0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05)',
  large: '0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -4px rgba(0,0,0,0.04)',
};
