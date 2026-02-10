import React from 'react';
import { colors, borderRadius, shadows } from './DesignTokens';

interface CardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({ children, style }) => {
  return (
    <div
      style={{
        backgroundColor: colors.background,
        border: `1px solid ${colors.border}`,
        borderRadius: borderRadius.large,
        padding: '24px',
        boxShadow: shadows.medium,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
