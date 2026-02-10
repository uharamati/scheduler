import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig } from 'remotion';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { TimezoneSelector } from '../components/TimezoneSelector';
import { colors, typography, spacing } from '../components/DesignTokens';

export const Scene1_CreatePoll: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Stagger animations for form elements
  const titleOpacity = spring({
    frame: frame - 10,
    fps,
    config: { damping: 200 },
  });

  const formOpacity = spring({
    frame: frame - 20,
    fps,
    config: { damping: 200 },
  });

  const slot1Opacity = spring({
    frame: frame - 40,
    fps,
    config: { damping: 200 },
  });

  const slot2Opacity = spring({
    frame: frame - 50,
    fps,
    config: { damping: 200 },
  });

  const slot3Opacity = spring({
    frame: frame - 60,
    fps,
    config: { damping: 200 },
  });

  const timezoneOpacity = spring({
    frame: frame - 35,
    fps,
    config: { damping: 200 },
  });

  const buttonOpacity = spring({
    frame: frame - 80,
    fps,
    config: { damping: 200 },
  });

  // Annotation appears near end
  const annotationOpacity = interpolate(frame, [100, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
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
          opacity: titleOpacity,
        }}
      >
        {/* Page Title */}
        <h1
          style={{
            fontFamily: typography.fontFamily,
            fontSize: typography.h1.fontSize,
            fontWeight: typography.h1.fontWeight,
            lineHeight: typography.h1.lineHeight,
            color: colors.textPrimary,
            margin: 0,
            marginBottom: spacing.sm,
          }}
        >
          Schedule a Meeting
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: typography.fontFamily,
            fontSize: typography.body.fontSize,
            color: colors.textSecondary,
            margin: 0,
            marginBottom: spacing['2xl'],
          }}
        >
          Pick some times, share the link, find out when everyone is free.
        </p>

        {/* Form Card */}
        <Card style={{ opacity: formOpacity }}>
          <Input
            label="Meeting Title"
            value="Team Standup"
            placeholder="e.g., Team Standup, Dinner with friends"
            style={{ marginBottom: spacing.xl }}
          />

          {/* Timezone Selector */}
          <div style={{ opacity: timezoneOpacity }}>
            <TimezoneSelector selectedTimezone="New York (UTC-5)" />
          </div>

          {/* Divider */}
          <div
            style={{
              height: '1px',
              backgroundColor: colors.border,
              margin: `${spacing.xl} 0`,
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
            }}
          >
            Proposed Times
          </div>

          {/* Time Slot 1 */}
          <div style={{ marginBottom: spacing.md, opacity: slot1Opacity }}>
            <div style={{ display: 'flex', gap: spacing.md }}>
              <Input type="date" value="Mon, Jan 15" style={{ flex: 1 }} />
              <Input type="time" value="10:00 AM" style={{ width: '140px' }} />
              <Input type="time" value="11:00 AM" style={{ width: '140px' }} />
            </div>
          </div>

          {/* Time Slot 2 */}
          <div style={{ marginBottom: spacing.md, opacity: slot2Opacity }}>
            <div style={{ display: 'flex', gap: spacing.md }}>
              <Input type="date" value="Tue, Jan 16" style={{ flex: 1 }} />
              <Input type="time" value="2:00 PM" style={{ width: '140px' }} />
              <Input type="time" value="3:00 PM" style={{ width: '140px' }} />
            </div>
          </div>

          {/* Time Slot 3 */}
          <div style={{ marginBottom: spacing.xl, opacity: slot3Opacity }}>
            <div style={{ display: 'flex', gap: spacing.md }}>
              <Input type="date" value="Wed, Jan 17" style={{ flex: 1 }} />
              <Input type="time" value="4:00 PM" style={{ width: '140px' }} />
              <Input type="time" value="5:00 PM" style={{ width: '140px' }} />
            </div>
          </div>

          {/* Divider */}
          <div
            style={{
              height: '1px',
              backgroundColor: colors.border,
              margin: `${spacing.xl} 0`,
              opacity: buttonOpacity,
            }}
          />

          {/* Create Poll Button */}
          <div style={{ opacity: buttonOpacity }}>
            <Button fullWidth>Create Poll</Button>
          </div>
        </Card>

        {/* Annotation */}
        <div
          style={{
            position: 'absolute',
            top: '180px',
            right: '80px',
            opacity: annotationOpacity,
            transform: `translateY(${interpolate(annotationOpacity, [0, 1], [10, 0])}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: colors.primary,
              color: 'white',
              padding: '8px 16px',
              borderRadius: '8px',
              fontFamily: typography.fontFamily,
              fontSize: '14px',
              fontWeight: 500,
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
            }}
          >
            No login required!
          </div>
          {/* Arrow */}
          <div
            style={{
              position: 'absolute',
              left: '-8px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: 0,
              height: 0,
              borderTop: '6px solid transparent',
              borderBottom: '6px solid transparent',
              borderRight: `8px solid ${colors.primary}`,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
