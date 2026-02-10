import React from 'react';
import { colors, typography, borderRadius } from './DesignTokens';

export const Header: React.FC = () => {
  return (
    <div
      style={{
        height: '56px',
        backgroundColor: colors.background,
        borderBottom: `1px solid ${colors.border}`,
        display: 'flex',
        alignItems: 'center',
        paddingLeft: '32px',
        paddingRight: '32px',
      }}
    >
      <div
        style={{
          fontFamily: typography.fontFamily,
          fontSize: '20px',
          fontWeight: 700,
          color: colors.textPrimary,
        }}
      >
        Scheduler
      </div>
    </div>
  );
};
