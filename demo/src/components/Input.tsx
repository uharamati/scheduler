import React from 'react';
import { colors, borderRadius, typography } from './DesignTokens';

interface InputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  type?: 'text' | 'date' | 'time';
  style?: React.CSSProperties;
}

export const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  value,
  type = 'text',
  style,
}) => {
  return (
    <div style={{ width: '100%', ...style }}>
      {label && (
        <label
          style={{
            display: 'block',
            fontFamily: typography.fontFamily,
            fontSize: typography.caption.fontSize,
            fontWeight: typography.caption.fontWeight,
            color: colors.secondary,
            marginBottom: '6px',
          }}
        >
          {label}
        </label>
      )}
      <div
        style={{
          height: '44px',
          padding: '0 12px',
          backgroundColor: colors.background,
          border: `1px solid ${colors.border}`,
          borderRadius: borderRadius.medium,
          fontFamily: typography.fontFamily,
          fontSize: typography.body.fontSize,
          color: value ? colors.textPrimary : colors.textMuted,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {value || placeholder}
      </div>
    </div>
  );
};
