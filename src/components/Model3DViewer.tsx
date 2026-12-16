import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  PanResponder,
  Platform,
  Image,
} from 'react-native';
import { GLView, ExpoWebGLRenderingContext } from 'expo-gl';
import { Asset } from 'expo-asset';
import { File as ExpoFile, Paths } from 'expo-file-system';
import * as THREE from 'three';
import * as Haptics from 'expo-haptics';
import { Character, DEFAULT_CHARACTER_ID, getCharacterImageSource } from '../constants/characters';
import { CHARACTER_MODELS } from '../constants/characterModels';
import { AuraUnlock, ArenaUnlock, EmoteUnlock } from '../constants/unlocks';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const VIEWPORT_H = Math.min(340, Math.round(SCREEN_WIDTH * 0.84));

interface RenderablePart {
  mesh: THREE.Mesh;
  color: [number, number, number];
  emissive: number;
  ambientBoost: number;
  texture: WebGLTexture;
  posBuffer: WebGLBuffer;
  normBuffer: WebGLBuffer;
  uvBuffer: WebGLBuffer;
  idxBuffer: WebGLBuffer | null;
  count: number;
  indexed: boolean;
  isAuraPart?: boolean;
}

interface UnpackedMeshV2 {
  positions: Float32Array;
  normals: Float32Array;
  uvs: Float32Array;
  indices: Uint16Array;
  texUri: string;
}

const VERT_SRC = `
  attribute vec3 aPosition;
  attribute vec3 aNormal;
  attribute vec2 aUv;
  uniform mat4 uProjView;
  uniform mat4 uModel;
  uniform mat3 uNormalMat;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  void main() {
    vec4 worldPos = uModel * vec4(aPosition, 1.0);
    vWorldPos = worldPos.xyz;
    vNormal = normalize(uNormalMat * aNormal);
    vUv = aUv;
    gl_Position = uProjView * worldPos;
  }
`;

const FRAG_SRC = `
  precision mediump float;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  uniform sampler2D uTex;
  uniform vec3 uColor;
  uniform vec3 uRimColor;
  uniform vec3 uCameraPos;
  uniform float uEmissive;
  uniform float uAmbientBoost;
  void main() {
    vec3 N = normalize(vNormal);
    vec3 L1 = normalize(vec3(2.2, 3.8, 3.5));
    vec3 L2 = normalize(vec3(-2.4, 1.5, -2.0));
    vec3 V = normalize(uCameraPos - vWorldPos);

    // 3-band anime cel ramp (shadow -> midtone -> highlight)
    float ndl = dot(N, L1);
    float band1 = smoothstep(-0.08, 0.08, ndl);
    float band2 = smoothstep(0.42, 0.56, ndl);
    float cel = band1 * 0.42 + band2 * 0.28 + max(ndl, 0.0) * 0.30;

    // Hemisphere sky/ground ambient + cool shadow tint for anime depth
    float hemi = N.y * 0.5 + 0.5;
    vec3 shadowTint = mix(vec3(0.48, 0.50, 0.62), vec3(0.86, 0.88, 0.96), hemi);
    float fill = max(dot(N, L2), 0.0) * 0.32;

    // Crisp Fresnel anime rim light + specular highlight
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.5);
    float rim = smoothstep(0.28, 0.78, fresnel) * 0.55;
    vec3 H = normalize(L1 + V);
    float spec = pow(max(dot(N, H), 0.0), 36.0) * 0.26;

    vec3 texRgb = texture2D(uTex, vUv).rgb;
    // Slight vibrance boost for richer anime colors
    float luma = dot(texRgb, vec3(0.299, 0.587, 0.114));
    vec3 vibrantTex = mix(vec3(luma), texRgb, 1.18);

    vec3 albedo = vibrantTex * uColor;
    vec3 lit = albedo * (uAmbientBoost * shadowTint + cel * 0.58 + fill);
    vec3 base = lit + uRimColor * (rim + uEmissive * 0.9) + vec3(1.0, 0.98, 0.95) * spec;

    // Soft filimic highlight roll-off
    base = base / (base + vec3(0.18)) * 1.18;
    gl_FragColor = vec4(clamp(base, 0.0, 1.0), 1.0);
  }
`;

function compileShader(gl: ExpoWebGLRenderingContext, type: number, src: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Failed to create GL shader');
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader) || 'Unknown shader compile error';
    gl.deleteShader(shader);
    throw new Error(info);
  }
  return shader;
}

function linkProgram(gl: ExpoWebGLRenderingContext, vsSrc: string, fsSrc: string): WebGLProgram {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  const prog = gl.createProgram();
  if (!prog) throw new Error('Failed to create GL program');
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    const info = gl.getProgramInfoLog(prog) || 'Unknown link error';
    gl.deleteProgram(prog);
    throw new Error(info);
  }
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  return prog;
}

