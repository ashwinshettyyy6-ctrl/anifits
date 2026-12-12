/**
 * Pose Detection and Landmark Types
 * Compatible with MediaPipe / BlazePose 33 Keypoint Topology
 */

export interface Point3D {
  x: number;
  y: number;
  z?: number;
  visibility?: number;
}

export interface PoseLandmarks {
  nose?: Point3D;
  leftEye?: Point3D;
  rightEye?: Point3D;
  leftEar?: Point3D;
  rightEar?: Point3D;
  leftShoulder: Point3D;
  rightShoulder: Point3D;
  leftElbow: Point3D;
  rightElbow: Point3D;
  leftWrist: Point3D;
  rightWrist: Point3D;
  leftHip: Point3D;
  rightHip: Point3D;
  leftKnee: Point3D;
  rightKnee: Point3D;
  leftAnkle: Point3D;
  rightAnkle: Point3D;
  leftHeel?: Point3D;
  rightHeel?: Point3D;
  leftFootIndex?: Point3D;
  rightFootIndex?: Point3D;
}

export type ExerciseType =
  | 'pushup'
  | 'squat'
  | 'plank'
  | 'jumping_jack'
  | 'hinge'
  | 'press_curl_row'
  | 'core_rep';

export type RepStage = 'up' | 'down' | 'transition' | 'neutral';

export interface FormEvaluationResult {
  exercise: ExerciseType;
  reps: number;
  stage: RepStage;
  isRepCompleted: boolean;
  isPostureCorrect: boolean;
  postureStatus: 'correct' | 'wrong' | 'none';
  feedback: string;
  formScore: number; // 0 to 100
  elbowAngleLeft?: number;
  elbowAngleRight?: number;
  kneeAngleLeft?: number;
  kneeAngleRight?: number;
  spineAngle?: number;
}
