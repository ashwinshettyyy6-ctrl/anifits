import React, { useMemo, useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  PanResponder,
} from 'react-native';
import { GLView, ExpoWebGLRenderingContext } from 'expo-gl';
import * as THREE from 'three';
import { Character } from '../constants/characters';
import { ArenaUnlock, AuraUnlock } from '../constants/unlocks';
import { MannequinPose, MotionType, NEUTRAL_POSE, WorldAnchor } from '../animations/types';
import { PropSpec, EquipmentType, AttachPoint } from '../animations/equipment';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const DEFAULT_VIEWPORT_H = Math.min(340, Math.round(SCREEN_WIDTH * 0.84));

const VERT_SRC = `
  attribute vec3 aPosition;
  attribute vec3 aNormal;
  uniform mat4 uProjView;
  uniform mat4 uModel;
  uniform mat3 uNormalMat;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vec4 worldPos = uModel * vec4(aPosition, 1.0);
    vWorldPos = worldPos.xyz;
    vNormal = normalize(uNormalMat * aNormal);
    gl_Position = uProjView * worldPos;
  }
`;

const FRAG_SRC = `
  precision mediump float;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  uniform vec3 uColor;
  uniform vec3 uRimColor;
  uniform vec3 uCameraPos;
  uniform float uEmissive;
  uniform float uAmbientBoost;
  void main() {
    vec3 N = normalize(vNormal);
    vec3 L1 = normalize(vec3(0.45, 0.88, 0.72));
    vec3 L2 = normalize(vec3(-0.65, 0.35, -0.45));
    vec3 V = normalize(uCameraPos - vWorldPos);

    float ndl = dot(N, L1);
    float band1 = smoothstep(-0.06, 0.10, ndl);
    float band2 = smoothstep(0.42, 0.56, ndl);
    float cel = band1 * 0.42 + band2 * 0.28 + max(ndl, 0.0) * 0.30;

    float hemi = N.y * 0.5 + 0.5;
    vec3 shadowTint = mix(vec3(0.48, 0.50, 0.62), vec3(0.86, 0.88, 0.96), hemi);
    float fill = max(dot(N, L2), 0.0) * 0.30;

    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.5);
    float rim = smoothstep(0.28, 0.78, fresnel) * 0.52;
    vec3 H = normalize(L1 + V);
    float spec = pow(max(dot(N, H), 0.0), 34.0) * 0.22;

    vec3 base = uColor * (uAmbientBoost * shadowTint + cel * 0.56 + fill)
              + uRimColor * (rim + uEmissive * 0.85)
              + vec3(1.0, 0.98, 0.95) * spec;
    base = base / (base + vec3(0.18)) * 1.16;
    gl_FragColor = vec4(clamp(base, 0.0, 1.0), 1.0);
  }
`;

interface RenderPart {
  mesh: THREE.Mesh;
  color: [number, number, number];
  emissive: number;
  ambientBoost: number;
  posBuffer: WebGLBuffer;
  normBuffer: WebGLBuffer;
  idxBuffer: WebGLBuffer | null;
  count: number;
  indexed: boolean;
}

function compileShader(gl: ExpoWebGLRenderingContext, type: number, src: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Failed to create shader');
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader) || 'Shader compile error';
    gl.deleteShader(shader);
    throw new Error(info);
  }
  return shader;
}

function linkProgram(gl: ExpoWebGLRenderingContext, vsSrc: string, fsSrc: string): WebGLProgram {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  const prog = gl.createProgram();
  if (!prog) throw new Error('Failed to create program');
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    const info = gl.getProgramInfoLog(prog) || 'Program link error';
    gl.deleteProgram(prog);
    throw new Error(info);
  }
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  return prog;
}

function hexToRgbTuple(hexStr: string): [number, number, number] {
  const c = new THREE.Color(hexStr);
  return [c.r, c.g, c.b];
}

function addPart(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  color: [number, number, number],
  pos?: [number, number, number],
  rot?: [number, number, number],
  emissive: number = 0.04,
  ambientBoost: number = 0.34
): { mesh: THREE.Mesh; geometry: THREE.BufferGeometry; color: [number, number, number]; emissive: number; ambientBoost: number } {
  const mesh = new THREE.Mesh(geometry);
  if (pos) mesh.position.set(pos[0], pos[1], pos[2]);
  if (rot) mesh.rotation.set(rot[0], rot[1], rot[2]);
  parent.add(mesh);
  return { mesh, geometry, color, emissive, ambientBoost };
}

export interface Mannequin3DViewerProps {
  character: Character;
  poseRef: React.MutableRefObject<MannequinPose>;
  lockFootToFloor?: boolean;
  worldAnchor?: WorldAnchor;
  motionType?: MotionType;
  isPlaying?: boolean;
  activeSide?: 'left' | 'right' | null;
  equipmentProps?: PropSpec[];
  viewportHeight?: number;
  aura?: AuraUnlock;
  arena?: ArenaUnlock;
}