function hexToRgbTuple(hex: number): [number, number, number] {
  const c = new THREE.Color(hex);
  return [c.r, c.g, c.b];
}

function createWhiteTexture(gl: ExpoWebGLRenderingContext): WebGLTexture {
  const tex = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    1,
    1,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    new Uint8Array([255, 255, 255, 255])
  );
  return tex;
}

function addPrimitivePart(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  colorHex: number,
  emissive: number,
  texture: WebGLTexture,
  gl: ExpoWebGLRenderingContext,
  parts: RenderablePart[],
  pos?: [number, number, number],
  rot?: [number, number, number],
  isAuraPart: boolean = false
): THREE.Mesh {
  const mat = new THREE.MeshBasicMaterial();
  const mesh = new THREE.Mesh(geometry, mat);
  if (pos) mesh.position.set(pos[0], pos[1], pos[2]);
  if (rot) mesh.rotation.set(rot[0], rot[1], rot[2]);
  parent.add(mesh);

  const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute;
  const normAttr = geometry.getAttribute('normal') as THREE.BufferAttribute;
  const idxAttr = geometry.getIndex();
  const zeroUvs = new Float32Array(posAttr.count * 2);

  const posBuffer = gl.createBuffer()!;
  gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(posAttr.array), gl.STATIC_DRAW);

  const normBuffer = gl.createBuffer()!;
  gl.bindBuffer(gl.ARRAY_BUFFER, normBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(normAttr.array), gl.STATIC_DRAW);

  const uvBuffer = gl.createBuffer()!;
  gl.bindBuffer(gl.ARRAY_BUFFER, uvBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, zeroUvs, gl.STATIC_DRAW);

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

  parts.push({
    mesh,
    color: hexToRgbTuple(colorHex),
    emissive,
    ambientBoost: 0.34,
    texture,
    posBuffer,
    normBuffer,
    uvBuffer,
    idxBuffer,
    count,
    indexed,
    isAuraPart,
  });

  return mesh;
}

async function parseAndCacheAnifV2(characterId: string, bytes: Uint8Array): Promise<UnpackedMeshV2> {
  if (bytes.byteLength < 36) {
    throw new Error('Mesh file too small');
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const magic = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]);
  if (magic !== 'ANIF') {
    throw new Error(`Invalid mesh header: ${magic}`);
  }

  const version = view.getUint32(4, true);
  if (version !== 2) {
    throw new Error(`Unsupported mesh version: ${version}`);
  }

  const vertCount = view.getUint32(8, true);
  const faceCount = view.getUint32(12, true);
  const scale = view.getFloat32(16, true);
  const cx = view.getFloat32(20, true);
  const cy = view.getFloat32(24, true);
  const cz = view.getFloat32(28, true);
  const texLen = view.getUint32(32, true);

  const posOffset = 36;
  const normOffset = posOffset + vertCount * 6;
  const uvOffset = normOffset + vertCount * 3;
  const idxOffset = uvOffset + vertCount * 4;
  const texOffset = idxOffset + faceCount * 6;
  const expectedLen = texOffset + texLen;
  if (bytes.byteLength < expectedLen) {
    throw new Error(`Truncated mesh (${bytes.byteLength} < ${expectedLen})`);
  }

  const positions = new Float32Array(vertCount * 3);
  const normals = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices = new Uint16Array(faceCount * 3);

  const invScale = scale / 32767.0;
  for (let i = 0; i < vertCount; i++) {
    const pBase = posOffset + i * 6;
    const i3 = i * 3;
    positions[i3] = view.getInt16(pBase, true) * invScale + cx;
    positions[i3 + 1] = view.getInt16(pBase + 2, true) * invScale + cy;
    positions[i3 + 2] = view.getInt16(pBase + 4, true) * invScale + cz;

    const nBase = normOffset + i3;
    normals[i3] = view.getInt8(nBase) / 127.0;
    normals[i3 + 1] = view.getInt8(nBase + 1) / 127.0;
    normals[i3 + 2] = view.getInt8(nBase + 2) / 127.0;

    const uBase = uvOffset + i * 4;
    const i2 = i * 2;
    uvs[i2] = view.getUint16(uBase, true) / 65535.0;
    uvs[i2 + 1] = view.getUint16(uBase + 2, true) / 65535.0;
  }

  for (let i = 0; i < faceCount * 3; i++) {
    indices[i] = view.getUint16(idxOffset + i * 2, true);
  }

  const jpegBytes = bytes.slice(texOffset, texOffset + texLen);
  let texUri: string;
  if (Platform.OS === 'web') {
    const blob = new Blob([jpegBytes], { type: 'image/jpeg' });
    texUri = URL.createObjectURL(blob);
  } else {
    const safeId = characterId.replace(/[^a-z0-9_]/gi, '_');
    const texFile = new ExpoFile(Paths.cache, `anif_tex_${safeId}_v2.jpg`);
    await texFile.write(jpegBytes);
    texUri = texFile.uri;
  }

  return { positions, normals, uvs, indices, texUri };
}

