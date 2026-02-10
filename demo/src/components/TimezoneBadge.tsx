import React from 'react';
import { colors, typography, borderRadius } from './DesignTokens';

interface TimezoneBadgeProps {
  abbreviation: string;
  style?: React.CSSProperties;
}

export const TimezoneBadge: React.FC<TimezoneBadgeProps> = ({ abbreviation, style }) => {
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '2px 8px',
        borderRadius: borderRadius.small,
        backgroundColor: colors.timezoneBadgeBg,
        color: colors.timezoneBadgeText,
        fontSize: '12px',
        fontWeight: 500,
        fontFamily: typography.fontFamily,
        marginLeft: '8px',
        ...style,
      }}
    >
      {abbreviation}
    </span>
  );
};
