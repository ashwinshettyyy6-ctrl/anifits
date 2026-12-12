/**
 * On-Device Pose Estimation & Repetition Counting Engine
 * Enforces strict movement-specific posture gates so push-ups only count
 * push-ups, squats only count squats, hinges only count hinges, etc.
 */

import { PoseLandmarks, FormEvaluationResult, Point3D, ExerciseType, RepStage } from './types';
import { MIN_KEYPOINT_CONFIDENCE } from './poseDetector';

const ANGLE_EMA_ALPHA = 0.55;
const POS_EMA_ALPHA = 0.5;
const MIN_REP_INTERVAL_MS = 450;

export function calculateAngle(a: Point3D, b: Point3D, c: Point3D): number {
  const bax = a.x - b.x;
  const bay = a.y - b.y;
  const bcx = c.x - b.x;
  const bcy = c.y - b.y;

  const magA = Math.hypot(bax, bay);
  const magC = Math.hypot(bcx, bcy);
  if (magA < 1e-5 || magC < 1e-5) {
    return 180;
  }

  const cosTheta = Math.max(-1, Math.min(1, (bax * bcx + bay * bcy) / (magA * magC)));
  return (Math.acos(cosTheta) * 180) / Math.PI;
}

function isVisible(p?: Point3D, minScore: number = MIN_KEYPOINT_CONFIDENCE): p is Point3D {
  return Boolean(p && (p.visibility ?? 0) >= minScore);
}

function avgVisibleY(points: Array<Point3D | undefined>): number | undefined {
  const ys: number[] = [];
  for (const p of points) {
    if (isVisible(p)) ys.push(p.y);
  }
  if (ys.length === 0) return undefined;
  return ys.reduce((a, b) => a + b, 0) / ys.length;
}

function measureTorsoTilt(landmarks: PoseLandmarks): { dx: number; dy: number } | null {
  const sy = avgVisibleY([landmarks.leftShoulder, landmarks.rightShoulder]);
  const hy = avgVisibleY([landmarks.leftHip, landmarks.rightHip]);
  const sxPts = [landmarks.leftShoulder, landmarks.rightShoulder].filter((p) => isVisible(p));
  const hxPts = [landmarks.leftHip, landmarks.rightHip].filter((p) => isVisible(p));
  if (sy === undefined || hy === undefined || sxPts.length === 0 || hxPts.length === 0) {
    return null;
  }
  const sx = sxPts.reduce((a, p) => a + p.x, 0) / sxPts.length;
  const hx = hxPts.reduce((a, p) => a + p.x, 0) / hxPts.length;
  return { dx: Math.abs(sx - hx), dy: Math.abs(sy - hy) };
}

export class ExerciseRepTracker {
  private exercise: ExerciseType = 'pushup';
  private isHorizontalHold: boolean = true;
  private reps: number = 0;
  private stage: RepStage = 'neutral';
  private enteredDownByAngle: boolean = false;
  private smoothedAngle: number | null = null;
  private smoothedY: number | null = null;
  private topY: number = 0.45;
  private bottomY: number = 0.55;
  private hasYBaseline: boolean = false;
  private lastRepTimestamp: number = 0;
  private plankAccumMs: number = 0;
  private lastPlankTickMs: number = 0;

  constructor(exerciseName: string = 'Standard Push Up') {
    this.setExercise(exerciseName);
  }