async function loadCharacterMeshAsset(characterId: string): Promise<UnpackedMeshV2> {
  const mod = CHARACTER_MODELS[characterId] ?? CHARACTER_MODELS[DEFAULT_CHARACTER_ID];
  const asset = Asset.fromModule(mod);
  await asset.downloadAsync();
  const uri = asset.localUri || asset.uri;
  if (!uri) {
    throw new Error(`Missing mesh URI for ${characterId}`);
  }

  let bytes: Uint8Array;
  if (Platform.OS === 'web') {
    const resp = await fetch(uri);
    bytes = new Uint8Array(await resp.arrayBuffer());
  } else {
    const file = new ExpoFile(uri);
    bytes = await file.bytes();
  }

  return parseAndCacheAnifV2(characterId, bytes);
}

function buildStageScene(gl: ExpoWebGLRenderingContext, accentHex: string) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  const particlesGroup = new THREE.Group();
  root.add(body);
  root.add(particlesGroup);

  const parts: RenderablePart[] = [];
  const accentNum = parseInt(accentHex.replace('#', ''), 16);
  const whiteTex = createWhiteTexture(gl);

  // Pedestal Base + Glowing Energy Ring
  addPrimitivePart(
    root,
    new THREE.CylinderGeometry(0.95, 1.08, 0.12, 28),
    0x1a1a24,
    0.0,
    whiteTex,
    gl,
    parts,
    [0, -1.48, 0]
  );
  const auraRing = addPrimitivePart(
    root,
    new THREE.TorusGeometry(1.02, 0.028, 10, 42),
    accentNum,
    0.85,
    whiteTex,
    gl,
    parts,
    [0, -1.41, 0],
    [Math.PI / 2, 0, 0],
    true
  );

  // Orbiting Energy Particles
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const radius = 0.92 + (i % 3) * 0.14;
    addPrimitivePart(
      particlesGroup,
      new THREE.OctahedronGeometry(0.026, 0),
      accentNum,
      0.95,
      whiteTex,
      gl,
      parts,
      [Math.cos(a) * radius, -0.95 + (i % 6) * 0.36, Math.sin(a) * radius],
      undefined,
      true
    );
  }

  return { root, body, auraRing, particlesGroup, parts, whiteTex, rimColor: hexToRgbTuple(accentNum) };
}

