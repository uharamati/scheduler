import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate, Sequence } from 'remotion';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Checkbox } from '../components/Checkbox';
import { TimezoneInfoBanner } from '../components/TimezoneInfoBanner';
import { TimezoneBadge } from '../components/TimezoneBadge';
import { TimezoneModal } from '../components/TimezoneModal';
import { colors, typography, spacing, borderRadius } from '../components/DesignTokens';

export const Scene3_RespondToPoll: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = spring({
    frame: frame - 10,
    fps,
    config: { damping: 200 },
  });

  const badgeOpacity = spring({
    frame: frame - 15,
    fps,
    config: { damping: 200 },
  });

  const bannerOpacity = spring({
    frame: frame - 20,
    fps,
    config: { damping: 200 },
  });

  const cardOpacity = spring({
    frame: frame - 25,
    fps,
    config: { damping: 200 },
  });

  const nameOpacity = spring({
    frame: frame - 35,
    fps,
    config: { damping: 200 },
  });

  // Checkboxes appear and get checked
  const slot1Opacity = spring({ frame: frame - 50, fps, config: { damping: 200 } });
  const slot2Opacity = spring({ frame: frame - 55, fps, config: { damping: 200 } });
  const slot3Opacity = spring({ frame: frame - 60, fps, config: { damping: 200 } });

  const slot1Checked = frame > 70;
  const slot2Checked = false;
  const slot3Checked = frame > 80;

  const buttonOpacity = spring({
    frame: frame - 90,
    fps,
    config: { damping: 200 },
  });

  // Success message
  const successVisible = frame > 110;
  const successOpacity = spring({
    frame: frame - 110,
    fps,
    config: { damping: 200 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.surface }}>
      <Header />

      {/* Page Container */}
      <div
        style={{
          maxWidth: '720px',
          margin: '0 auto',
          padding: '48px 32px',
        }}
      >
        {/* Meeting Info */}
        <div style={{ marginBottom: spacing.xl, opacity: titleOpacity }}>
          <h1
            style={{
              fontFamily: typography.fontFamily,
              fontSize: typography.h1.fontSize,
              fontWeight: typography.h1.fontWeight,
              color: colors.textPrimary,
              margin: 0,
              marginBottom: spacing.sm,
            }}
          >
            Team Standup
          </h1>

          {/* Participant Badge */}
          <div style={{ opacity: badgeOpacity }}>
            <span
              style={{
                display: 'inline-block',
                backgroundColor: colors.primaryLight,
                color: colors.primary,
                fontSize: typography.bodySmall.fontSize,
                fontWeight: 500,
                padding: '4px 12px',
                borderRadius: borderRadius.pill,
              }}
            >
              2 responses
            </span>
          </div>
        </div>

        {/* Timezone Info Banner */}
        <div style={{ opacity: bannerOpacity }}>
          <TimezoneInfoBanner timezoneAbbreviation="GMT" />
        </div>

        {/* Response Form */}
        {!successVisible && (
          <Card style={{ opacity: cardOpacity }}>
            <div style={{ opacity: nameOpacity }}>
              <Input
                label="Your Name"
                value="Alice"
                placeholder="Enter your name"
                style={{ marginBottom: spacing.xl }}
              />
            </div>

            {/* Divider */}
            <div
              style={{
                height: '1px',
                backgroundColor: colors.border,
                margin: `${spacing.xl} 0`,
                opacity: nameOpacity,
              }}
            />

            {/* Section Label */}
            <div
              style={{
                fontFamily: typography.fontFamily,
                fontSize: typography.h3.fontSize,
                fontWeight: typography.h3.fontWeight,
                color: colors.textPrimary,
                marginBottom: spacing.lg,
                opacity: slot1Opacity,
              }}
            >
              Select your available times
            </div>

            {/* Time Slots */}
            <div style={{ marginBottom: spacing.xl }}>
              <div style={{ opacity: slot1Opacity }}>
                <Checkbox
                  label={
                    <span>
                      Mon, Jan 15 — 3:00 PM to 4:00 PM
                      <TimezoneBadge abbreviation="GMT" style={{ marginLeft: '8px' }} />
                    </span>
                  }
                  checked={slot1Checked}
                  badge="2"
                  badgeColor="green"
                />
              </div>
              <div style={{ opacity: slot2Opacity }}>
                <Checkbox
                  label={
                    <span>
                      Tue, Jan 16 — 7:00 PM to 8:00 PM
                      <TimezoneBadge abbreviation="GMT" style={{ marginLeft: '8px' }} />
                    </span>
                  }
                  checked={slot2Checked}
                  badge="1"
                  badgeColor="green"
                />
              </div>
              <div style={{ opacity: slot3Opacity }}>
                <Checkbox
                  label={
                    <span>
                      Wed, Jan 17 — 9:00 PM to 10:00 PM
                      <TimezoneBadge abbreviation="GMT" style={{ marginLeft: '8px' }} />
                    </span>
                  }
                  checked={slot3Checked}
                  badge="2"
                  badgeColor="green"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div style={{ opacity: buttonOpacity }}>
              <Button fullWidth>Submit My Availability</Button>
            </div>
          </Card>
        )}

        {/* Success Message */}
        {successVisible && (
          <Card
            style={{
              textAlign: 'center',
              padding: '48px 24px',
              opacity: successOpacity,
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: colors.successLight,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto',
                marginBottom: spacing.lg,
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12L10 17L19 8"
                  stroke={colors.success}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <p
              style={{
                fontFamily: typography.fontFamily,
                fontSize: typography.body.fontSize,
                color: colors.textPrimary,
                margin: 0,
                marginBottom: spacing.lg,
              }}
            >
              Thanks, Alice! Your availability has been recorded.
            </p>

            <div
              style={{
                fontFamily: typography.fontFamily,
                fontSize: typography.body.fontSize,
                fontWeight: typography.button.fontWeight,
                color: colors.primary,
              }}
            >
              View full results
            </div>
          </Card>
        )}
      </div>

      {/* Timezone Modal - appears briefly when user clicks "Change" */}
      <TimezoneModal startFrame={65} durationInFrames={35} />
    </AbsoluteFill>
  );
};