  public setExercise(exerciseName: string): void {
    const lower = exerciseName.toLowerCase();
    this.isHorizontalHold =
      lower.includes('plank') ||
      lower.includes('hollow') ||
      lower.includes('dead bug') ||
      lower.includes('bird dog') ||
      lower.includes('bird-dog');

    if (
      lower.includes('plank') ||
      lower.includes('wall sit') ||
      lower.includes('hollow') ||
      lower.includes('isometric') ||
      lower.includes('carry') ||
      lower.includes('hold') ||
      lower.includes('dead bug') ||
      lower.includes('bird dog') ||
      lower.includes('bird-dog') ||
      lower.includes('stretch') ||
      lower.includes('mobility') ||
      lower.includes('flow') ||
      lower.includes('walk') ||
      lower.includes('jog') ||
      lower.includes('treadmill run') ||
      lower.includes('spin') ||
      lower.includes('cycling') ||
      lower.includes('bike') ||
      lower.includes('elliptical') ||
      lower.includes('rowing')
    ) {
      this.exercise = 'plank';
    } else if (
      (lower.includes('jumping') ||
        lower.includes('jack') ||
        lower.includes('lateral raise') ||
        lower.includes('lateral shoulder raise') ||
        lower.includes('shoulder lateral raise') ||
        lower.includes('lateral delt') ||
        lower.includes('front raise') ||
        lower.includes('delt raise') ||
        lower.includes('fly') ||
        lower.includes('crossover') ||
        lower.includes('pull-apart') ||
        lower.includes('shadowbox') ||
        lower.includes('dislocate')) &&
      !lower.includes('push') &&
      !lower.includes('lunge') &&
      !lower.includes('squat')
    ) {
      this.exercise = 'jumping_jack';
    } else if (
      lower.includes('deadlift') ||
      lower.includes('rdl') ||
      lower.includes('hinge') ||
      lower.includes('good-morning') ||
      lower.includes('good morning') ||
      lower.includes('hip thrust') ||
      lower.includes('glute bridge') ||
      lower.includes('hip bridge') ||
      lower.includes('leg bridge') ||
      lower.includes('swing')
    ) {
      this.exercise = 'hinge';
    } else if (
      lower.includes('sit-up') ||
      lower.includes('situp') ||
      lower.includes('crunch') ||
      lower.includes('knee raise') ||
      lower.includes('knee drive') ||
      lower.includes('knee tuck') ||
      lower.includes('leg raise') ||
      lower.includes('leg lift') ||
      lower.includes('toes-to-bar') ||
      lower.includes('wiper') ||
      lower.includes('climber') ||
      lower.includes('flutter') ||
      lower.includes('high knee') ||
      lower.includes('high-knee')
    ) {
      this.exercise = 'core_rep';
    } else if (
      lower.includes('squat') ||
      lower.includes('lunge') ||
      lower.includes('calf') ||
      lower.includes('jump') ||
      lower.includes('burpee') ||
      lower.includes('leg press') ||
      lower.includes('leg curl') ||
      lower.includes('hamstring curl') ||
      lower.includes('leg extension') ||
      lower.includes('sprint') ||
      lower.includes('step-up') ||
      lower.includes('step up') ||
      lower.includes('woodchop')
    ) {
      this.exercise = 'squat';
    } else if (
      lower.includes('push') ||
      lower.includes('dip') ||
      lower.includes('floor press')
    ) {
      this.exercise = 'pushup';
    } else {
      // Overhead press, bench press, rows, pull-ups, chin-ups, bicep curls, tricep pushdowns
      this.exercise = 'press_curl_row';
    }
    this.reset();
  }

  public reset(): void {
    this.reps = 0;
    this.stage = 'neutral';
    this.enteredDownByAngle = false;
    this.smoothedAngle = null;
    this.smoothedY = null;
    this.topY = 0.45;
    this.bottomY = 0.55;
    this.hasYBaseline = false;
    this.lastRepTimestamp = 0;
    this.plankAccumMs = 0;
    this.lastPlankTickMs = 0;
  }

  public getRepCount(): number {
    return this.reps;
  }

  public getExerciseType(): ExerciseType {
    return this.exercise;
  }

  private smoothAngle(raw: number): number {
    if (this.smoothedAngle === null) {
      this.smoothedAngle = raw;
    } else {
      this.smoothedAngle =
        ANGLE_EMA_ALPHA * raw + (1 - ANGLE_EMA_ALPHA) * this.smoothedAngle;
    }
    return this.smoothedAngle;
  }

  private updateVerticalEnvelope(rawY: number): { smoothY: number; span: number; depth: number } {
    const smoothY =
      this.smoothedY === null
        ? rawY
        : POS_EMA_ALPHA * rawY + (1 - POS_EMA_ALPHA) * this.smoothedY;
    this.smoothedY = smoothY;

    if (!this.hasYBaseline) {
      this.topY = smoothY - 0.025;
      this.bottomY = smoothY + 0.025;
      this.hasYBaseline = true;
    } else {
      if (smoothY < this.topY) {
        this.topY = smoothY;
      } else {
        this.topY = Math.min(smoothY - 0.02, this.topY + 0.0015);
      }
      if (smoothY > this.bottomY) {
        this.bottomY = smoothY;
      } else {
        this.bottomY = Math.max(smoothY + 0.02, this.bottomY - 0.0015);
      }
    }

    const span = this.bottomY - this.topY;
    const depth = span > 1e-4 ? (smoothY - this.topY) / span : 0.5;
    return { smoothY, span, depth };
  }

  private recordRepCompleted(): boolean {
    const now = Date.now();
    if (now - this.lastRepTimestamp < MIN_REP_INTERVAL_MS) {
      return false;
    }
    this.reps += 1;
    this.lastRepTimestamp = now;
    return true;
  }

