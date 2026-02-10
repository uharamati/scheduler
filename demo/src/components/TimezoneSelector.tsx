import React from 'react';
import { colors, typography, borderRadius, spacing } from './DesignTokens';

interface TimezoneSelectorProps {
  selectedTimezone: string;
  style?: React.CSSProperties;
}

export const TimezoneSelector: React.FC<TimezoneSelectorProps> = ({ selectedTimezone, style }) => {
  return (
    <div style={{ marginBottom: spacing.lg, ...style }}>
      {/* Label */}
      <label
        style={{
          display: 'block',
          fontSize: typography.caption.fontSize,
          fontWeight: typography.caption.fontWeight,
          color: colors.secondary,
          marginBottom: '6px',
          fontFamily: typography.fontFamily,
        }}
      >
        Your Timezone
      </label>

      {/* Dropdown-style display */}
      <div
        style={{
          width: '320px',
          maxWidth: '100%',
          height: '44px',
          padding: '0 12px',
          backgroundColor: colors.background,
          border: `1px solid ${colors.border}`,
          borderRadius: borderRadius.medium,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '15px',
          fontFamily: typography.fontFamily,
          color: colors.textPrimary,
          cursor: 'pointer',
        }}
      >
        <span>{selectedTimezone}</span>
        {/* Dropdown chevron */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          style={{ marginLeft: '8px' }}
        >
          <path
            d="M4 6L8 10L12 6"
            stroke={colors.textMuted}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Helper text */}
      <div
        style={{
          fontSize: '13px',
          color: colors.textSecondary,
          marginTop: '6px',
          fontFamily: typography.fontFamily,
        }}
      >
        All times will be stored relative to this timezone
      </div>
    </div>
  );
};