function attachPixelSpecsToAnifMesh(
  positions: Float32Array,
  body: THREE.Object3D,
  whiteTex: WebGLTexture,
  gl: ExpoWebGLRenderingContext,
  parts: RenderablePart[]
) {
  let minY = Infinity;
  let maxY = -Infinity;
  const count = positions.length / 3;
  for (let i = 0; i < count; i++) {
    const y = positions[i * 3 + 1];
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  const height = Math.max(0.5, maxY - minY);
  const eyeLow = minY + height * 0.84;
  const eyeHigh = minY + height * 0.93;
  const eyeY = minY + height * 0.885;

  let sumX = 0;
  let eyeCount = 0;
  let minX = Infinity;
  let maxX = -Infinity;
  let maxZ = -Infinity;
  for (let i = 0; i < count; i++) {
    const x = positions[i * 3];
    const y = positions[i * 3 + 1];
    const z = positions[i * 3 + 2];
    if (y >= eyeLow && y <= eyeHigh) {
      sumX += x;
      eyeCount++;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (z > maxZ) maxZ = z;
    }
  }

  const headCenterX = eyeCount > 0 ? sumX / eyeCount : 0;
  const headWidth = eyeCount > 0 ? Math.min(0.42, Math.max(0.2, (maxX - minX) * 0.72)) : 0.28;
  const frontZ = (eyeCount > 0 && Number.isFinite(maxZ) ? maxZ : 0.14) + 0.014;

  const p = headWidth / 14; // 14 pixel units wide
  const depth = p * 0.9;
  const specsGroup = new THREE.Object3D();
  specsGroup.position.set(headCenterX, eyeY, frontZ);
  body.add(specsGroup);

  const black = 0x0b0b0e;
  const glint = 0xf4f4f8;

  // Top full brow bar (14p x 1p)
  addPrimitivePart(specsGroup, new THREE.BoxGeometry(14 * p, 1.1 * p, depth), black, 0.0, whiteTex, gl, parts, [0, 1.4 * p, 0]);
  // Stepped pixel lenses (left & right)
  for (const side of [-1, 1]) {
    addPrimitivePart(specsGroup, new THREE.BoxGeometry(5.2 * p, 1.05 * p, depth), black, 0.0, whiteTex, gl, parts, [side * 4.0 * p, 0.4 * p, 0]);
    addPrimitivePart(specsGroup, new THREE.BoxGeometry(4.0 * p, 1.05 * p, depth), black, 0.0, whiteTex, gl, parts, [side * 3.8 * p, -0.6 * p, 0]);
    addPrimitivePart(specsGroup, new THREE.BoxGeometry(2.8 * p, 0.95 * p, depth), black, 0.0, whiteTex, gl, parts, [side * 3.6 * p, -1.55 * p, 0]);
    // White diagonal pixel glint (matching reference)
    addPrimitivePart(specsGroup, new THREE.BoxGeometry(0.9 * p, 0.9 * p, depth * 0.4), glint, 0.45, whiteTex, gl, parts, [side * 4.8 * p - 0.8 * p, 0.45 * p, depth * 0.45]);
    addPrimitivePart(specsGroup, new THREE.BoxGeometry(0.9 * p, 0.9 * p, depth * 0.4), glint, 0.45, whiteTex, gl, parts, [side * 4.0 * p - 0.2 * p, -0.45 * p, depth * 0.45]);
    addPrimitivePart(specsGroup, new THREE.BoxGeometry(0.9 * p, 0.9 * p, depth * 0.4), glint, 0.45, whiteTex, gl, parts, [side * 3.2 * p + 0.4 * p, -1.3 * p, depth * 0.45]);
    // Temple arm going back toward ear
    addPrimitivePart(specsGroup, new THREE.BoxGeometry(0.8 * p, 0.9 * p, 10 * p), black, 0.0, whiteTex, gl, parts, [side * 6.6 * p, 1.3 * p, -5 * p]);
  }
}

export type WorkoutMovementType =
  | 'idle'
  | 'squat'
  | 'pushup'
  | 'jumpingjack'
  | 'plank'
  | 'lunge'
  | 'situp'
  | 'row'
  | 'generic';

export function resolveWorkoutMovement(exerciseName?: string): WorkoutMovementType {
  if (!exerciseName) return 'idle';
  const n = exerciseName.toLowerCase();
  if (
    n.includes('plank') ||
    n.includes('hollow') ||
    n.includes('dead bug') ||
    n.includes('bird-dog') ||
    n.includes('wall sit') ||
    n.includes('dead hang') ||
    n.includes('hold') ||
    n.includes('carry') ||
    n.includes('stretch') ||
    n.includes('mobility') ||
    n.includes('flow')
  ) {
    return 'plank';
  }
  if (
    n.includes('row') ||
    n.includes('pull-up') ||
    n.includes('pullup') ||
    n.includes('chin-up') ||
    n.includes('pulldown') ||
    n.includes('pull-apart') ||
    n.includes('face pull') ||
    n.includes('curl') ||
    n.includes('raise') ||
    n.includes('shrug') ||
    n.includes('extension') ||
    n.includes('kickback') ||
    n.includes('skullcrusher') ||
    n.includes('pushdown') ||
    n.includes('pullover') ||
    n.includes('shadowbox')
  ) {
    return 'row';
  }
  if (
    n.includes('push-up') ||
    n.includes('pushup') ||
    n.includes('press') ||
    n.includes('dip') ||
    n.includes('bench') ||
    n.includes('fly') ||
    n.includes('crossover') ||
    n.includes('pec-deck')
  ) {
    return 'pushup';
  }
  if (n.includes('lunge') || n.includes('split squat')) {
    return 'lunge';
  }
  if (
    n.includes('squat') ||
    n.includes('deadlift') ||
    n.includes('rdl') ||
    n.includes('hinge') ||
    n.includes('step-up') ||
    n.includes('leg press') ||
    n.includes('bridge') ||
    n.includes('thrust') ||
    n.includes('good-morning') ||
    n.includes('swing') ||
    n.includes('calf')
  ) {
    return 'squat';
  }
  if (
    n.includes('jumping jack') ||
    n.includes('burpee') ||
    n.includes('jump') ||
    n.includes('hop') ||
    n.includes('sprint') ||
    n.includes('mountain climber') ||
    n.includes('skater') ||
    n.includes('high knees') ||
    n.includes('march') ||
    n.includes('walk') ||
    n.includes('jog') ||
    n.includes('run') ||
    n.includes('bike') ||
    n.includes('cycling') ||
    n.includes('spin') ||
    n.includes('elliptical') ||
    n.includes('climber') ||
    n.includes('sled') ||
    n.includes('prowler') ||
    n.includes('slam') ||
    n.includes('throw')
  ) {
    return 'jumpingjack';
  }
  if (
    n.includes('sit-up') ||
    n.includes('situp') ||
    n.includes('crunch') ||
    n.includes('v-sit') ||
    n.includes('leg raise') ||
    n.includes('knee raise') ||
    n.includes('toes-to-bar') ||
    n.includes('flutter') ||
    n.includes('wiper') ||
    n.includes('woodchopper') ||
    n.includes('rollout') ||
    n.includes('tuck')
  ) {
    return 'situp';
  }
  return 'generic';
}

interface Props {
  character: Character;
  /** Optional exercise name for procedural workout animation */
  exerciseName?: string;
  /** Whether the character is actively performing the exercise (false during ready/rest/pause) */
  isExercising?: boolean;
  /** Whether the workout is paused */
  isPaused?: boolean;
  /** Cycle duration in seconds (default 3) */
  tempoSeconds?: number;
  /** Optional shared ref holding normalized cycle phase [0, 1) */
  animationPhaseRef?: React.MutableRefObject<number>;
  /** Optional viewport height override */
  viewportHeight?: number;
  /** Optional unlocked aura cosmetic */
  aura?: AuraUnlock;
  /** Optional unlocked arena cosmetic */
  arena?: ArenaUnlock;
  /** Optional unlocked victory emote */
  emote?: EmoteUnlock;
  /** Incrementing trigger to play victory emote */
  emoteTrigger?: number;
  /** Whether the model slowly auto-rotates (default true) */
  autoRotate?: boolean;
}

class GLSafeBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }
  componentDidCatch(err: any) {
    console.warn('Model3DViewer boundary caught:', err);
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export const Model3DViewer: React.FC<Props> = ({
  character,
  exerciseName,
  isExercising = false,
  isPaused = false,
  tempoSeconds = 3,
  animationPhaseRef,
  viewportHeight,
  aura,
  arena,
  emote,
  emoteTrigger = 0,
  autoRotate = true,
}) => {
  const accent = useMemo(
    () => character.accentColor ?? '#FF5E1E',
    [character.accentColor]
  );

  const effectiveAuraHex = useMemo(() => {
    if (!aura || aura.color === 'character') return accent;
    return aura.color;
  }, [aura, accent]);

  const auraRgb = useMemo(
    () => hexToRgbTuple(parseInt(effectiveAuraHex.replace('#', ''), 16)),
    [effectiveAuraHex]
  );

  const arenaBgHex = arena?.backgroundColor ?? '#0A0A0C';
  const arenaRgb = useMemo(
    () => hexToRgbTuple(parseInt(arenaBgHex.replace('#', ''), 16)),
    [arenaBgHex]
  );

  const cosmeticsRef = useRef({
    auraRgb,
    arenaRgb,
    particleStyle: aura?.particleStyle ?? 'dots',
    emoteId: emote?.id ?? 'flex',
    emoteTrigger,
  });
  cosmeticsRef.current = {
    auraRgb,
    arenaRgb,
    particleStyle: aura?.particleStyle ?? 'dots',
    emoteId: emote?.id ?? 'flex',
    emoteTrigger,
  };

  const [meshLoaded, setMeshLoaded] = useState(false);
  const [glError, setGlError] = useState<string | null>(null);

  const yawRef = useRef(0.24);
  const pitchRef = useRef(0.06);
  const startYawRef = useRef(0.24);
  const startPitchRef = useRef(0.06);
  const isDraggingRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const disposedRef = useRef(false);
  const lastQuadRef = useRef(-1);

  // Refs synced without restarting GLView or renderLoop
  const animConfigRef = useRef({
    movement: resolveWorkoutMovement(exerciseName),
    isExercising,
    isPaused,
    tempoSeconds: Math.max(0.5, tempoSeconds),
    autoRotate,
  });
  animConfigRef.current = {
    movement: resolveWorkoutMovement(exerciseName),
    isExercising,
    isPaused,
    tempoSeconds: Math.max(0.5, tempoSeconds),
    autoRotate,
  };

  useEffect(() => {
    disposedRef.current = false;
    setGlError(null);
    setMeshLoaded(false);
    yawRef.current = 0.24;
    pitchRef.current = 0.06;

    return () => {
      disposedRef.current = true;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [character.id]);

  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_e, g) =>
        Math.abs(g.dx) > 2 || Math.abs(g.dy) > 2,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => {
        isDraggingRef.current = true;
        startYawRef.current = yawRef.current;
        startPitchRef.current = pitchRef.current;
      },
      onPanResponderRelease: () => {
        isDraggingRef.current = false;
      },
      onPanResponderTerminate: () => {
        isDraggingRef.current = false;
      },
      onPanResponderMove: (_e, g) => {
        const nextYaw = startYawRef.current + g.dx * 0.012;
        const nextPitch = Math.max(-0.35, Math.min(0.42, startPitchRef.current + g.dy * 0.006));
        yawRef.current = nextYaw;
        pitchRef.current = nextPitch;

        const deg = Math.round(((nextYaw * 180) / Math.PI) % 360 + 360) % 360;
        const quad = Math.round(deg / 90) % 4;
        if (quad !== lastQuadRef.current) {
          lastQuadRef.current = quad;
          if (Platform.OS !== 'web') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
          }
        }
      },
    })
  ).current;

  const onContextCreate = (gl: ExpoWebGLRenderingContext) => {
    try {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }

      const width = Math.max(1, gl.drawingBufferWidth || 600);
      const height = Math.max(1, gl.drawingBufferHeight || 600);

      gl.viewport(0, 0, width, height);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.CULL_FACE);
      gl.cullFace(gl.BACK);
      gl.clearColor(0.039, 0.039, 0.047, 1.0); // #0A0A0C

      const program = linkProgram(gl, VERT_SRC, FRAG_SRC);
      gl.useProgram(program);

      const aPosition = gl.getAttribLocation(program, 'aPosition');
      const aNormal = gl.getAttribLocation(program, 'aNormal');
      const aUv = gl.getAttribLocation(program, 'aUv');
      const uProjView = gl.getUniformLocation(program, 'uProjView');
      const uModel = gl.getUniformLocation(program, 'uModel');
      const uNormalMat = gl.getUniformLocation(program, 'uNormalMat');
      const uTex = gl.getUniformLocation(program, 'uTex');
      const uColor = gl.getUniformLocation(program, 'uColor');
      const uRimColor = gl.getUniformLocation(program, 'uRimColor');
      const uCameraPos = gl.getUniformLocation(program, 'uCameraPos');
      const uEmissive = gl.getUniformLocation(program, 'uEmissive');
      const uAmbientBoost = gl.getUniformLocation(program, 'uAmbientBoost');

      const { root, body, auraRing, particlesGroup, parts, whiteTex, rimColor } = buildStageScene(
        gl,
        accent
      );

      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
      camera.position.set(0, 0.12, 4.35);
      camera.lookAt(0, -0.14, 0);
      camera.updateMatrixWorld();

      const projViewMat = new THREE.Matrix4().multiplyMatrices(
        camera.projectionMatrix,
        camera.matrixWorldInverse
      );
      const normalMat = new THREE.Matrix3();

      gl.uniform1i(uTex, 0);
      gl.uniform3f(uRimColor, rimColor[0], rimColor[1], rimColor[2]);
      gl.uniform3f(uCameraPos, camera.position.x, camera.position.y, camera.position.z);
      gl.uniformMatrix4fv(uProjView, false, new Float32Array(projViewMat.elements));

      const charIdAtLaunch = character.id;
      loadCharacterMeshAsset(charIdAtLaunch)
        .then(async (unpacked) => {
          if (disposedRef.current) return;

          const charTex = gl.createTexture()!;
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, charTex);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

          if (Platform.OS === 'web') {
            await new Promise<void>((resolve, reject) => {
              const imgEl = new (window as any).Image();
              imgEl.onload = () => {
                gl.bindTexture(gl.TEXTURE_2D, charTex);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgEl);
                URL.revokeObjectURL(unpacked.texUri);
                resolve();
              };
              imgEl.onerror = reject;
              imgEl.src = unpacked.texUri;
            });
          } else {
            gl.texImage2D(
              gl.TEXTURE_2D,
              0,
              gl.RGBA,
              gl.RGBA,
              gl.UNSIGNED_BYTE,
              { localUri: unpacked.texUri } as any
            );
          }

          if (disposedRef.current) return;

          const charMesh = new THREE.Mesh(
            new THREE.BufferGeometry(),
            new THREE.MeshBasicMaterial()
          );
          body.add(charMesh);

          const posBuffer = gl.createBuffer()!;
          gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
          gl.bufferData(gl.ARRAY_BUFFER, unpacked.positions, gl.STATIC_DRAW);

          const normBuffer = gl.createBuffer()!;
          gl.bindBuffer(gl.ARRAY_BUFFER, normBuffer);
          gl.bufferData(gl.ARRAY_BUFFER, unpacked.normals, gl.STATIC_DRAW);

          const uvBuffer = gl.createBuffer()!;
          gl.bindBuffer(gl.ARRAY_BUFFER, uvBuffer);
          gl.bufferData(gl.ARRAY_BUFFER, unpacked.uvs, gl.STATIC_DRAW);

          const idxBuffer = gl.createBuffer()!;
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuffer);
          gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, unpacked.indices, gl.STATIC_DRAW);

          parts.push({
            mesh: charMesh,
            color: [1.0, 1.0, 1.0],
            emissive: 0.0,
            ambientBoost: 0.56,
            texture: charTex,
            posBuffer,
            normBuffer,
            uvBuffer,
            idxBuffer,
            count: unpacked.indices.length,
            indexed: true,
          });

          attachPixelSpecsToAnifMesh(unpacked.positions, body, whiteTex, gl, parts);

          setMeshLoaded(true);
        })
        .catch((err) => {
          console.warn('Character mesh load error:', err);
          if (!disposedRef.current) {
            setGlError(err?.message || 'Failed to load 3D character mesh');
          }
        });

      const startMs = Date.now();
      let lastSeenEmoteTrigger = cosmeticsRef.current.emoteTrigger;
      let emoteStartMs: number | null = null;

      const renderLoop = () => {
        if (disposedRef.current) return;
        rafRef.current = requestAnimationFrame(renderLoop);
        const nowMs = Date.now();
        const t = (nowMs - startMs) / 1000;
        const cos = cosmeticsRef.current;

        if (cos.emoteTrigger !== lastSeenEmoteTrigger) {
          lastSeenEmoteTrigger = cos.emoteTrigger;
          if (cos.emoteTrigger > 0) {
            emoteStartMs = nowMs;
          }
        }

        gl.clearColor(cos.arenaRgb[0], cos.arenaRgb[1], cos.arenaRgb[2], 1.0);
        gl.uniform3f(uRimColor, cos.auraRgb[0], cos.auraRgb[1], cos.auraRgb[2]);

        if (!isDraggingRef.current && animConfigRef.current.autoRotate) {
          yawRef.current += 0.01;
        }

        root.rotation.y = yawRef.current;
        root.rotation.x = pitchRef.current;

        const cfg = animConfigRef.current;
        let targetPosY = Math.sin(t * 2.0) * 0.016;
        let targetPosZ = 0;
        let targetRotX = 0;
        let targetRotY = 0;
        let targetRotZ = 0;
        let targetScaleX = 1;
        let targetScaleY = 1;
        let targetScaleZ = 1;

        if (emoteStartMs !== null) {
          const ep = (nowMs - emoteStartMs) / 1000;
          if (ep >= 1.0) {
            emoteStartMs = null;
          } else {
            const arc = Math.sin(ep * Math.PI);
            if (cos.emoteId === 'spin') {
              targetRotY = ep * Math.PI * 2;
              targetPosY = arc * 0.22;
            } else if (cos.emoteId === 'leap') {
              targetPosY = arc * 0.45;
              targetScaleY = 1 + arc * 0.08;
            } else {
              // 'flex'
              targetRotX = -0.15 * arc;
              targetScaleX = 1 + 0.09 * arc;
              targetScaleY = 1 + 0.09 * arc;
              targetScaleZ = 1 + 0.09 * arc;
            }
          }
        } else if (cfg.isExercising && !cfg.isPaused && cfg.movement !== 'idle') {
          const rawPhase = animationPhaseRef
            ? Math.max(0, animationPhaseRef.current)
            : (t / cfg.tempoSeconds) % 2;
          const p = rawPhase % 1;
          const repParity = Math.floor(rawPhase) % 2 === 0 ? 1 : -1;
          const wave = 0.5 - 0.5 * Math.cos(p * Math.PI * 2);
          const hop = Math.sin(p * Math.PI);

          switch (cfg.movement) {
            case 'squat':
              targetPosY = -0.34 * wave;
              targetPosZ = -0.06 * wave;
              targetRotX = 0.22 * wave;
              targetScaleX = 1 + 0.05 * wave;
              targetScaleY = 1 - 0.14 * wave;
              targetScaleZ = 1 + 0.05 * wave;
              break;
            case 'pushup':
              targetRotX = 1.05;
              targetPosY = -0.18 - 0.22 * wave;
              targetPosZ = 0.08 * wave;
              break;
            case 'row':
              targetRotX = 0.28 * wave;
              targetRotY = repParity * 0.18 * wave;
              targetPosY = -0.08 * wave;
              targetPosZ = -0.1 * wave;
              targetScaleX = 1 + 0.05 * wave;
              break;
            case 'jumpingjack':
              targetPosY = 0.28 * hop;
              targetRotZ = repParity * Math.sin(p * Math.PI * 2) * 0.06;
              targetScaleX = 1 + 0.1 * wave;
              targetScaleY = 1 + 0.04 * hop;
              targetScaleZ = 1 + 0.06 * wave;
              break;
            case 'plank':
              targetRotX = 1.22;
              targetPosY = -0.38 + Math.sin(t * 2.6) * 0.018;
              targetScaleY = 1 + Math.sin(t * 2.6) * 0.015;
              break;
            case 'lunge':
              targetPosY = -0.26 * wave;
              targetRotX = 0.14 * wave;
              targetRotZ = repParity * 0.12 * wave;
              targetScaleX = 1 + 0.03 * wave;
              targetScaleY = 1 - 0.08 * wave;
              break;
            case 'situp':
              targetRotX = -0.55 + 0.78 * wave;
              targetPosY = -0.22 + 0.1 * wave;
              targetPosZ = 0.12 * wave;
              break;
            case 'generic':
            default:
              targetPosY = -0.16 * wave;
              targetRotX = 0.1 * wave;
              targetScaleX = 1 + 0.04 * wave;
              targetScaleY = 1 - 0.06 * wave;
              targetScaleZ = 1 + 0.04 * wave;
              break;
          }
        }

        const lerpAlpha = 0.18;
        body.position.y += (targetPosY - body.position.y) * lerpAlpha;
        body.position.z += (targetPosZ - body.position.z) * lerpAlpha;
        body.rotation.x += (targetRotX - body.rotation.x) * lerpAlpha;
        body.rotation.y += (targetRotY - body.rotation.y) * lerpAlpha;
        body.rotation.z += (targetRotZ - body.rotation.z) * lerpAlpha;
        body.scale.x += (targetScaleX - body.scale.x) * lerpAlpha;
        body.scale.y += (targetScaleY - body.scale.y) * lerpAlpha;
        body.scale.z += (targetScaleZ - body.scale.z) * lerpAlpha;

        const ringSpeed = cfg.isExercising && !cfg.isPaused ? 1.5 : 0.8;
        auraRing.rotation.z = t * ringSpeed;
        if (cos.particleStyle === 'sparks') {
          particlesGroup.rotation.y = -t * 1.25;
          particlesGroup.position.y = Math.sin(t * 3.0) * 0.07;
        } else if (cos.particleStyle === 'rings') {
          particlesGroup.rotation.y = t * 0.9;
          particlesGroup.rotation.z = Math.sin(t * 1.2) * 0.18;
          particlesGroup.position.y = 0;
        } else {
          particlesGroup.rotation.y = -t * 0.65;
          particlesGroup.rotation.z = 0;
          particlesGroup.position.y = Math.sin(t * 1.6) * 0.03;
        }

        root.updateMatrixWorld(true);

        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        for (let i = 0; i < parts.length; i++) {
          const p = parts[i];
          const activeColor = p.isAuraPart ? cos.auraRgb : p.color;
          normalMat.getNormalMatrix(p.mesh.matrixWorld);

          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, p.texture);

          gl.uniformMatrix4fv(uModel, false, new Float32Array(p.mesh.matrixWorld.elements));
          gl.uniformMatrix3fv(uNormalMat, false, new Float32Array(normalMat.elements));
          gl.uniform3f(uColor, activeColor[0], activeColor[1], activeColor[2]);
          gl.uniform1f(uEmissive, p.emissive);
          gl.uniform1f(uAmbientBoost, p.ambientBoost);

          gl.bindBuffer(gl.ARRAY_BUFFER, p.posBuffer);
          gl.enableVertexAttribArray(aPosition);
          gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 0, 0);

          gl.bindBuffer(gl.ARRAY_BUFFER, p.normBuffer);
          gl.enableVertexAttribArray(aNormal);
          gl.vertexAttribPointer(aNormal, 3, gl.FLOAT, false, 0, 0);

          gl.bindBuffer(gl.ARRAY_BUFFER, p.uvBuffer);
          gl.enableVertexAttribArray(aUv);
          gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 0, 0);

          if (p.indexed && p.idxBuffer) {
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, p.idxBuffer);
            gl.drawElements(gl.TRIANGLES, p.count, gl.UNSIGNED_SHORT, 0);
          } else {
            gl.drawArrays(gl.TRIANGLES, 0, p.count);
          }
        }

        gl.flush();
        gl.endFrameEXP();
      };

      renderLoop();
    } catch (err: any) {
      console.warn('GLView 3D init error:', err);
      setGlError(err?.message || 'GL init failed');
    }
  };

  const portraitFallback = (
    <View style={styles.fallbackStage}>
      <Image
        source={getCharacterImageSource(character)}
        style={styles.fallbackImage}
        resizeMode="contain"
      />
      {glError ? (
        <Text style={[styles.fallbackTitle, { color: accent }]}>{glError}</Text>
      ) : null}
    </View>
  );

  return (
    <View style={styles.root}>
      <View
        style={[
          styles.viewport,
          { backgroundColor: arenaBgHex },
          arena?.glowColor ? { borderWidth: 1, borderColor: arena.glowColor } : null,
          viewportHeight ? { height: viewportHeight } : null,
        ]}
        {...pan.panHandlers}
      >
        {!glError ? (
          <GLSafeBoundary key={character.id} fallback={portraitFallback}>
            <GLView
              key={character.id}
              style={styles.glView}
              onContextCreate={onContextCreate}
            />
          </GLSafeBoundary>
        ) : (
          portraitFallback
        )}

        {!meshLoaded && !glError && (
          <View style={styles.loadingPill} pointerEvents="none">
            <Text style={styles.loadingText}>Loading 3D figure...</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    marginHorizontal: 16,
    marginBottom: 14,
  },
  viewport: {
    height: VIEWPORT_H,
    borderRadius: 24,
    backgroundColor: '#0A0A0C',
    overflow: 'hidden',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  glView: {
    width: '100%',
    height: '100%',
  },
  fallbackStage: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  fallbackImage: {
    width: '80%',
    height: '82%',
  },
  fallbackEmoji: {
    fontSize: 64,
    marginBottom: 8,
  },
  fallbackTitle: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
  loadingPill: {
    position: 'absolute',
    backgroundColor: 'rgba(10,10,12,0.85)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  loadingText: {
    color: '#D1D1D6',
    fontSize: 11,
    fontWeight: '600',
  },
});

export default Model3DViewer;
