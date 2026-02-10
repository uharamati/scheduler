import React from 'react';
import { colors, typography, borderRadius, spacing, shadows } from './DesignTokens';
import { interpolate, useCurrentFrame, spring } from 'remotion';

interface TimezoneModalProps {
  startFrame: number;
  durationInFrames: number;
}

export const TimezoneModal: React.FC<TimezoneModalProps> = ({ startFrame, durationInFrames }) => {
  const frame = useCurrentFrame();
  const relativeFrame = frame - startFrame;

  if (relativeFrame < 0 || relativeFrame > durationInFrames) {
    return null;
  }

  // Overlay opacity animation
  const overlayOpacity = interpolate(relativeFrame, [0, 10], [0, 0.4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Dialog scale animation with spring
  const dialogScale = spring({
    frame: relativeFrame,
    fps: 30,
    from: 0.95,
    to: 1,
    config: {
      damping: 200,
    },
  });

  return (
    <>
      {/* Overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: `rgba(0, 0, 0, ${overlayOpacity})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
        }}
      >
        {/* Modal Dialog */}
        <div
          style={{
            backgroundColor: colors.background,
            borderRadius: borderRadius.large,
            padding: spacing.xl,
            maxWidth: '400px',
            width: '90%',
            boxShadow: shadows.large,
            transform: `scale(${dialogScale})`,
            fontFamily: typography.fontFamily,
          }}
        >
          {/* Title */}
          <h2
            style={{
              fontSize: typography.h2.fontSize,
              fontWeight: typography.h2.fontWeight,
              color: colors.textPrimary,
              marginBottom: spacing.lg,
              marginTop: 0,
            }}
          >
            Select Display Timezone
          </h2>

          {/* Timezone Dropdown */}
          <div
            style={{
              width: '100%',
              height: '44px',
              padding: '0 12px',
              backgroundColor: colors.background,
              border: `1px solid ${colors.primary}`,
              borderRadius: borderRadius.medium,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '15px',
              color: colors.textPrimary,
              marginBottom: spacing.lg,
            }}
          >
            <span>London (UTC+0)</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M4 6L8 10L12 6"
                stroke={colors.textMuted}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Buttons */}
          <div
            style={{
              display: 'flex',
              gap: spacing.md,
              justifyContent: 'flex-end',
            }}
          >
            {/* Cancel Button */}
            <button
              style={{
                height: '44px',
                padding: `0 ${spacing.xl}`,
                backgroundColor: colors.background,
                border: `1px solid ${colors.border}`,
                borderRadius: borderRadius.medium,
                color: colors.textSecondary,
                fontSize: typography.button.fontSize,
                fontWeight: typography.button.fontWeight,
                fontFamily: typography.fontFamily,
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>

            {/* Apply Button */}
            <button
              style={{
                height: '44px',
                padding: `0 ${spacing.xl}`,
                backgroundColor: colors.primary,
                border: 'none',
                borderRadius: borderRadius.medium,
                color: colors.background,
                fontSize: typography.button.fontSize,
                fontWeight: typography.button.fontWeight,
                fontFamily: typography.fontFamily,
                cursor: 'pointer',
              }}
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