  private advanceRepState(params: {
    angle: number | undefined;
    downAngleMax: number;
    upAngleMin: number;
    neutralMidAngle: number;
    vert: { span: number; depth: number } | null;
    spineStraight: boolean;
    defaultFeedback: string;
    downFeedback: string;
    cleanRepFeedback: string;
    allowVerticalFallback?: boolean;
  }): { isRepCompleted: boolean; feedback: string } {
    const {
      angle,
      downAngleMax,
      upAngleMin,
      neutralMidAngle,
      vert,
      spineStraight,
      defaultFeedback,
      downFeedback,
      cleanRepFeedback,
      allowVerticalFallback = true,
    } = params;

    const angleIsDown = angle !== undefined && angle <= downAngleMax;
    const angleIsUp = angle !== undefined && angle >= upAngleMin;
    const vertHasTravel = allowVerticalFallback && vert !== null && vert.span >= 0.065;
    const vertIsDown = vertHasTravel && vert!.depth >= 0.65;
    const vertIsUp = vertHasTravel && vert!.depth <= 0.35;

    let isRepCompleted = false;
    let feedback = defaultFeedback;

    if (angleIsDown || vertIsDown) {
      this.stage = 'down';
      if (angleIsDown) {
        this.enteredDownByAngle = true;
      }
      if (spineStraight) {
        feedback = downFeedback;
      }
    } else if (
      vertHasTravel
        ? vertIsUp || (this.enteredDownByAngle && angleIsUp && vert!.depth <= 0.55)
        : angleIsUp
    ) {
      if (this.stage === 'down') {
        isRepCompleted = this.recordRepCompleted();
        if (isRepCompleted) {
          feedback = cleanRepFeedback;
        }
      }
      this.stage = 'up';
      this.enteredDownByAngle = false;
    } else if (this.stage === 'neutral') {
      this.stage = angle !== undefined ? (angle > neutralMidAngle ? 'up' : 'down') : 'up';
    }

    return { isRepCompleted, feedback };
  }

  private computeKneesAngle(landmarks: PoseLandmarks): number | undefined {
    const leftOk =
      isVisible(landmarks.leftHip) &&
      isVisible(landmarks.leftKnee) &&
      isVisible(landmarks.leftAnkle);
    const rightOk =
      isVisible(landmarks.rightHip) &&
      isVisible(landmarks.rightKnee) &&
      isVisible(landmarks.rightAnkle);
    const leftAngle = leftOk
      ? calculateAngle(landmarks.leftHip, landmarks.leftKnee, landmarks.leftAnkle)
      : undefined;
    const rightAngle = rightOk
      ? calculateAngle(landmarks.rightHip, landmarks.rightKnee, landmarks.rightAnkle)
      : undefined;
    if (leftAngle !== undefined && rightAngle !== undefined) {
      return (leftAngle + rightAngle) / 2;
    }
    return leftAngle ?? rightAngle;
  }

  private computeElbowsAngle(landmarks: PoseLandmarks): {
    avg: number | undefined;
    left: number | undefined;
    right: number | undefined;
  } {
    const leftOk =
      isVisible(landmarks.leftShoulder) &&
      isVisible(landmarks.leftElbow) &&
      isVisible(landmarks.leftWrist);
    const rightOk =
      isVisible(landmarks.rightShoulder) &&
      isVisible(landmarks.rightElbow) &&
      isVisible(landmarks.rightWrist);
    const left = leftOk
      ? calculateAngle(landmarks.leftShoulder, landmarks.leftElbow, landmarks.leftWrist)
      : undefined;
    const right = rightOk
      ? calculateAngle(landmarks.rightShoulder, landmarks.rightElbow, landmarks.rightWrist)
      : undefined;
    const avg =
      left !== undefined && right !== undefined
        ? (left + right) / 2
        : left ?? right;
    return { avg, left, right };
  }

  public evaluateFrame(landmarks: PoseLandmarks | null | undefined): FormEvaluationResult {
    if (!landmarks) {
      this.lastPlankTickMs = 0;
      return {
        exercise: this.exercise,
        reps: this.reps,
        stage: this.stage,
        isRepCompleted: false,
        isPostureCorrect: false,
        postureStatus: 'none',
        feedback: 'Step back so the camera sees your body',
        formScore: 0,
      };
    }

    switch (this.exercise) {
      case 'squat':
        return this.evaluateSquat(landmarks);
      case 'hinge':
        return this.evaluateHinge(landmarks);
      case 'core_rep':
        return this.evaluateCoreRep(landmarks);
      case 'plank':
        return this.evaluatePlank(landmarks);
      case 'jumping_jack':
        return this.evaluateJumpingJack(landmarks);
      case 'press_curl_row':
        return this.evaluatePressCurlRow(landmarks);
      case 'pushup':
      default:
        return this.evaluatePushup(landmarks);
    }
  }

