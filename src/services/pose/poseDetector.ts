/**
 * Pose Detector Adapter
 * Converts MoveNet SinglePose Lightning (17 COCO keypoints) or BlazePose/MediaPipe
 * raw tensor outputs into standard PoseLandmarks and skeleton connections.
 */

import { PoseLandmarks, Point3D } from './types';

export const MIN_KEYPOINT_CONFIDENCE = 0.22;

export type SkeletonConnection = [keyof PoseLandmarks, keyof PoseLandmarks];

export const POSE_SKELETON_CONNECTIONS: SkeletonConnection[] = [
  ['leftEye', 'nose'],
  ['rightEye', 'nose'],
  ['leftEar', 'leftEye'],
  ['rightEar', 'rightEye'],
  ['nose', 'leftShoulder'],
  ['nose', 'rightShoulder'],
  ['leftShoulder', 'rightShoulder'],
  ['leftShoulder', 'leftHip'],
  ['rightShoulder', 'rightHip'],
  ['leftHip', 'rightHip'],
  ['leftShoulder', 'leftElbow'],
  ['leftElbow', 'leftWrist'],
  ['rightShoulder', 'rightElbow'],
  ['rightElbow', 'rightWrist'],
  ['leftHip', 'leftKnee'],
  ['leftKnee', 'leftAnkle'],
  ['rightHip', 'rightKnee'],
  ['rightKnee', 'rightAnkle'],
  ['leftAnkle', 'leftFootIndex'],
  ['rightAnkle', 'rightFootIndex'],
];

export const POSE_VISIBLE_KEYPOINTS: (keyof PoseLandmarks)[] = [
  'nose',
  'leftEye',
  'rightEye',
  'leftShoulder',
  'rightShoulder',
  'leftElbow',
  'rightElbow',
  'leftWrist',
  'rightWrist',
  'leftHip',
  'rightHip',
  'leftKnee',
  'rightKnee',
  'leftAnkle',
  'rightAnkle',
];

function hasVisibleBody(landmarks: PoseLandmarks): boolean {
  const bodyPoints = [
    landmarks.leftShoulder,
    landmarks.rightShoulder,
    landmarks.leftElbow,
    landmarks.rightElbow,
    landmarks.leftWrist,
    landmarks.rightWrist,
    landmarks.leftHip,
    landmarks.rightHip,
    landmarks.leftKnee,
    landmarks.rightKnee,
  ];
  const visibleCount = bodyPoints.filter(
    (pt) => (pt.visibility ?? 0) >= MIN_KEYPOINT_CONFIDENCE
  ).length;
  return visibleCount >= 3;
}

export class PoseDetector {
  /**
   * Parses MoveNet SinglePose Lightning output tensor [1, 1, 17, 3]
   * laid out as 51 floats: [y, x, score] per COCO keypoint.
   */
  public static parseMoveNetLandmarks(raw51: ArrayLike<number>): PoseLandmarks | null {
    if (!raw51 || raw51.length < 51) {
      return null;
    }

    const kp = (idx: number): Point3D => {
      const base = idx * 3;
      const y = Number(raw51[base]) || 0;
      const x = Number(raw51[base + 1]) || 0;
      const score = Number(raw51[base + 2]) || 0;
      return {
        x: Math.max(0, Math.min(1, x)),
        y: Math.max(0, Math.min(1, y)),
        visibility: Math.max(0, Math.min(1, score)),
      };
    };

    const landmarks: PoseLandmarks = {
      nose: kp(0),
      leftEye: kp(1),
      rightEye: kp(2),
      leftEar: kp(3),
      rightEar: kp(4),
      leftShoulder: kp(5),
      rightShoulder: kp(6),
      leftElbow: kp(7),
      rightElbow: kp(8),
      leftWrist: kp(9),
      rightWrist: kp(10),
      leftHip: kp(11),
      rightHip: kp(12),
      leftKnee: kp(13),
      rightKnee: kp(14),
      leftAnkle: kp(15),
      rightAnkle: kp(16),
    };

    return hasVisibleBody(landmarks) ? landmarks : null;
  }

  /**
   * Maps raw [x, y, z, visibility] array from BlazePose/MediaPipe 33-point model
   * into a typed PoseLandmarks structure.
   */
  public static parseMediaPipeLandmarks(rawKeypoints: number[][]): PoseLandmarks | null {
    if (!rawKeypoints || rawKeypoints.length < 29) {
      return null;
    }

    const toPt = (idx: number): Point3D => {
      const kp = rawKeypoints[idx] || [0, 0, 0, 0];
      return {
        x: Math.max(0, Math.min(1, kp[0] ?? 0)),
        y: Math.max(0, Math.min(1, kp[1] ?? 0)),
        z: kp[2] ?? 0,
        visibility: Math.max(0, Math.min(1, kp[3] ?? 1.0)),
      };
    };

    const landmarks: PoseLandmarks = {
      nose: toPt(0),
      leftEye: toPt(2),
      rightEye: toPt(5),
      leftEar: toPt(7),
      rightEar: toPt(8),
      leftShoulder: toPt(11),
      rightShoulder: toPt(12),
      leftElbow: toPt(13),
      rightElbow: toPt(14),
      leftWrist: toPt(15),
      rightWrist: toPt(16),
      leftHip: toPt(23),
      rightHip: toPt(24),
      leftKnee: toPt(25),
      rightKnee: toPt(26),
      leftAnkle: toPt(27),
      rightAnkle: toPt(28),
      leftHeel: rawKeypoints[29] ? toPt(29) : undefined,
      rightHeel: rawKeypoints[30] ? toPt(30) : undefined,
      leftFootIndex: rawKeypoints[31] ? toPt(31) : undefined,
      rightFootIndex: rawKeypoints[32] ? toPt(32) : undefined,
    };

    return hasVisibleBody(landmarks) ? landmarks : null;
  }
}
