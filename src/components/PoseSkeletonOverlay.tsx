import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Line, Circle } from 'react-native-svg';
import {
  POSE_SKELETON_CONNECTIONS,
  POSE_VISIBLE_KEYPOINTS,
  MIN_KEYPOINT_CONFIDENCE,
} from '../services/pose/poseDetector';
import { PoseLandmarks } from '../services/pose/types';

export interface PoseSkeletonOverlayProps {
  landmarks: PoseLandmarks | null;
  width: number;
  height: number;
  wireColor: string;
  wireGlowColor: string;
  projectPoint?: (nx: number, ny: number) => { px: number; py: number };
}

export const PoseSkeletonOverlay: React.FC<PoseSkeletonOverlayProps> = ({
  landmarks,
  width,
  height,
  wireColor,
  wireGlowColor,
  projectPoint,
}) => {
  if (!landmarks || width <= 0 || height <= 0) {
    return null;
  }

  const project =
    projectPoint ?? ((nx: number, ny: number) => ({ px: nx * width, py: ny * height }));

  return (
    <Svg
      style={StyleSheet.absoluteFill}
      width={width}
      height={height}
      pointerEvents="none"
    >
      {POSE_SKELETON_CONNECTIONS.map(([aKey, bKey]) => {
        const a = landmarks[aKey];
        const b = landmarks[bKey];
        if (
          !a ||
          !b ||
          (a.visibility ?? 0) < MIN_KEYPOINT_CONFIDENCE ||
          (b.visibility ?? 0) < MIN_KEYPOINT_CONFIDENCE
        ) {
          return null;
        }
        const p1 = project(a.x, a.y);
        const p2 = project(b.x, b.y);
        return (
          <React.Fragment key={`${aKey}-${bKey}`}>
            <Line
              x1={p1.px}
              y1={p1.py}
              x2={p2.px}
              y2={p2.py}
              stroke={wireGlowColor}
              strokeWidth={8}
              strokeLinecap="round"
            />
            <Line
              x1={p1.px}
              y1={p1.py}
              x2={p2.px}
              y2={p2.py}
              stroke={wireColor}
              strokeWidth={3}
              strokeLinecap="round"
            />
          </React.Fragment>
        );
      })}
      {POSE_VISIBLE_KEYPOINTS.map((kKey) => {
        const pt = landmarks[kKey];
        if (!pt || (pt.visibility ?? 0) < MIN_KEYPOINT_CONFIDENCE) {
          return null;
        }
        const { px, py } = project(pt.x, pt.y);
        return (
          <Circle
            key={kKey}
            cx={px}
            cy={py}
            r={5}
            fill="#FFFFFF"
            stroke={wireColor}
            strokeWidth={2.5}
          />
        );
      })}
    </Svg>
  );
};

export default PoseSkeletonOverlay;