export const Mannequin3DViewer: React.FC<Mannequin3DViewerProps> = ({
  character,
  poseRef,
  lockFootToFloor = true,
  worldAnchor = 'floorFeet',
  motionType = 'reps',
  isPlaying = false,
  activeSide = null,
  equipmentProps = [],
  viewportHeight,
  aura,
  arena,
}) => {
  const accentHex = character.accentColor ?? '#FF5E1E';
  const effectiveAuraHex = !aura || aura.color === 'character' ? accentHex : aura.color;
  const arenaBgHex = arena?.backgroundColor ?? '#0A0A0C';

  const accentRgb = useMemo(() => hexToRgbTuple(accentHex), [accentHex]);
  const auraRgb = useMemo(() => hexToRgbTuple(effectiveAuraHex), [effectiveAuraHex]);
  const arenaRgb = useMemo(() => hexToRgbTuple(arenaBgHex), [arenaBgHex]);

  const configRef = useRef({
    accentRgb,
    auraRgb,
    arenaRgb,
    lockFootToFloor,
    worldAnchor,
    motionType,
    isPlaying,
    activeSide,
    equipmentProps,
  });
  configRef.current = {
    accentRgb,
    auraRgb,
    arenaRgb,
    lockFootToFloor,
    worldAnchor,
    motionType,
    isPlaying,
    activeSide,
    equipmentProps,
  };

  const [glError, setGlError] = useState<string | null>(null);
  const yawRef = useRef(0.54); // 3/4 front-side angle so squat/hinge/push-up depth is clear
  const pitchRef = useRef(0.08);
  const startYawRef = useRef(0.54);
  const startPitchRef = useRef(0.08);
  const rafRef = useRef<number | null>(null);
  const disposedRef = useRef(false);

  useEffect(() => {
    disposedRef.current = false;
    return () => {
      disposedRef.current = true;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_e, g) => Math.abs(g.dx) > 2 || Math.abs(g.dy) > 2,
      onPanResponderGrant: () => {
        startYawRef.current = yawRef.current;
        startPitchRef.current = pitchRef.current;
      },
      onPanResponderMove: (_e, g) => {
        yawRef.current = startYawRef.current + g.dx * 0.012;
        pitchRef.current = Math.max(-0.25, Math.min(0.45, startPitchRef.current + g.dy * 0.006));
      },
    })
  ).current;

  const onContextCreate = (gl: ExpoWebGLRenderingContext) => {
    try {
      const program = linkProgram(gl, VERT_SRC, FRAG_SRC);
      gl.useProgram(program);

      const aPosition = gl.getAttribLocation(program, 'aPosition');
      const aNormal = gl.getAttribLocation(program, 'aNormal');
      const uProjView = gl.getUniformLocation(program, 'uProjView');
      const uModel = gl.getUniformLocation(program, 'uModel');
      const uNormalMat = gl.getUniformLocation(program, 'uNormalMat');
      const uColor = gl.getUniformLocation(program, 'uColor');
      const uRimColor = gl.getUniformLocation(program, 'uRimColor');
      const uCameraPos = gl.getUniformLocation(program, 'uCameraPos');
      const uEmissive = gl.getUniformLocation(program, 'uEmissive');
      const uAmbientBoost = gl.getUniformLocation(program, 'uAmbientBoost');

      const w = gl.drawingBufferWidth;
      const h = gl.drawingBufferHeight;
      gl.viewport(0, 0, w, h);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);

      const camera = new THREE.PerspectiveCamera(38, w / Math.max(1, h), 0.1, 40);
      const camTarget = new THREE.Vector3(0, 0.85, 0);
      const camRadius = 3.35;
      const projViewMat = new THREE.Matrix4();

      // Build shared articulated mannequin hierarchy (total standing height ~1.72m)
      const sceneRoot = new THREE.Object3D();
      const bodyColor: [number, number, number] = [0.22, 0.24, 0.29];
      const darkJoint: [number, number, number] = [0.14, 0.15, 0.19];
      const accent = configRef.current.accentRgb;

      const rawParts: Array<ReturnType<typeof addPart>> = [];
      const reg = (p: ReturnType<typeof addPart>) => {
        rawParts.push(p);
        return p.mesh;
      };

      // Floor ring at y = 0 (always stays on ground)
      reg(
        addPart(
          sceneRoot,
          new THREE.TorusGeometry(0.68, 0.015, 10, 48),
          accent,
          [0, 0.006, 0],
          [Math.PI / 2, 0, 0],
          0.7,
          0.5
        )
      );

      // Moving floor slats for gait exercises (scrolls in -Z, opposite to walking direction)
      const gaitFloorGroup = new THREE.Object3D();
      gaitFloorGroup.visible = false;
      sceneRoot.add(gaitFloorGroup);
      const gaitSlats: THREE.Object3D[] = [];
      const GAIT_SLAT_COUNT = 7;
      for (let i = 0; i < GAIT_SLAT_COUNT; i++) {
        const slat = new THREE.Object3D();
        gaitFloorGroup.add(slat);
        reg(addPart(slat, new THREE.BoxGeometry(0.95, 0.008, 0.045), accent, [0, 0.004, 0], undefined, 0.25, 0.42));
        gaitSlats.push(slat);
      }

      // Pelvis (standing hip height = 0.90m)
      const pelvis = new THREE.Object3D();
      pelvis.position.set(0, 0.9, 0);
      sceneRoot.add(pelvis);

      reg(addPart(pelvis, new THREE.BoxGeometry(0.28, 0.14, 0.18), darkJoint, [0, 0, 0]));

      // Torso (child of pelvis, pivot at waist y = +0.07)
      const torso = new THREE.Object3D();
      torso.position.set(0, 0.07, 0);
      pelvis.add(torso);

      reg(addPart(torso, new THREE.CylinderGeometry(0.16, 0.13, 0.38, 14), bodyColor, [0, 0.22, 0]));
      // Chest armor plate tinted with character accent
      reg(addPart(torso, new THREE.BoxGeometry(0.26, 0.18, 0.19), accent, [0, 0.3, 0.02], undefined, 0.22, 0.42));

      // Head (pivot at neck y = +0.44)
      const head = new THREE.Object3D();
      head.position.set(0, 0.44, 0);
      torso.add(head);

      reg(addPart(head, new THREE.SphereGeometry(0.115, 16, 14), bodyColor, [0, 0.11, 0]));
      // Visor strip facing +Z so orientation is always unambiguous
      reg(addPart(head, new THREE.BoxGeometry(0.14, 0.04, 0.05), accent, [0, 0.12, 0.095], undefined, 0.65, 0.5));

      // Arms (shoulder pivot at y = +0.38, x = ±0.20)
      const makeArm = (side: 1 | -1) => {
        const shoulder = new THREE.Object3D();
        shoulder.position.set(side * 0.2, 0.38, 0);
        torso.add(shoulder);

        reg(addPart(shoulder, new THREE.SphereGeometry(0.058, 12, 10), accent, [0, 0, 0], undefined, 0.2, 0.4));
        reg(addPart(shoulder, new THREE.CylinderGeometry(0.045, 0.038, 0.26, 10), bodyColor, [0, -0.14, 0]));

        const elbow = new THREE.Object3D();
        elbow.position.set(0, -0.27, 0);
        shoulder.add(elbow);

        reg(addPart(elbow, new THREE.SphereGeometry(0.044, 10, 10), darkJoint, [0, 0, 0]));
        reg(addPart(elbow, new THREE.CylinderGeometry(0.038, 0.03, 0.24, 10), bodyColor, [0, -0.13, 0]));
        reg(addPart(elbow, new THREE.SphereGeometry(0.042, 10, 10), accent, [0, -0.26, 0], undefined, 0.25, 0.42));

        return { shoulder, elbow };
      };

      const armL = makeArm(1);
      const armR = makeArm(-1);

      // Named attach points on mannequin joints
      const handLAttach = new THREE.Object3D();
      handLAttach.position.set(0, -0.26, 0);
      armL.elbow.add(handLAttach);

      const handRAttach = new THREE.Object3D();
      handRAttach.position.set(0, -0.26, 0);
      armR.elbow.add(handRAttach);

      const upperBackAttach = new THREE.Object3D();
      upperBackAttach.position.set(0, 0.24, -0.14);
      torso.add(upperBackAttach);

      // Legs (hip pivot at x = ±0.10, y = -0.04)
      const makeLeg = (side: 1 | -1) => {
        const hip = new THREE.Object3D();
        hip.position.set(side * 0.1, -0.04, 0);
        pelvis.add(hip);

        reg(addPart(hip, new THREE.SphereGeometry(0.064, 12, 10), darkJoint, [0, 0, 0]));
        reg(addPart(hip, new THREE.CylinderGeometry(0.064, 0.052, 0.38, 12), bodyColor, [0, -0.2, 0]));

        const knee = new THREE.Object3D();
        knee.position.set(0, -0.4, 0);
        hip.add(knee);

        reg(addPart(knee, new THREE.SphereGeometry(0.054, 10, 10), accent, [0, 0, 0], undefined, 0.2, 0.4));
        reg(addPart(knee, new THREE.CylinderGeometry(0.05, 0.038, 0.38, 12), bodyColor, [0, -0.2, 0]));

        const ankle = new THREE.Object3D();
        ankle.position.set(0, -0.4, 0);
        knee.add(ankle);

        reg(addPart(ankle, new THREE.BoxGeometry(0.08, 0.055, 0.18), accent, [0, -0.035, 0.045], undefined, 0.18, 0.4));

        // Foot sole contact markers (heel & toe in ankle local space)
        const heelLocal = new THREE.Vector3(0, -0.062, -0.04);
        const toeLocal = new THREE.Vector3(0, -0.062, 0.13);

        return { hip, knee, ankle, heelLocal, toeLocal };
      };

      const legL = makeLeg(1);
      const legR = makeLeg(-1);

      // Reusable low-poly equipment props (built once, toggled via .visible)
      const steelColor: [number, number, number] = [0.68, 0.72, 0.78];
      const plateColor: [number, number, number] = [0.16, 0.17, 0.21];
      const padColor: [number, number, number] = [0.18, 0.19, 0.24];
      const bandColor: [number, number, number] = accent;

      const propGroups: Partial<Record<EquipmentType, THREE.Object3D[]>> = {};
      const regProp = (type: EquipmentType, parent: THREE.Object3D): THREE.Object3D => {
        const g = new THREE.Object3D();
        g.visible = false;
        parent.add(g);
        if (!propGroups[type]) propGroups[type] = [];
        propGroups[type]!.push(g);
        return g;
      };

      const makeDumbbell = (parent: THREE.Object3D) => {
        reg(addPart(parent, new THREE.CylinderGeometry(0.016, 0.016, 0.22, 8), steelColor, [0, 0, 0], [0, 0, Math.PI / 2]));
        reg(addPart(parent, new THREE.CylinderGeometry(0.048, 0.048, 0.045, 8), plateColor, [-0.09, 0, 0], [0, 0, Math.PI / 2]));
        reg(addPart(parent, new THREE.CylinderGeometry(0.048, 0.048, 0.045, 8), plateColor, [0.09, 0, 0], [0, 0, Math.PI / 2]));
      };

      // Dumbbell pair (left + right hand)
      makeDumbbell(regProp('dumbbell_pair', handLAttach));
      makeDumbbell(regProp('dumbbell_pair', handRAttach));

      // Single dumbbell (right hand or two-hands center)
      const dbSingleNode = regProp('dumbbell_single', sceneRoot);
      makeDumbbell(dbSingleNode);

      // Water bottle pair (for Bottle Lateral Raises / Bottle exercises)
      const bottleColor: [number, number, number] = [0.22, 0.68, 0.88];
      const makeBottle = (parent: THREE.Object3D) => {
        reg(addPart(parent, new THREE.CylinderGeometry(0.036, 0.038, 0.16, 10), bottleColor, [0, 0, 0], [0, 0, Math.PI / 2], 0.12, 0.45));
        reg(addPart(parent, new THREE.CylinderGeometry(0.037, 0.037, 0.055, 10), accent, [0, 0, 0], [0, 0, Math.PI / 2], 0.25, 0.45));
        reg(addPart(parent, new THREE.CylinderGeometry(0.015, 0.036, 0.035, 10), bottleColor, [0.095, 0, 0], [0, 0, -Math.PI / 2], 0.12, 0.45));
        reg(addPart(parent, new THREE.CylinderGeometry(0.017, 0.017, 0.025, 10), steelColor, [0.12, 0, 0], [0, 0, Math.PI / 2]));
      };
      makeBottle(regProp('bottle_pair', handLAttach));
      makeBottle(regProp('bottle_pair', handRAttach));

      // Barbell (world-driven between both hands, always level)
      const barbellNode = regProp('barbell', sceneRoot);
      reg(addPart(barbellNode, new THREE.CylinderGeometry(0.015, 0.015, 1.38, 10), steelColor, [0, 0, 0], [0, 0, Math.PI / 2]));
      reg(addPart(barbellNode, new THREE.CylinderGeometry(0.16, 0.16, 0.045, 16), plateColor, [-0.56, 0, 0], [0, 0, Math.PI / 2]));
      reg(addPart(barbellNode, new THREE.CylinderGeometry(0.16, 0.16, 0.045, 16), plateColor, [0.56, 0, 0], [0, 0, Math.PI / 2]));
      reg(addPart(barbellNode, new THREE.CylinderGeometry(0.12, 0.12, 0.035, 16), accent, [-0.61, 0, 0], [0, 0, Math.PI / 2], 0.2, 0.4));
      reg(addPart(barbellNode, new THREE.CylinderGeometry(0.12, 0.12, 0.035, 16), accent, [0.61, 0, 0], [0, 0, Math.PI / 2], 0.2, 0.4));

      // EZ-Bar
      const ezBarNode = regProp('ez_bar', sceneRoot);
      reg(addPart(ezBarNode, new THREE.CylinderGeometry(0.014, 0.014, 0.96, 10), steelColor, [0, 0, 0], [0, 0, Math.PI / 2]));
      reg(addPart(ezBarNode, new THREE.CylinderGeometry(0.12, 0.12, 0.04, 14), plateColor, [-0.38, 0, 0], [0, 0, Math.PI / 2]));
      reg(addPart(ezBarNode, new THREE.CylinderGeometry(0.12, 0.12, 0.04, 14), plateColor, [0.38, 0, 0], [0, 0, Math.PI / 2]));

      // Trap / Hex bar
      const trapBarNode = regProp('trap_bar', sceneRoot);
      reg(addPart(trapBarNode, new THREE.BoxGeometry(0.62, 0.025, 0.56), steelColor, [0, 0, 0]));
      reg(addPart(trapBarNode, new THREE.CylinderGeometry(0.16, 0.16, 0.05, 16), plateColor, [-0.42, 0, 0], [0, 0, Math.PI / 2]));
      reg(addPart(trapBarNode, new THREE.CylinderGeometry(0.16, 0.16, 0.05, 16), plateColor, [0.42, 0, 0], [0, 0, Math.PI / 2]));

      // Kettlebell
      const kbNode = regProp('kettlebell', sceneRoot);
      reg(addPart(kbNode, new THREE.SphereGeometry(0.085, 12, 10), plateColor, [0, -0.07, 0]));
      reg(addPart(kbNode, new THREE.TorusGeometry(0.055, 0.014, 8, 16, Math.PI), steelColor, [0, 0.01, 0]));

      // Plate
      const plateNode = regProp('plate', sceneRoot);
      reg(addPart(plateNode, new THREE.CylinderGeometry(0.15, 0.15, 0.036, 18), plateColor, [0, 0, 0], [Math.PI / 2, 0, 0]));

      // Medicine ball
      const medBallNode = regProp('medicine_ball', sceneRoot);
      reg(addPart(medBallNode, new THREE.SphereGeometry(0.13, 14, 12), accent, [0, 0, 0], undefined, 0.15, 0.4));

      // Backpack (on back OR held in hands)
      const backpackBackNode = regProp('backpack', upperBackAttach);
      reg(addPart(backpackBackNode, new THREE.BoxGeometry(0.26, 0.34, 0.14), padColor, [0, 0, -0.06]));
      reg(addPart(backpackBackNode, new THREE.BoxGeometry(0.22, 0.16, 0.04), accent, [0, -0.04, -0.14], undefined, 0.15, 0.4));

      const backpackHandNode = regProp('backpack', sceneRoot);
      reg(addPart(backpackHandNode, new THREE.BoxGeometry(0.26, 0.3, 0.14), padColor, [0, -0.14, 0]));
      reg(addPart(backpackHandNode, new THREE.BoxGeometry(0.22, 0.14, 0.04), accent, [0, -0.18, 0.08], undefined, 0.15, 0.4));
      reg(addPart(backpackHandNode, new THREE.BoxGeometry(0.14, 0.03, 0.04), steelColor, [0, 0.01, 0]));

      // Elevated table for Incline Push-ups
      const tableNode = regProp('table', sceneRoot);
      reg(addPart(tableNode, new THREE.BoxGeometry(0.76, 0.05, 0.46), padColor, [0, 0.56, 0.56]));
      reg(addPart(tableNode, new THREE.BoxGeometry(0.78, 0.018, 0.48), accent, [0, 0.59, 0.56], undefined, 0.18, 0.4));
      reg(addPart(tableNode, new THREE.BoxGeometry(0.05, 0.55, 0.05), steelColor, [-0.33, 0.275, 0.37]));
      reg(addPart(tableNode, new THREE.BoxGeometry(0.05, 0.55, 0.05), steelColor, [0.33, 0.275, 0.37]));
      reg(addPart(tableNode, new THREE.BoxGeometry(0.05, 0.55, 0.05), steelColor, [-0.33, 0.275, 0.75]));
      reg(addPart(tableNode, new THREE.BoxGeometry(0.05, 0.55, 0.05), steelColor, [0.33, 0.275, 0.75]));

      // Flat bench
      const benchFlatNode = regProp('bench_flat', sceneRoot);
      reg(addPart(benchFlatNode, new THREE.BoxGeometry(0.3, 0.06, 1.16), padColor, [0, 0.41, -0.18]));
      reg(addPart(benchFlatNode, new THREE.BoxGeometry(0.22, 0.38, 0.06), steelColor, [0, 0.19, -0.62]));
      reg(addPart(benchFlatNode, new THREE.BoxGeometry(0.22, 0.38, 0.06), steelColor, [0, 0.19, 0.26]));

      // Incline bench
      const benchInclineNode = regProp('bench_incline', sceneRoot);
      reg(addPart(benchInclineNode, new THREE.BoxGeometry(0.3, 0.06, 0.42), padColor, [0, 0.41, 0.06]));
      reg(addPart(benchInclineNode, new THREE.BoxGeometry(0.3, 0.06, 0.72), padColor, [0, 0.56, -0.34], [0.46, 0, 0]));
      reg(addPart(benchInclineNode, new THREE.BoxGeometry(0.22, 0.38, 0.06), steelColor, [0, 0.19, -0.45]));
      reg(addPart(benchInclineNode, new THREE.BoxGeometry(0.22, 0.38, 0.06), steelColor, [0, 0.19, 0.18]));

      // Box / Step (rear for Bulgarian split squat)
      const boxNode = regProp('box', sceneRoot);
      reg(addPart(boxNode, new THREE.BoxGeometry(0.46, 0.36, 0.46), padColor, [0, 0.18, -0.52]));
      reg(addPart(boxNode, new THREE.BoxGeometry(0.48, 0.03, 0.48), accent, [0, 0.35, -0.52], undefined, 0.15, 0.4));

      // Step-up Box (in front of mannequin)
      const stepBoxNode = regProp('step_box', sceneRoot);
      reg(addPart(stepBoxNode, new THREE.BoxGeometry(0.5, 0.3, 0.44), padColor, [0, 0.15, 0.34]));
      reg(addPart(stepBoxNode, new THREE.BoxGeometry(0.52, 0.03, 0.46), accent, [0, 0.295, 0.34], undefined, 0.15, 0.4));

      // Pull-up bar
      const pullupBarNode = regProp('pullup_bar', sceneRoot);
      reg(addPart(pullupBarNode, new THREE.CylinderGeometry(0.02, 0.02, 1.1, 10), steelColor, [0, 2.12, 0], [0, 0, Math.PI / 2]));
      reg(addPart(pullupBarNode, new THREE.CylinderGeometry(0.025, 0.025, 2.15, 10), steelColor, [-0.52, 1.07, 0]));
      reg(addPart(pullupBarNode, new THREE.CylinderGeometry(0.025, 0.025, 2.15, 10), steelColor, [0.52, 1.07, 0]));

      // Dip bars
      const dipBarsNode = regProp('dip_bars', sceneRoot);
      reg(addPart(dipBarsNode, new THREE.CylinderGeometry(0.02, 0.02, 0.65, 10), steelColor, [-0.28, 1.12, 0], [Math.PI / 2, 0, 0]));
      reg(addPart(dipBarsNode, new THREE.CylinderGeometry(0.02, 0.02, 0.65, 10), steelColor, [0.28, 1.12, 0], [Math.PI / 2, 0, 0]));
      reg(addPart(dipBarsNode, new THREE.CylinderGeometry(0.024, 0.024, 1.12, 10), steelColor, [-0.28, 0.56, -0.22]));
      reg(addPart(dipBarsNode, new THREE.CylinderGeometry(0.024, 0.024, 1.12, 10), steelColor, [0.28, 0.56, -0.22]));

      // Gymnastic Rings + overhead bar & straps
      const ringsNode = regProp('gym_rings', sceneRoot);
      reg(addPart(ringsNode, new THREE.CylinderGeometry(0.02, 0.02, 1.1, 10), steelColor, [0, 2.05, 0.42], [0, 0, Math.PI / 2]));
      const ringLNode = new THREE.Object3D();
      ringsNode.add(ringLNode);
      reg(addPart(ringLNode, new THREE.TorusGeometry(0.075, 0.015, 8, 20), accent, [0, 0, 0], [0, Math.PI / 2, 0], 0.2, 0.4));
      const ringRNode = new THREE.Object3D();
      ringsNode.add(ringRNode);
      reg(addPart(ringRNode, new THREE.TorusGeometry(0.075, 0.015, 8, 20), accent, [0, 0, 0], [0, Math.PI / 2, 0], 0.2, 0.4));
      const strapLNode = new THREE.Object3D();
      ringsNode.add(strapLNode);
      reg(addPart(strapLNode, new THREE.CylinderGeometry(0.01, 0.01, 1.0, 6), padColor, [0, 0.5, 0]));
      const strapRNode = new THREE.Object3D();
      ringsNode.add(strapRNode);
      reg(addPart(strapRNode, new THREE.CylinderGeometry(0.01, 0.01, 1.0, 6), padColor, [0, 0.5, 0]));

      // Cable station + overhead pulley arm + dynamic cable line + handle
      const cableNode = regProp('cable_station', sceneRoot);
      reg(addPart(cableNode, new THREE.BoxGeometry(0.24, 2.1, 0.24), steelColor, [0, 1.05, -0.78]));
      reg(addPart(cableNode, new THREE.BoxGeometry(0.1, 0.08, 0.9), steelColor, [0, 2.08, -0.38]));
      const cableLineNode = new THREE.Object3D();
      cableNode.add(cableLineNode);
      reg(addPart(cableLineNode, new THREE.CylinderGeometry(0.008, 0.008, 1.0, 6), steelColor, [0, 0.5, 0]));
      const cableHandleNode = new THREE.Object3D();
      cableNode.add(cableHandleNode);
      reg(addPart(cableHandleNode, new THREE.CylinderGeometry(0.016, 0.016, 0.34, 8), steelColor, [0, 0, 0], [0, 0, Math.PI / 2]));
      reg(addPart(cableHandleNode, new THREE.CylinderGeometry(0.022, 0.022, 0.08, 8), accent, [-0.14, 0, 0], [0, 0, Math.PI / 2], 0.2, 0.4));
      reg(addPart(cableHandleNode, new THREE.CylinderGeometry(0.022, 0.022, 0.08, 8), accent, [0.14, 0, 0], [0, 0, Math.PI / 2], 0.2, 0.4));

      // Dual Cable Station (two poles + two dynamic strings + two handles for Cable Chest Fly)
      const dualCableNode = regProp('dual_cable_station', sceneRoot);
      reg(addPart(dualCableNode, new THREE.BoxGeometry(0.18, 2.1, 0.18), steelColor, [-0.85, 1.05, -0.45]));
      reg(addPart(dualCableNode, new THREE.BoxGeometry(0.18, 2.1, 0.18), steelColor, [0.85, 1.05, -0.45]));
      const dualLineL = new THREE.Object3D();
      dualCableNode.add(dualLineL);
      reg(addPart(dualLineL, new THREE.CylinderGeometry(0.008, 0.008, 1.0, 6), steelColor, [0, 0.5, 0]));
      const dualLineR = new THREE.Object3D();
      dualCableNode.add(dualLineR);
      reg(addPart(dualLineR, new THREE.CylinderGeometry(0.008, 0.008, 1.0, 6), steelColor, [0, 0.5, 0]));
      const dualHandleL = new THREE.Object3D();
      dualCableNode.add(dualHandleL);
      reg(addPart(dualHandleL, new THREE.CylinderGeometry(0.016, 0.016, 0.12, 8), accent, [0, 0, 0], [0, 0, 0], 0.2, 0.4));
      const dualHandleR = new THREE.Object3D();
      dualCableNode.add(dualHandleR);
      reg(addPart(dualHandleR, new THREE.CylinderGeometry(0.016, 0.016, 0.12, 8), accent, [0, 0, 0], [0, 0, 0], 0.2, 0.4));

      // Horizontal Lat Pulldown Bar attached at end of cable string
      const latBarNode = regProp('lat_bar', sceneRoot);
      reg(addPart(latBarNode, new THREE.CylinderGeometry(0.015, 0.015, 0.96, 10), steelColor, [0, 0, 0], [0, 0, Math.PI / 2]));
      reg(addPart(latBarNode, new THREE.CylinderGeometry(0.02, 0.02, 0.14, 8), accent, [-0.42, 0, 0], [0, 0, Math.PI / 2], 0.2, 0.4));
      reg(addPart(latBarNode, new THREE.CylinderGeometry(0.02, 0.02, 0.14, 8), accent, [0.42, 0, 0], [0, 0, Math.PI / 2], 0.2, 0.4));

      // Rowing Machine (Ergometer)
      const rowingNode = regProp('rowing_machine', sceneRoot);
      reg(addPart(rowingNode, new THREE.BoxGeometry(0.1, 0.06, 1.72), steelColor, [0, 0.16, -0.02]));
      reg(addPart(rowingNode, new THREE.BoxGeometry(0.32, 0.16, 0.06), steelColor, [0, 0.08, -0.84]));
      reg(addPart(rowingNode, new THREE.CylinderGeometry(0.21, 0.21, 0.14, 16), padColor, [0, 0.28, 0.78], [0, 0, Math.PI / 2]));
      reg(addPart(rowingNode, new THREE.CylinderGeometry(0.16, 0.16, 0.15, 16), accent, [0, 0.28, 0.78], [0, 0, Math.PI / 2], 0.2, 0.4));
      reg(addPart(rowingNode, new THREE.BoxGeometry(0.06, 0.34, 0.06), steelColor, [0, 0.44, 0.68], [-0.25, 0, 0]));
      reg(addPart(rowingNode, new THREE.BoxGeometry(0.34, 0.12, 0.04), padColor, [0, 0.24, 0.56], [-0.45, 0, 0]));
      const rowingSeatNode = new THREE.Object3D();
      rowingNode.add(rowingSeatNode);
      reg(addPart(rowingSeatNode, new THREE.BoxGeometry(0.28, 0.05, 0.26), padColor, [0, 0.4, 0]));
      const rowingHandleNode = new THREE.Object3D();
      rowingNode.add(rowingHandleNode);
      reg(addPart(rowingHandleNode, new THREE.CylinderGeometry(0.015, 0.015, 0.38, 8), accent, [0, 0, 0], [0, 0, Math.PI / 2], 0.2, 0.4));
      const rowingChainNode = new THREE.Object3D();
      rowingNode.add(rowingChainNode);
      reg(addPart(rowingChainNode, new THREE.CylinderGeometry(0.007, 0.007, 1.0, 6), steelColor, [0, 0.5, 0]));

      // Ab Wheel
      const abWheelNode = regProp('ab_wheel', sceneRoot);
      reg(addPart(abWheelNode, new THREE.CylinderGeometry(0.1, 0.1, 0.045, 18), padColor, [0, 0, 0], [0, 0, Math.PI / 2]));
      reg(addPart(abWheelNode, new THREE.CylinderGeometry(0.075, 0.075, 0.048, 18), accent, [0, 0, 0], [0, 0, Math.PI / 2], 0.2, 0.4));
      reg(addPart(abWheelNode, new THREE.CylinderGeometry(0.015, 0.015, 0.34, 8), steelColor, [0, 0, 0], [0, 0, Math.PI / 2]));

      // Resistance band (stretched dynamically from floor anchor to hand midpoint)
      const bandNode = regProp('resistance_band', sceneRoot);
      reg(addPart(bandNode, new THREE.CylinderGeometry(0.012, 0.012, 1.0, 8), bandColor, [0, 0.5, 0], undefined, 0.35, 0.45));

      // Jump rope arc
      const ropeNode = regProp('jump_rope', sceneRoot);
      reg(addPart(ropeNode, new THREE.TorusGeometry(0.62, 0.01, 6, 24, Math.PI), accent, [0, 0, 0], [0, 0, Math.PI], 0.35, 0.45));

      // Exercise mat
      const matNode = regProp('mat', sceneRoot);
      reg(addPart(matNode, new THREE.BoxGeometry(0.74, 0.018, 1.85), padColor, [0, 0.009, -0.1]));
      reg(addPart(matNode, new THREE.BoxGeometry(0.76, 0.008, 0.05), accent, [0, 0.015, 0.8], undefined, 0.2, 0.4));

      // Upload geometry buffers once
      const parts: RenderPart[] = rawParts.map((rp) => {
        const geo = rp.geometry;
        const posAttr = geo.attributes.position;
        const normAttr = geo.attributes.normal;
        const idxAttr = geo.index;

        const posBuffer = gl.createBuffer()!;
        gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(posAttr.array), gl.STATIC_DRAW);

        const normBuffer = gl.createBuffer()!;
        gl.bindBuffer(gl.ARRAY_BUFFER, normBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(normAttr.array), gl.STATIC_DRAW);

        let idxBuffer: WebGLBuffer | null = null;
        let count = posAttr.count;
        let indexed = false;
        if (idxAttr) {
          idxBuffer = gl.createBuffer()!;
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuffer);
          gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idxAttr.array), gl.STATIC_DRAW);
          count = idxAttr.count;
          indexed = true;
        }

        return {
          mesh: rp.mesh,
          color: rp.color,
          emissive: rp.emissive,
          ambientBoost: rp.ambientBoost,
          posBuffer,
          normBuffer,
          idxBuffer,
          count,
          indexed,
        };
      });

      const normalMat = new THREE.Matrix3();
      const tmpVec = new THREE.Vector3();
      const tmpVecL = new THREE.Vector3();
      const tmpVecR = new THREE.Vector3();
      const tmpMid = new THREE.Vector3();
      const tmpDir = new THREE.Vector3();
      const upAxis = new THREE.Vector3(0, 1, 0);
      const tmpQuat = new THREE.Quaternion();

      const isDescendantVisible = (obj: THREE.Object3D): boolean => {
        let cur: THREE.Object3D | null = obj;
        while (cur) {
          if (!cur.visible) return false;
          cur = cur.parent;
        }
        return true;
      };

      let lastFrameMs = performance.now();
      let gaitScrollDist = 0;

      const renderLoop = (nowMs: number) => {
        if (disposedRef.current) return;

        const dt = Math.min(0.1, Math.max(0, (nowMs - lastFrameMs) / 1000));
        lastFrameMs = nowMs;

        const cfg = configRef.current;
        const p = poseRef.current ?? NEUTRAL_POSE;
        const activeProps = cfg.equipmentProps;

        // Toggle visibility of reusable prop groups
        const allTypes = Object.keys(propGroups) as EquipmentType[];
        for (let i = 0; i < allTypes.length; i++) {
          const t = allTypes[i];
          const shouldShow = activeProps.some((ap) => ap.type === t);
          const list = propGroups[t];
          if (list) {
            for (let j = 0; j < list.length; j++) {
              list[j].visible = shouldShow;
            }
          }
        }

        // Moving floor slats for gait exercises (scrolls opposite to walking direction when playing)
        const showGaitFloor = cfg.motionType === 'gait';
        gaitFloorGroup.visible = showGaitFloor;
        if (showGaitFloor) {
          const span = 2.1;
          const step = span / GAIT_SLAT_COUNT;
          if (cfg.isPlaying) {
            gaitScrollDist = (gaitScrollDist + dt * 0.35) % step;
          }
          for (let i = 0; i < GAIT_SLAT_COUNT; i++) {
            const z = 1.05 - i * step - gaitScrollDist;
            gaitSlats[i].position.set(0, 0, z < -1.05 ? z + span : z);
          }
        } else {
          gaitScrollDist = 0;
        }

        // Camera auto-fit by worldAnchor / props
        const hasPullup = activeProps.some((ap) => ap.type === 'pullup_bar');
        const isLowPosture =
          cfg.worldAnchor === 'benchSupine' ||
          cfg.worldAnchor === 'matSupine' ||
          cfg.worldAnchor === 'benchSeated';
        const camTargetY = hasPullup ? 1.15 : isLowPosture ? 0.52 : 0.85;
        const camRadiusDyn = hasPullup ? 3.85 : isLowPosture ? 3.45 : 3.35;

        const yaw = yawRef.current;
        const pitch = pitchRef.current;
        camera.position.set(
          Math.sin(yaw) * Math.cos(pitch) * camRadiusDyn,
          camTargetY + Math.sin(pitch) * camRadiusDyn,
          Math.cos(yaw) * Math.cos(pitch) * camRadiusDyn
        );
        camTarget.set(0, camTargetY, 0);
        camera.lookAt(camTarget);
        camera.updateMatrixWorld();
        projViewMat.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);

        gl.clearColor(cfg.arenaRgb[0], cfg.arenaRgb[1], cfg.arenaRgb[2], 1.0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        // Apply base pelvis position from worldAnchor + clip pose offsets
        let basePelvisY = 0.9;
        let basePelvisZ = 0;
        if (cfg.worldAnchor === 'benchSupine') {
          basePelvisY = 0.5;
          basePelvisZ = 0.14;
        } else if (cfg.worldAnchor === 'benchSeated') {
          basePelvisY = 0.5;
          basePelvisZ = 0.08;
        } else if (cfg.worldAnchor === 'matSupine') {
          basePelvisY = 0.12;
          basePelvisZ = 0.12;
        } else if (cfg.worldAnchor === 'pullupBar') {
          basePelvisY = 1.38;
          basePelvisZ = 0;
        } else if (cfg.worldAnchor === 'dipBars') {
          basePelvisY = 1.05;
          basePelvisZ = 0;
        }

        pelvis.position.set(p.pelvisPosX, basePelvisY + p.pelvisPosY, basePelvisZ + p.pelvisPosZ);
        pelvis.rotation.set(p.pelvisRotX, p.pelvisRotY, p.pelvisRotZ);
        torso.rotation.set(p.torsoRotX, p.torsoRotY, p.torsoRotZ);
        head.rotation.set(p.headRotX, p.headRotY, p.headRotZ);

        armL.shoulder.rotation.set(p.shoulderLRotX, p.shoulderLRotY, p.shoulderLRotZ);
        armL.elbow.rotation.set(p.elbowLRotX, 0, 0);
        armR.shoulder.rotation.set(p.shoulderRRotX, p.shoulderRRotY, p.shoulderRRotZ);
        armR.elbow.rotation.set(p.elbowRRotX, 0, 0);

        legL.hip.rotation.set(p.hipLRotX, p.hipLRotY, p.hipLRotZ);
        legL.knee.rotation.set(p.kneeLRotX, 0, 0);
        legL.ankle.rotation.set(p.ankleLRotX, 0, 0);

        legR.hip.rotation.set(p.hipRRotX, p.hipRRotY, p.hipRRotZ);
        legR.knee.rotation.set(p.kneeRRotX, 0, 0);
        legR.ankle.rotation.set(p.ankleRRotX, 0, 0);

        sceneRoot.updateMatrixWorld(true);

        // Ground-contact solver: pin lowest foot (and hands when prone/plank/push-up) to floor/mat
        if (cfg.lockFootToFloor && cfg.worldAnchor === 'floorFeet') {
          let minY = Infinity;
          const contacts = [
            { node: legL.ankle, v: legL.heelLocal, pad: 0 },
            { node: legL.ankle, v: legL.toeLocal, pad: 0 },
            { node: legR.ankle, v: legR.heelLocal, pad: 0 },
            { node: legR.ankle, v: legR.toeLocal, pad: 0 },
          ];
          for (let i = 0; i < contacts.length; i++) {
            tmpVec.copy(contacts[i].v).applyMatrix4(contacts[i].node.matrixWorld);
            if (tmpVec.y < minY) minY = tmpVec.y;
          }
          // For prone/plank/push-up/quadruped postures, keep hands above mat/floor (y >= 0.045), except when on rings
          const hasRings = activeProps.some((ap) => ap.type === 'gym_rings');
          if (pelvis.rotation.x > 0.85 && !hasRings) {
            const hasMat = activeProps.some((ap) => ap.type === 'mat');
            const handFloor = hasMat ? 0.06 : 0.042;
            tmpVecL.set(0, 0, 0).applyMatrix4(handLAttach.matrixWorld);
            tmpVecR.set(0, 0, 0).applyMatrix4(handRAttach.matrixWorld);
            const lowestHand = Math.min(tmpVecL.y, tmpVecR.y) - handFloor;
            if (lowestHand < minY) minY = lowestHand;
          }
          if (Number.isFinite(minY)) {
            pelvis.position.y -= minY;
            sceneRoot.updateMatrixWorld(true);
          }
        }

        // Pin hands to pull-up bar (y = 2.12) so arms never float during chin-ups / pull-ups / hanging raises
        if (cfg.worldAnchor === 'pullupBar' && pullupBarNode.visible) {
          tmpVecL.set(0, 0, 0).applyMatrix4(handLAttach.matrixWorld);
          tmpVecR.set(0, 0, 0).applyMatrix4(handRAttach.matrixWorld);
          const avgHandY = (tmpVecL.y + tmpVecR.y) * 0.5;
          pelvis.position.y += 2.12 - avgHandY;
          sceneRoot.updateMatrixWorld(true);
        }

        // Update two-hand & dynamic props so hands stay on grips and bars stay level
        tmpVecL.set(0, 0, 0).applyMatrix4(handLAttach.matrixWorld);
        tmpVecR.set(0, 0, 0).applyMatrix4(handRAttach.matrixWorld);
        tmpMid.addVectors(tmpVecL, tmpVecR).multiplyScalar(0.5);

        if (barbellNode.visible) {
          barbellNode.position.copy(tmpMid);
          barbellNode.rotation.set(0, 0, 0);
        }
        if (ezBarNode.visible) {
          ezBarNode.position.copy(tmpMid);
          ezBarNode.rotation.set(0, 0, 0);
        }
        if (trapBarNode.visible) {
          trapBarNode.position.set(0, tmpMid.y, 0);
        }
        if (dbSingleNode.visible) {
          const singleSpec = activeProps.find((ap) => ap.type === 'dumbbell_single');
          if (singleSpec?.attachTo === 'rightHand') {
            dbSingleNode.position.copy(tmpVecR);
          } else {
            dbSingleNode.position.copy(tmpMid);
          }
        }
        if (kbNode.visible) {
          const kbSpec = activeProps.find((ap) => ap.type === 'kettlebell');
          kbNode.position.copy(kbSpec?.attachTo === 'rightHand' ? tmpVecR : tmpMid);
        }
        if (plateNode.visible) plateNode.position.copy(tmpMid);
        if (medBallNode.visible) medBallNode.position.copy(tmpMid);
        if (abWheelNode.visible) {
          abWheelNode.position.set(tmpMid.x, Math.max(0.1, tmpMid.y), tmpMid.z);
          abWheelNode.rotation.set(0, 0, 0);
        }

        const bpSpec = activeProps.find((ap) => ap.type === 'backpack');
        if (bpSpec) {
          const wearOnBack = bpSpec.attachTo === 'upperBack';
          backpackBackNode.visible = wearOnBack;
          backpackHandNode.visible = !wearOnBack;
          if (!wearOnBack) {
            backpackHandNode.position.copy(bpSpec.attachTo === 'rightHand' ? tmpVecR : tmpMid);
          }
        }

        if (bandNode.visible) {
          // Stretch band between floor midfoot (0, 0.02, 0.04) and hand midpoint
          tmpDir.set(tmpMid.x, tmpMid.y - 0.02, tmpMid.z - 0.04);
          const len = Math.max(0.1, tmpDir.length());
          bandNode.position.set(0, 0.02, 0.04);
          tmpDir.normalize();
          tmpQuat.setFromUnitVectors(upAxis, tmpDir);
          bandNode.quaternion.copy(tmpQuat);
          bandNode.scale.set(1, len, 1);
        }

        if (ringsNode.visible) {
          ringLNode.position.copy(tmpVecL);
          ringRNode.position.copy(tmpVecR);

          tmpDir.set(0, tmpVecL.y - 2.05, tmpVecL.z - 0.42);
          const lenL = Math.max(0.1, tmpDir.length());
          strapLNode.position.set(tmpVecL.x, 2.05, 0.42);
          tmpDir.normalize();
          tmpQuat.setFromUnitVectors(upAxis, tmpDir);
          strapLNode.quaternion.copy(tmpQuat);
          strapLNode.scale.set(1, lenL, 1);

          tmpDir.set(0, tmpVecR.y - 2.05, tmpVecR.z - 0.42);
          const lenR = Math.max(0.1, tmpDir.length());
          strapRNode.position.set(tmpVecR.x, 2.05, 0.42);
          tmpDir.normalize();
          tmpQuat.setFromUnitVectors(upAxis, tmpDir);
          strapRNode.quaternion.copy(tmpQuat);
          strapRNode.scale.set(1, lenR, 1);
        }

        if (latBarNode.visible) {
          latBarNode.position.copy(tmpMid);
          latBarNode.rotation.set(0, 0, 0);
        }

        if (cableNode.visible) {
          const cableSpec = activeProps.find((ap) => ap.type === 'cable_station');
          const isSingleArmCable =
            cableSpec?.attachTo === 'leftHand' || cableSpec?.attachTo === 'rightHand';
          const targetPt = isSingleArmCable
            ? cfg.activeSide === 'right'
              ? tmpVecR
              : tmpVecL
            : tmpMid;
          const pulleyZ = latBarNode.visible ? 0.04 : -0.74;
          const pulleyY = latBarNode.visible ? 2.06 : isSingleArmCable ? 1.15 : 1.95;
          tmpDir.set(targetPt.x, targetPt.y - pulleyY, targetPt.z - pulleyZ);
          const len = Math.max(0.1, tmpDir.length());
          cableLineNode.position.set(0, pulleyY, pulleyZ);
          tmpDir.normalize();
          tmpQuat.setFromUnitVectors(upAxis, tmpDir);
          cableLineNode.quaternion.copy(tmpQuat);
          cableLineNode.scale.set(1, len, 1);

          cableHandleNode.visible = !latBarNode.visible;
          if (cableHandleNode.visible) {
            cableHandleNode.position.copy(targetPt);
            cableHandleNode.rotation.set(0, pelvis.rotation.y, 0);
          }
        }

        if (dualCableNode.visible) {
          tmpDir.set(tmpVecL.x - 0.82, tmpVecL.y - 1.55, tmpVecL.z + 0.45);
          const lenL = Math.max(0.1, tmpDir.length());
          dualLineL.position.set(0.82, 1.55, -0.45);
          tmpDir.normalize();
          tmpQuat.setFromUnitVectors(upAxis, tmpDir);
          dualLineL.quaternion.copy(tmpQuat);
          dualLineL.scale.set(1, lenL, 1);

          tmpDir.set(tmpVecR.x + 0.82, tmpVecR.y - 1.55, tmpVecR.z + 0.45);
          const lenR = Math.max(0.1, tmpDir.length());
          dualLineR.position.set(-0.82, 1.55, -0.45);
          tmpDir.normalize();
          tmpQuat.setFromUnitVectors(upAxis, tmpDir);
          dualLineR.quaternion.copy(tmpQuat);
          dualLineR.scale.set(1, lenR, 1);

          dualHandleL.position.copy(tmpVecL);
          dualHandleR.position.copy(tmpVecR);
        }

        if (rowingNode.visible) {
          rowingSeatNode.position.set(0, 0, pelvis.position.z);
          rowingHandleNode.position.copy(tmpMid);
          tmpDir.set(tmpMid.x, tmpMid.y - 0.32, tmpMid.z - 0.72);
          const len = Math.max(0.1, tmpDir.length());
          rowingChainNode.position.set(0, 0.32, 0.72);
          tmpDir.normalize();
          tmpQuat.setFromUnitVectors(upAxis, tmpDir);
          rowingChainNode.quaternion.copy(tmpQuat);
          rowingChainNode.scale.set(1, len, 1);
        }

        if (ropeNode.visible) {
          ropeNode.position.copy(tmpMid);
          ropeNode.rotation.x = (nowMs / 1000) * 10.0;
        }

        sceneRoot.updateMatrixWorld(true);

        gl.uniformMatrix4fv(uProjView, false, projViewMat.elements);
        gl.uniform3f(uRimColor, cfg.auraRgb[0], cfg.auraRgb[1], cfg.auraRgb[2]);
        gl.uniform3f(uCameraPos, camera.position.x, camera.position.y, camera.position.z);

        for (let i = 0; i < parts.length; i++) {
          const part = parts[i];
          if (!isDescendantVisible(part.mesh)) continue;
          const modelMat = part.mesh.matrixWorld;
          normalMat.getNormalMatrix(modelMat);

          gl.uniformMatrix4fv(uModel, false, modelMat.elements);
          gl.uniformMatrix3fv(uNormalMat, false, normalMat.elements);
          gl.uniform3f(uColor, part.color[0], part.color[1], part.color[2]);
          gl.uniform1f(uEmissive, part.emissive);
          gl.uniform1f(uAmbientBoost, part.ambientBoost);

          gl.bindBuffer(gl.ARRAY_BUFFER, part.posBuffer);
          gl.enableVertexAttribArray(aPosition);
          gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 0, 0);

          gl.bindBuffer(gl.ARRAY_BUFFER, part.normBuffer);
          gl.enableVertexAttribArray(aNormal);
          gl.vertexAttribPointer(aNormal, 3, gl.FLOAT, false, 0, 0);

          if (part.indexed && part.idxBuffer) {
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, part.idxBuffer);
            gl.drawElements(gl.TRIANGLES, part.count, gl.UNSIGNED_SHORT, 0);
          } else {
            gl.drawArrays(gl.TRIANGLES, 0, part.count);
          }
        }

        gl.endFrameEXP();
        rafRef.current = requestAnimationFrame(renderLoop);
      };

      rafRef.current = requestAnimationFrame(renderLoop);
    } catch (e: any) {
      setGlError(e?.message || 'Unable to start 3D mannequin');
    }
  };

  const containerHeight = viewportHeight ?? DEFAULT_VIEWPORT_H;

  return (
    <View style={[styles.container, { height: containerHeight, backgroundColor: arenaBgHex }]} {...pan.panHandlers}>
      {glError ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{glError}</Text>
        </View>
      ) : (
        <GLView style={styles.glView} onContextCreate={onContextCreate} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#0A0A0C',
  },
  glView: {
    flex: 1,
  },
  errorBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  errorText: {
    color: '#8E8E93',
    fontSize: 13,
    textAlign: 'center',
  },
});

export default Mannequin3DViewer;
