import React from 'react';
import { Sequence, useVideoConfig, AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Scene1_CreatePoll } from './scenes/Scene1_CreatePoll';
import { Scene2_ShareLink } from './scenes/Scene2_ShareLink';
import { Scene3_RespondToPoll } from './scenes/Scene3_RespondToPoll';
import { Scene4_ViewResults } from './scenes/Scene4_ViewResults';

export const MainComposition: React.FC = () => {
  const frame = useCurrentFrame();

  // Scene durations (in frames at 30fps)
  const scene1Duration = 130; // ~4.3 seconds - Create Poll
  const scene2Duration = 100; // ~3.3 seconds - Share Link
  const scene3Duration = 140; // ~4.7 seconds - Respond to Poll
  const scene4Duration = 110; // ~3.7 seconds - View Results

  const transitionDuration = 15; // 0.5 second cross-fade

  // Calculate scene start times
  const scene2Start = scene1Duration - transitionDuration;
  const scene3Start = scene2Start + scene2Duration - transitionDuration;
  const scene4Start = scene3Start + scene3Duration - transitionDuration;

  // Helper function for cross-fade opacity
  const getSceneOpacity = (sceneStart: number, sceneDuration: number) => {
    // Fade in
    const fadeIn = interpolate(
      frame,
      [sceneStart, sceneStart + transitionDuration],
      [0, 1],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      }
    );

    // Fade out
    const fadeOut = interpolate(
      frame,
      [
        sceneStart + sceneDuration - transitionDuration,
        sceneStart + sceneDuration,
      ],
      [1, 0],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      }
    );

    return Math.min(fadeIn, fadeOut);
  };

  return (
    <AbsoluteFill>
      {/* Scene 1: Create Poll */}
      <Sequence from={0} durationInFrames={scene1Duration}>
        <AbsoluteFill style={{ opacity: getSceneOpacity(0, scene1Duration) }}>
          <Scene1_CreatePoll />
        </AbsoluteFill>
      </Sequence>

      {/* Scene 2: Share Link */}
      <Sequence from={scene2Start} durationInFrames={scene2Duration}>
        <AbsoluteFill style={{ opacity: getSceneOpacity(scene2Start, scene2Duration) }}>
          <Scene2_ShareLink />
        </AbsoluteFill>
      </Sequence>

      {/* Scene 3: Respond to Poll */}
      <Sequence from={scene3Start} durationInFrames={scene3Duration}>
        <AbsoluteFill style={{ opacity: getSceneOpacity(scene3Start, scene3Duration) }}>
          <Scene3_RespondToPoll />
        </AbsoluteFill>
      </Sequence>

      {/* Scene 4: View Results */}
      <Sequence from={scene4Start} durationInFrames={scene4Duration}>
        <AbsoluteFill style={{ opacity: getSceneOpacity(scene4Start, scene4Duration) }}>
          <Scene4_ViewResults />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