  /**
   * Push-ups / dips / floor presses: supports both side-view horizontal planks
   * and front-view floor push-ups, while rejecting upright squats/jumping jacks.
   */
  private evaluatePushup(landmarks: PoseLandmarks): FormEvaluationResult {
    const elbows = this.computeElbowsAngle(landmarks);
    const avgShoulderY = avgVisibleY([landmarks.leftShoulder, landmarks.rightShoulder, landmarks.nose]);

    if (elbows.avg === undefined && avgShoulderY === undefined) {
      return {
        exercise: 'pushup',
        reps: this.reps,
        stage: this.stage,
        isRepCompleted: false,
        isPostureCorrect: false,
        postureStatus: 'none',
        feedback: 'Keep shoulders and arms in camera view',
        formScore: 0,
      };
    }

    // Posture gate: reject upright squatting or arms-at-side standing
    const tilt = measureTorsoTilt(landmarks);
    const hipY = avgVisibleY([landmarks.leftHip, landmarks.rightHip]);
    const wristY = avgVisibleY([landmarks.leftWrist, landmarks.rightWrist]);
    const kneeY = avgVisibleY([landmarks.leftKnee, landmarks.rightKnee]);
    const kneeAngle = this.computeKneesAngle(landmarks);

    const isHorizontalTorso = tilt !== null && tilt.dx > tilt.dy * 0.7;
    const handsAnchoredLow =
      wristY !== undefined &&
      ((hipY !== undefined && wristY > hipY + 0.04) ||
        (kneeY !== undefined && wristY >= kneeY - 0.04));

    const looksLikeUprightSquat =
      !isHorizontalTorso &&
      !handsAnchoredLow &&
      ((kneeAngle !== undefined && kneeAngle <= 145) ||
        (wristY !== undefined && hipY !== undefined && wristY <= hipY));

    if (looksLikeUprightSquat) {
      this.stage = 'neutral';
      this.enteredDownByAngle = false;
      return {
        exercise: 'pushup',
        reps: this.reps,
        stage: this.stage,
        isRepCompleted: false,
        isPostureCorrect: false,
        postureStatus: 'wrong',
        feedback: 'Get into push-up position on the floor',
        formScore: 30,
        elbowAngleLeft: elbows.left !== undefined ? Math.round(elbows.left) : undefined,
        elbowAngleRight: elbows.right !== undefined ? Math.round(elbows.right) : undefined,
      };
    }

    const elbowAngle = elbows.avg !== undefined ? this.smoothAngle(elbows.avg) : undefined;
    const vert = avgShoulderY !== undefined ? this.updateVerticalEnvelope(avgShoulderY) : null;

    let spineAngle: number | undefined;
    let spineStraight = true;
    const leftBodyOk =
      isVisible(landmarks.leftShoulder) &&
      isVisible(landmarks.leftHip) &&
      isVisible(landmarks.leftKnee);
    const rightBodyOk =
      isVisible(landmarks.rightShoulder) &&
      isVisible(landmarks.rightHip) &&
      isVisible(landmarks.rightKnee);

    if (leftBodyOk || rightBodyOk) {
      spineAngle = leftBodyOk
        ? calculateAngle(landmarks.leftShoulder, landmarks.leftHip, landmarks.leftKnee)
        : calculateAngle(landmarks.rightShoulder, landmarks.rightHip, landmarks.rightKnee);
      const dx = Math.abs(
        leftBodyOk
          ? landmarks.leftShoulder.x - landmarks.leftHip.x
          : landmarks.rightShoulder.x - landmarks.rightHip.x
      );
      const dy = Math.abs(
        leftBodyOk
          ? landmarks.leftShoulder.y - landmarks.leftHip.y
          : landmarks.rightShoulder.y - landmarks.rightHip.y
      );
      if (dx > dy * 1.25 && spineAngle < 135) {
        spineStraight = false;
      }
    }

    const { isRepCompleted, feedback } = this.advanceRepState({
      angle: elbowAngle,
      downAngleMax: 122,
      upAngleMin: 142,
      neutralMidAngle: 132,
      vert,
      spineStraight,
      defaultFeedback: spineStraight
        ? 'Good form — keep controlled tempo'
        : 'Keep core tight & back straight',
      downFeedback: 'Good depth — push back up',
      cleanRepFeedback: 'Clean push-up!',
      allowVerticalFallback: true,
    });

    return {
      exercise: 'pushup',
      reps: this.reps,
      stage: this.stage,
      isRepCompleted,
      isPostureCorrect: spineStraight,
      postureStatus: spineStraight ? 'correct' : 'wrong',
      feedback,
      formScore: spineStraight ? 95 : 65,
      elbowAngleLeft: elbows.left !== undefined ? Math.round(elbows.left) : undefined,
      elbowAngleRight: elbows.right !== undefined ? Math.round(elbows.right) : undefined,
      spineAngle: spineAngle !== undefined ? Math.round(spineAngle) : undefined,
    };
  }

