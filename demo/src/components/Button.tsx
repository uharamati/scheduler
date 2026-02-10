import React from 'react';
import { colors, borderRadius, shadows, typography } from './DesignTokens';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  fullWidth?: boolean;
  style?: React.CSSProperties;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  fullWidth = false,
  style,
}) => {
  const baseStyle: React.CSSProperties = {
    height: '48px',
    padding: '0 24px',
    borderRadius: borderRadius.medium,
    fontFamily: typography.fontFamily,
    fontSize: typography.button.fontSize,
    fontWeight: typography.button.fontWeight,
    border: 'none',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: fullWidth ? '100%' : 'auto',
  };

  const variantStyle: React.CSSProperties =
    variant === 'primary'
      ? {
          backgroundColor: colors.primary,
          color: colors.background,
          boxShadow: shadows.small,
        }
      : {
          backgroundColor: colors.background,
          color: colors.primary,
          border: `1px solid ${colors.primary}`,
        };

  return <div style={{ ...baseStyle, ...variantStyle, ...style }}>{children}</div>;
};
