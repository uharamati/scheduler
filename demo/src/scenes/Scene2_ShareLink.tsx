import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { colors, typography, spacing, borderRadius, shadows } from '../components/DesignTokens';

export const Scene2_ShareLink: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Success icon scale animation
  const iconScale = spring({
    frame: frame - 10,
    fps,
    config: { damping: 10, mass: 0.5 },
  });

  const contentOpacity = spring({
    frame: frame - 20,
    fps,
    config: { damping: 200 },
  });

  const linkCardOpacity = spring({
    frame: frame - 35,
    fps,
    config: { damping: 200 },
  });

  // Simulate copy button click animation
  const buttonClicked = frame > 70;
  const buttonScale = interpolate(
    frame,
    [70, 75],
    [1, 0.98],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: colors.surface }}>
      <Header />

      {/* Page Container */}
      <div
        style={{
          maxWidth: '720px',
          margin: '0 auto',
          padding: '80px 32px',
          textAlign: 'center',
        }}
      >
        {/* Success Icon */}
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: colors.successLight,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto',
            marginBottom: spacing.lg,
            transform: `scale(${iconScale})`,
          }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path
              d="M6 16L12 22L26 8"
              stroke={colors.success}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Title */}
        <h1
          style={{
            fontFamily: typography.fontFamily,
            fontSize: typography.h1.fontSize,
            fontWeight: typography.h1.fontWeight,
            color: colors.textPrimary,
            margin: 0,
            marginBottom: spacing.sm,
            opacity: contentOpacity,
          }}
        >
          Your poll is ready!
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: typography.fontFamily,
            fontSize: typography.body.fontSize,
            color: colors.textSecondary,
            margin: 0,
            marginBottom: spacing['2xl'],
            opacity: contentOpacity,
          }}
        >
          Team Standup
        </p>

        {/* Link Card */}
        <div
          style={{
            backgroundColor: colors.surface,
            border: `1px solid ${colors.border}`,
            borderRadius: borderRadius.large,
            padding: spacing.lg,
            display: 'flex',
            alignItems: 'center',
            gap: spacing.md,
            marginBottom: spacing.xl,
            opacity: linkCardOpacity,
          }}
        >
          {/* URL Display */}
          <div
            style={{
              flex: 1,
              height: '44px',
              padding: '0 12px',
              backgroundColor: colors.background,
              border: `1px solid ${colors.border}`,
              borderRadius: borderRadius.medium,
              fontFamily: "'SF Mono', 'Fira Code', monospace",
              fontSize: '14px',
              color: colors.textPrimary,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            https://doodle.app/poll/abc123
          </div>

          {/* Copy Button */}
          <div style={{ transform: `scale(${buttonScale})` }}>
            <Button
              style={{
                minWidth: '120px',
                backgroundColor: buttonClicked ? colors.success : colors.primary,
                transition: 'background-color 200ms ease',
              }}
            >
              {buttonClicked ? 'Copied!' : 'Copy Link'}
            </Button>
          </div>
        </div>

        {/* View Poll Link */}
        <div
          style={{
            fontFamily: typography.fontFamily,
            fontSize: typography.body.fontSize,
            fontWeight: typography.button.fontWeight,
            color: colors.primary,
            opacity: linkCardOpacity,
          }}
        >
          View Poll
        </div>
      </div>
    </AbsoluteFill>
  );
};