  /**
   * Presses, rows, pull-ups, chin-ups & curls: requires real elbow flexion/extension
   * (ignores whole-body squatting or hip bobbing).
   */
  private evaluatePressCurlRow(landmarks: PoseLandmarks): FormEvaluationResult {
    const elbows = this.computeElbowsAngle(landmarks);
    if (elbows.avg === undefined) {
      return {
        exercise: 'press_curl_row',
        reps: this.reps,
        stage: this.stage,
        isRepCompleted: false,
        isPostureCorrect: false,
        postureStatus: 'none',
        feedback: 'Keep shoulders, elbows & wrists visible',
        formScore: 0,
      };
    }

    const elbowAngle = this.smoothAngle(elbows.avg);
    const { isRepCompleted, feedback } = this.advanceRepState({
      angle: elbowAngle,
      downAngleMax: 112,
      upAngleMin: 145,
      neutralMidAngle: 128,
      vert: null, // Strictly require arm flexion/extension; never count from vertical body travel
      spineStraight: true,
      defaultFeedback: 'Full range of motion through the elbows',
      downFeedback: 'Strong contraction — complete extension',
      cleanRepFeedback: 'Clean rep!',
      allowVerticalFallback: false,
    });

    return {
      exercise: 'press_curl_row',
      reps: this.reps,
      stage: this.stage,
      isRepCompleted,
      isPostureCorrect: true,
      postureStatus: 'correct',
      feedback,
      formScore: 95,
      elbowAngleLeft: elbows.left !== undefined ? Math.round(elbows.left) : undefined,
      elbowAngleRight: elbows.right !== undefined ? Math.round(elbows.right) : undefined,
    };
  }

