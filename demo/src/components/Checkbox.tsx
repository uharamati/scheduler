import React from 'react';
import { colors, typography } from './DesignTokens';

interface CheckboxProps {
  label: string | React.ReactNode;
  checked: boolean;
  badge?: string;
  badgeColor?: 'green' | 'gray';
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  checked,
  badge,
  badgeColor = 'gray',
}) => {
  return (
    <div
      style={{
        minHeight: '52px',
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        backgroundColor: checked ? colors.primaryLight : 'transparent',
        borderBottom: `1px solid ${colors.border}`,
      }}
    >
      {/* Checkbox */}
      <div
        style={{
          width: '20px',
          height: '20px',
          borderRadius: '4px',
          border: checked ? 'none' : `2px solid #CBD5E1`,
          backgroundColor: checked ? colors.primary : colors.background,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {checked && (
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
            <path
              d="M1 5L5 9L13 1"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      {/* Label */}
      <div
        style={{
          flex: 1,
          fontFamily: typography.fontFamily,
          fontSize: typography.body.fontSize,
          color: colors.textPrimary,
        }}
      >
        {label}
      </div>

      {/* Badge */}
      {badge && (
        <div
          style={{
            minWidth: '28px',
            padding: '2px 8px',
            borderRadius: '9999px',
            backgroundColor:
              badgeColor === 'green' ? colors.successLight : colors.surface,
            color: badgeColor === 'green' ? colors.success : colors.textMuted,
            fontSize: '13px',
            fontWeight: 600,
            textAlign: 'center',
          }}
        >
          {badge}
        </div>
      )}
    </div>
  );
};
