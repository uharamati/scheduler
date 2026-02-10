import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { TimezoneInfoBanner } from '../components/TimezoneInfoBanner';
import { TimezoneBadge } from '../components/TimezoneBadge';
import { colors, typography, spacing, borderRadius } from '../components/DesignTokens';

export const Scene4_ViewResults: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = spring({
    frame: frame - 10,
    fps,
    config: { damping: 200 },
  });

  const bannerOpacity = spring({
    frame: frame - 18,
    fps,
    config: { damping: 200 },
  });

  const highlightOpacity = spring({
    frame: frame - 25,
    fps,
    config: { damping: 200 },
  });

  const tableOpacity = spring({
    frame: frame - 40,
    fps,
    config: { damping: 200 },
  });

  const actionsOpacity = spring({
    frame: frame - 80,
    fps,
    config: { damping: 200 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.surface }}>
      <Header />

      {/* Page Container - wider for results */}
      <div
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '48px 32px',
        }}
      >
        {/* Title */}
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
          <p
            style={{
              fontFamily: typography.fontFamily,
              fontSize: typography.body.fontSize,
              color: colors.textSecondary,
              margin: 0,
            }}
          >
            3 participants
          </p>
        </div>

        {/* Timezone Info Banner */}
        <div style={{ opacity: bannerOpacity }}>
          <TimezoneInfoBanner timezoneAbbreviation="GMT" />
        </div>

        {/* Best Time Highlight */}
        <div
          style={{
            backgroundColor: colors.successLight,
            border: `1px solid #BBF7D0`,
            borderRadius: borderRadius.large,
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: spacing.md,
            marginBottom: spacing.xl,
            opacity: highlightOpacity,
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
          <div
            style={{
              fontFamily: typography.fontFamily,
              fontSize: typography.body.fontSize,
              color: colors.success,
            }}
          >
            Best time: <strong>Mon, Jan 15 — 3:00 PM to 4:00 PM</strong>
            <TimezoneBadge abbreviation="GMT" /> or{' '}
            <strong>Wed, Jan 17 — 9:00 PM to 10:00 PM</strong>
            <TimezoneBadge abbreviation="GMT" /> (3 out of 3 available)
          </div>
        </div>

        {/* Results Table */}
        <div
          style={{
            backgroundColor: colors.background,
            border: `1px solid ${colors.border}`,
            borderRadius: borderRadius.large,
            overflow: 'hidden',
            marginBottom: spacing.xl,
            opacity: tableOpacity,
          }}
        >
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontFamily: typography.fontFamily,
            }}
          >
            <thead>
              <tr style={{ backgroundColor: colors.surface }}>
                <th
                  style={{
                    padding: '12px 16px',
                    textAlign: 'left',
                    fontWeight: 500,
                    fontSize: '14px',
                    color: colors.textSecondary,
                    borderBottom: `1px solid ${colors.border}`,
                    minWidth: '140px',
                  }}
                ></th>
                <th
                  style={{
                    padding: '12px 16px',
                    textAlign: 'center',
                    minWidth: '160px',
                    borderBottom: `1px solid ${colors.border}`,
                    backgroundColor: colors.primaryLight,
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: '13px' }}>Mon, Jan 15</div>
                  <div style={{ fontSize: '12px', color: colors.textSecondary }}>
                    3:00-4:00 PM
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <TimezoneBadge abbreviation="GMT" style={{ fontSize: '11px' }} />
                  </div>
                </th>
                <th
                  style={{
                    padding: '12px 16px',
                    textAlign: 'center',
                    minWidth: '160px',
                    borderBottom: `1px solid ${colors.border}`,
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: '13px' }}>Tue, Jan 16</div>
                  <div style={{ fontSize: '12px', color: colors.textSecondary }}>
                    7:00-8:00 PM
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <TimezoneBadge abbreviation="GMT" style={{ fontSize: '11px' }} />
                  </div>
                </th>
                <th
                  style={{
                    padding: '12px 16px',
                    textAlign: 'center',
                    minWidth: '160px',
                    borderBottom: `1px solid ${colors.border}`,
                    backgroundColor: colors.primaryLight,
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: '13px' }}>Wed, Jan 17</div>
                  <div style={{ fontSize: '12px', color: colors.textSecondary }}>
                    9:00-10:00 PM
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <TimezoneBadge abbreviation="GMT" style={{ fontSize: '11px' }} />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {/* Alice */}
              <tr>
                <td
                  style={{
                    padding: '10px 16px',
                    fontWeight: 500,
                    fontSize: '14px',
                    borderBottom: `1px solid ${colors.border}`,
                  }}
                >
                  Alice
                </td>
                <td
                  style={{
                    padding: '10px 16px',
                    textAlign: 'center',
                    borderBottom: `1px solid ${colors.border}`,
                    backgroundColor: colors.primaryLight,
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '32px',
                      height: '32px',
                      borderRadius: '6px',
                      backgroundColor: colors.successLight,
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4 10L8 14L16 6"
                        stroke={colors.success}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </td>
                <td
                  style={{
                    padding: '10px 16px',
                    textAlign: 'center',
                    borderBottom: `1px solid ${colors.border}`,
                  }}
                >
                  —
                </td>
                <td
                  style={{
                    padding: '10px 16px',
                    textAlign: 'center',
                    borderBottom: `1px solid ${colors.border}`,
                    backgroundColor: colors.primaryLight,
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '32px',
                      height: '32px',
                      borderRadius: '6px',
                      backgroundColor: colors.successLight,
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4 10L8 14L16 6"
                        stroke={colors.success}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </td>
              </tr>

              {/* Bob */}
              <tr>
                <td
                  style={{
                    padding: '10px 16px',
                    fontWeight: 500,
                    fontSize: '14px',
                    borderBottom: `1px solid ${colors.border}`,
                  }}
                >
                  Bob
                </td>
                <td
                  style={{
                    padding: '10px 16px',
                    textAlign: 'center',
                    borderBottom: `1px solid ${colors.border}`,
                    backgroundColor: colors.primaryLight,
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '32px',
                      height: '32px',
                      borderRadius: '6px',
                      backgroundColor: colors.successLight,
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4 10L8 14L16 6"
                        stroke={colors.success}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </td>
                <td
                  style={{
                    padding: '10px 16px',
                    textAlign: 'center',
                    borderBottom: `1px solid ${colors.border}`,
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '32px',
                      height: '32px',
                      borderRadius: '6px',
                      backgroundColor: colors.successLight,
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4 10L8 14L16 6"
                        stroke={colors.success}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </td>
                <td
                  style={{
                    padding: '10px 16px',
                    textAlign: 'center',
                    borderBottom: `1px solid ${colors.border}`,
                    backgroundColor: colors.primaryLight,
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '32px',
                      height: '32px',
                      borderRadius: '6px',
                      backgroundColor: colors.successLight,
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4 10L8 14L16 6"
                        stroke={colors.success}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </td>
              </tr>

              {/* Carol */}
              <tr>
                <td
                  style={{
                    padding: '10px 16px',
                    fontWeight: 500,
                    fontSize: '14px',
                    borderBottom: `2px solid ${colors.border}`,
                  }}
                >
                  Carol
                </td>
                <td
                  style={{
                    padding: '10px 16px',
                    textAlign: 'center',
                    borderBottom: `2px solid ${colors.border}`,
                    backgroundColor: colors.primaryLight,
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '32px',
                      height: '32px',
                      borderRadius: '6px',
                      backgroundColor: colors.successLight,
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4 10L8 14L16 6"
                        stroke={colors.success}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </td>
                <td
                  style={{
                    padding: '10px 16px',
                    textAlign: 'center',
                    borderBottom: `2px solid ${colors.border}`,
                  }}
                >
                  —
                </td>
                <td
                  style={{
                    padding: '10px 16px',
                    textAlign: 'center',
                    borderBottom: `2px solid ${colors.border}`,
                    backgroundColor: colors.primaryLight,
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '32px',
                      height: '32px',
                      borderRadius: '6px',
                      backgroundColor: colors.successLight,
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4 10L8 14L16 6"
                        stroke={colors.success}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </td>
              </tr>

              {/* Total Row */}
              <tr style={{ backgroundColor: colors.surface }}>
                <td
                  style={{
                    padding: '10px 16px',
                    fontWeight: 600,
                    fontSize: '14px',
                  }}
                >
                  Total
                </td>
                <td
                  style={{
                    padding: '10px 16px',
                    textAlign: 'center',
                    fontWeight: 700,
                    fontSize: '14px',
                    color: colors.success,
                    backgroundColor: colors.primaryLight,
                  }}
                >
                  3
                </td>
                <td
                  style={{
                    padding: '10px 16px',
                    textAlign: 'center',
                    fontWeight: 600,
                    fontSize: '14px',
                  }}
                >
                  1
                </td>
                <td
                  style={{
                    padding: '10px 16px',
                    textAlign: 'center',
                    fontWeight: 700,
                    fontSize: '14px',
                    color: colors.success,
                    backgroundColor: colors.primaryLight,
                  }}
                >
                  3
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Action Buttons */}
        <div
          style={{
            display: 'flex',
            gap: spacing.md,
            opacity: actionsOpacity,
          }}
        >
          <Button variant="secondary">Share Link</Button>
        </div>
      </div>
    </AbsoluteFill>
  );
};