  /**
   * Squats, lunges, step-ups & jumps: enforces upright/standing leg stance and
   * blocks horizontal planks/push-ups from counting as squats.
   */
  private evaluateSquat(landmarks: PoseLandmarks): FormEvaluationResult {
    const leftOk =
      isVisible(landmarks.leftHip) &&
      isVisible(landmarks.leftKnee) &&
      isVisible(landmarks.leftAnkle);
    const rightOk =
      isVisible(landmarks.rightHip) &&
      isVisible(landmarks.rightKnee) &&
      isVisible(landmarks.rightAnkle);

    const avgHipY = avgVisibleY([landmarks.leftHip, landmarks.rightHip]);
    const avgShoulderY = avgVisibleY([landmarks.leftShoulder, landmarks.rightShoulder]);

    if (!leftOk && !rightOk && avgHipY === undefined) {
      return {
        exercise: 'squat',
        reps: this.reps,
        stage: this.stage,
        isRepCompleted: false,
        isPostureCorrect: false,
        postureStatus: 'none',
        feedback: 'Step back so hips & knees are visible',
        formScore: 0,
      };
    }

    // Posture gate: block push-ups / horizontal planks from counting as squats
    const tilt = measureTorsoTilt(landmarks);
    const wristY = avgVisibleY([landmarks.leftWrist, landmarks.rightWrist]);
    const kneeY = avgVisibleY([landmarks.leftKnee, landmarks.rightKnee]);
    const ankleY = avgVisibleY([landmarks.leftAnkle, landmarks.rightAnkle]);

    const horizontalTorso = tilt !== null && tilt.dx > tilt.dy * 1.05;
    const handsBelowHipsOnFloor =
      wristY !== undefined &&
      avgHipY !== undefined &&
      wristY > avgHipY + 0.08 &&
      (kneeY === undefined || wristY >= kneeY - 0.04) &&
      (ankleY === undefined || ankleY - avgHipY < 0.25);

    if (horizontalTorso || handsBelowHipsOnFloor) {
      this.stage = 'neutral';
      this.enteredDownByAngle = false;
      return {
        exercise: 'squat',
        reps: this.reps,
        stage: this.stage,
        isRepCompleted: false,
        isPostureCorrect: false,
        postureStatus: 'wrong',
        feedback: 'Stand upright & bend knees for squats',
        formScore: 30,
      };
    }

    const leftKneeAngle = leftOk
      ? calculateAngle(landmarks.leftHip, landmarks.leftKnee, landmarks.leftAnkle)
      : undefined;
    const rightKneeAngle = rightOk
      ? calculateAngle(landmarks.rightHip, landmarks.rightKnee, landmarks.rightAnkle)
      : undefined;

    let kneeAngle: number | undefined;
    if (leftKneeAngle !== undefined && rightKneeAngle !== undefined) {
      kneeAngle = this.smoothAngle((leftKneeAngle + rightKneeAngle) / 2);
    } else if (leftKneeAngle !== undefined || rightKneeAngle !== undefined) {
      kneeAngle = this.smoothAngle((leftKneeAngle ?? rightKneeAngle)!);
    }

    const trackY = avgHipY ?? avgShoulderY;
    const vert = trackY !== undefined ? this.updateVerticalEnvelope(trackY) : null;

    let spineStraight = true;
    let spineAngle: number | undefined;
    if (isVisible(landmarks.leftShoulder) && isVisible(landmarks.leftHip) && isVisible(landmarks.leftKnee)) {
      spineAngle = calculateAngle(landmarks.leftShoulder, landmarks.leftHip, landmarks.leftKnee);
      if (spineAngle < 50) spineStraight = false;
    } else if (isVisible(landmarks.rightShoulder) && isVisible(landmarks.rightHip) && isVisible(landmarks.rightKnee)) {
      spineAngle = calculateAngle(landmarks.rightShoulder, landmarks.rightHip, landmarks.rightKnee);
      if (spineAngle < 50) spineStraight = false;
    }

    const { isRepCompleted, feedback } = this.advanceRepState({
      angle: kneeAngle,
      downAngleMax: 128,
      upAngleMin: 152,
      neutralMidAngle: 140,
      vert,
      spineStraight,
      defaultFeedback: spineStraight ? 'Strong form — keep chest proud' : 'Keep your chest up',
      downFeedback: 'Great depth — drive through heels',
      cleanRepFeedback: 'Clean squat rep!',
      allowVerticalFallback: true,
    });

    return {
      exercise: 'squat',
      reps: this.reps,
      stage: this.stage,
      isRepCompleted,
      isPostureCorrect: spineStraight,
      postureStatus: spineStraight ? 'correct' : 'wrong',
      feedback,
      formScore: spineStraight ? 95 : 65,
      kneeAngleLeft: leftKneeAngle !== undefined ? Math.round(leftKneeAngle) : undefined,
      kneeAngleRight: rightKneeAngle !== undefined ? Math.round(rightKneeAngle) : undefined,
      spineAngle: spineAngle !== undefined ? Math.round(spineAngle) : undefined,
    };
  }

  /**
   * Deadlifts, RDLs, hip thrusts, glute bridges & swings: tracks true hip hinge flexion/extension.
   */
  private evaluateHinge(landmarks: PoseLandmarks): FormEvaluationResult {
    const leftOk =
      isVisible(landmarks.leftShoulder) &&
      isVisible(landmarks.leftHip) &&
      isVisible(landmarks.leftKnee);
    const rightOk =
      isVisible(landmarks.rightShoulder) &&
      isVisible(landmarks.rightHip) &&
      isVisible(landmarks.rightKnee);

    if (!leftOk && !rightOk) {
      return {
        exercise: 'hinge',
        reps: this.reps,
        stage: this.stage,
        isRepCompleted: false,
        isPostureCorrect: false,
        postureStatus: 'none',
        feedback: 'Frame shoulders, hips & knees from side/angle',
        formScore: 0,
      };
    }

    const leftHip = leftOk
      ? calculateAngle(landmarks.leftShoulder, landmarks.leftHip, landmarks.leftKnee)
      : undefined;
    const rightHip = rightOk
      ? calculateAngle(landmarks.rightShoulder, landmarks.rightHip, landmarks.rightKnee)
      : undefined;
    const hipAngle = this.smoothAngle(
      leftHip !== undefined && rightHip !== undefined ? (leftHip + rightHip) / 2 : (leftHip ?? rightHip)!
    );

    const { isRepCompleted, feedback } = this.advanceRepState({
      angle: hipAngle,
      downAngleMax: 132,
      upAngleMin: 158,
      neutralMidAngle: 145,
      vert: null,
      spineStraight: true,
      defaultFeedback: 'Hinge at the hips — keep back flat',
      downFeedback: 'Deep hinge — drive hips to lockout',
      cleanRepFeedback: 'Clean hinge rep!',
      allowVerticalFallback: false,
    });

    return {
      exercise: 'hinge',
      reps: this.reps,
      stage: this.stage,
      isRepCompleted,
      isPostureCorrect: true,
      postureStatus: 'correct',
      feedback,
      formScore: 95,
      spineAngle: Math.round(hipAngle),
    };
  }

