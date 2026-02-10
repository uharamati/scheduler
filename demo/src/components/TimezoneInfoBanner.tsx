import React from 'react';
import { colors, typography, borderRadius, spacing } from './DesignTokens';

interface TimezoneInfoBannerProps {
  timezoneAbbreviation: string;
}

export const TimezoneInfoBanner: React.FC<TimezoneInfoBannerProps> = ({ timezoneAbbreviation }) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        backgroundColor: colors.timezoneInfoBannerBg,
        border: `1px solid ${colors.timezoneInfoBannerBorder}`,
        borderRadius: borderRadius.medium,
        padding: `${spacing.md} ${spacing.lg}`,
        marginBottom: spacing.lg,
        fontFamily: typography.fontFamily,
      }}
    >
      {/* Info Icon */}
      <div
        style={{
          width: '20px',
          height: '20px',
          borderRadius: '50%',
          backgroundColor: colors.infoIconColor,
          color: colors.background,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '14px',
          fontWeight: 'bold',
          marginRight: spacing.md,
          flexShrink: 0,
        }}
      >
        i
      </div>

      {/* Banner Text */}
      <div
        style={{
          fontSize: '14px',
          color: colors.timezoneInfoBannerText,
          flex: 1,
        }}
      >
        Times are shown in your local timezone ({timezoneAbbreviation}).{' '}
        <span
          style={{
            color: colors.primary,
            fontWeight: 500,
            cursor: 'pointer',
            textDecoration: 'underline',
          }}
        >
          Change
        </span>
      </div>
    </div>
  );
};