  /**
   * Sit-ups, crunches, knee raises, leg raises & mountain climbers: tracks hip-flexion crunch angle.
   */
  private evaluateCoreRep(landmarks: PoseLandmarks): FormEvaluationResult {
    const leftOk =
      isVisible(landmarks.leftShoulder) &&
      isVisible(landmarks.leftHip) &&
      isVisible(landmarks.leftKnee);
    const rightOk =
      isVisible(landmarks.rightShoulder) &&
      isVisible(landmarks.rightHip) &&
      isVisible(landmarks.rightKnee);

    if (!leftOk && !rightOk) {
      return {
        exercise: 'core_rep',
        reps: this.reps,
        stage: this.stage,
        isRepCompleted: false,
        isPostureCorrect: false,
        postureStatus: 'none',
        feedback: 'Keep torso, hips & knees sideways in frame',
        formScore: 0,
      };
    }

    const leftFlex = leftOk
      ? calculateAngle(landmarks.leftShoulder, landmarks.leftHip, landmarks.leftKnee)
      : undefined;
    const rightFlex = rightOk
      ? calculateAngle(landmarks.rightShoulder, landmarks.rightHip, landmarks.rightKnee)
      : undefined;
    const hipFlex = this.smoothAngle(
      leftFlex !== undefined && rightFlex !== undefined
        ? Math.min(leftFlex, rightFlex)
        : (leftFlex ?? rightFlex)!
    );

    // Posture gate: reject bilateral standing squats (upright torso + both knees deeply & symmetrically bent + ankles firmly planted below knees)
    const tilt = measureTorsoTilt(landmarks);
    const kneesAngle = this.computeKneesAngle(landmarks);
    const leftKneeY = isVisible(landmarks.leftKnee) ? landmarks.leftKnee.y : undefined;
    const rightKneeY = isVisible(landmarks.rightKnee) ? landmarks.rightKnee.y : undefined;
    const ankleY = avgVisibleY([landmarks.leftAnkle, landmarks.rightAnkle]);
    const kneeY = avgVisibleY([landmarks.leftKnee, landmarks.rightKnee]);
    const hipY = avgVisibleY([landmarks.leftHip, landmarks.rightHip]);
    const symmetricKnees =
      leftKneeY !== undefined && rightKneeY !== undefined
        ? Math.abs(leftKneeY - rightKneeY) < 0.07
        : true;
    const looksLikeBilateralSquat =
      tilt !== null &&
      tilt.dy > tilt.dx * 1.15 &&
      kneesAngle !== undefined &&
      kneesAngle < 128 &&
      symmetricKnees &&
      ankleY !== undefined &&
      kneeY !== undefined &&
      hipY !== undefined &&
      ankleY - kneeY > 0.08 &&
      ankleY - hipY > 0.15 &&
      kneeY >= hipY - 0.02;

    if (looksLikeBilateralSquat) {
      this.stage = 'neutral';
      this.enteredDownByAngle = false;
      return {
        exercise: 'core_rep',
        reps: this.reps,
        stage: this.stage,
        isRepCompleted: false,
        isPostureCorrect: false,
        postureStatus: 'wrong',
        feedback: 'Perform core flexion — squats do not count',
        formScore: 45,
        spineAngle: Math.round(hipFlex),
      };
    }

    const { isRepCompleted, feedback } = this.advanceRepState({
      angle: hipFlex,
      downAngleMax: 96,
      upAngleMin: 120,
      neutralMidAngle: 108,
      vert: null,
      spineStraight: true,
      defaultFeedback: 'Engage abs — crunch through full range',
      downFeedback: 'Peak crunch — return smoothly',
      cleanRepFeedback: 'Clean core rep!',
      allowVerticalFallback: false,
    });

    return {
      exercise: 'core_rep',
      reps: this.reps,
      stage: this.stage,
      isRepCompleted,
      isPostureCorrect: true,
      postureStatus: 'correct',
      feedback,
      formScore: 95,
      spineAngle: Math.round(hipFlex),
    };
  }

  private evaluateJumpingJack(landmarks: PoseLandmarks): FormEvaluationResult {
    const leftOk =
      isVisible(landmarks.leftHip) &&
      isVisible(landmarks.leftShoulder) &&
      isVisible(landmarks.leftWrist);
    const rightOk =
      isVisible(landmarks.rightHip) &&
      isVisible(landmarks.rightShoulder) &&
      isVisible(landmarks.rightWrist);

    if (!leftOk && !rightOk) {
      return {
        exercise: 'jumping_jack',
        reps: this.reps,
        stage: this.stage,
        isRepCompleted: false,
        isPostureCorrect: false,
        postureStatus: 'none',
        feedback: 'Keep full arms and torso in frame',
        formScore: 0,
      };
    }

    const leftArmAngle = leftOk
      ? calculateAngle(landmarks.leftHip, landmarks.leftShoulder, landmarks.leftWrist)
      : undefined;
    const rightArmAngle = rightOk
      ? calculateAngle(landmarks.rightHip, landmarks.rightShoulder, landmarks.rightWrist)
      : undefined;

    const rawAngle =
      leftArmAngle !== undefined && rightArmAngle !== undefined
        ? (leftArmAngle + rightArmAngle) / 2
        : (leftArmAngle ?? rightArmAngle)!;
    const armAngle = this.smoothAngle(rawAngle);

    let isRepCompleted = false;
    let feedback = 'Keep steady rhythm';

    if (armAngle >= 100) {
      this.stage = 'up';
      feedback = 'Peak extension — bring back down';
    } else if (armAngle <= 52) {
      if (this.stage === 'up') {
        isRepCompleted = this.recordRepCompleted();
        if (isRepCompleted) {
          feedback = 'Clean rep!';
        }
      }
      this.stage = 'down';
    }

    return {
      exercise: 'jumping_jack',
      reps: this.reps,
      stage: this.stage,
      isRepCompleted,
      isPostureCorrect: true,
      postureStatus: 'correct',
      feedback,
      formScore: 95,
    };
  }

  private evaluatePlank(landmarks: PoseLandmarks): FormEvaluationResult {
    const leftOk =
      isVisible(landmarks.leftShoulder) &&
      isVisible(landmarks.leftHip) &&
      isVisible(landmarks.leftKnee);
    const rightOk =
      isVisible(landmarks.rightShoulder) &&
      isVisible(landmarks.rightHip) &&
      isVisible(landmarks.rightKnee);

    if (!leftOk && !rightOk) {
      this.lastPlankTickMs = 0;
      return {
        exercise: 'plank',
        reps: this.reps,
        stage: 'neutral',
        isRepCompleted: false,
        isPostureCorrect: false,
        postureStatus: 'none',
        feedback: 'Frame shoulders, hips & knees in frame',
        formScore: 0,
      };
    }

    const spineAngle = leftOk
      ? calculateAngle(landmarks.leftShoulder, landmarks.leftHip, landmarks.leftKnee)
      : calculateAngle(landmarks.rightShoulder, landmarks.rightHip, landmarks.rightKnee);

    const smoothSpine = this.smoothAngle(spineAngle);

    // Reject upright standing when horizontal plank/hollow hold is selected
    let horizontalOrPlank = true;
    if (this.isHorizontalHold) {
      const tilt = measureTorsoTilt(landmarks);
      const wristY = avgVisibleY([landmarks.leftWrist, landmarks.rightWrist]);
      const hipY = avgVisibleY([landmarks.leftHip, landmarks.rightHip]);
      const isHoriz = tilt !== null && tilt.dx > tilt.dy * 0.7;
      const handsOnFloor = wristY !== undefined && hipY !== undefined && wristY >= hipY - 0.05;
      horizontalOrPlank = isHoriz || handsOnFloor;
    }

    const postureGood = horizontalOrPlank && smoothSpine >= 145 && smoothSpine <= 198;

    let isRepCompleted = false;
    const now = Date.now();
    if (postureGood) {
      if (this.lastPlankTickMs > 0) {
        const dt = Math.min(1000, now - this.lastPlankTickMs);
        this.plankAccumMs += dt;
        if (this.plankAccumMs >= 1000) {
          const secs = Math.floor(this.plankAccumMs / 1000);
          this.reps += secs;
          this.plankAccumMs -= secs * 1000;
          isRepCompleted = true;
        }
      }
      this.lastPlankTickMs = now;
    } else {
      this.lastPlankTickMs = 0;
    }

    return {
      exercise: 'plank',
      reps: this.reps,
      stage: postureGood ? 'down' : 'neutral',
      isRepCompleted,
      isPostureCorrect: postureGood,
      postureStatus: postureGood ? 'correct' : 'wrong',
      feedback: postureGood
        ? `Hold steady (${this.reps}s)`
        : horizontalOrPlank
        ? 'Straighten back — avoid sagging hips'
        : 'Get into horizontal plank hold',
      formScore: postureGood ? 98 : 40,
      spineAngle: Math.round(smoothSpine),
    };
  }
}
