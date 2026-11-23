import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  PanResponder,
  StyleProp,
  ViewStyle,
} from 'react-native';

/**
 * ============================================================================
 * TODO: 3D Character Model Rendering Integration (Three.js / react-three-fiber)
 * ============================================================================
 * Replace this 2.5D interactive placeholder with real-time GLB / GLTF model
 * rendering powered by `@react-three/fiber` and `@react-three/drei`:
 *
 * import { Canvas } from '@react-three/fiber';
 * import { useGLTF, OrbitControls, Environment } from '@react-three/drei';
 *
 * function AnimeAvatarModel({ modelPath, rotationY }: { modelPath: string; rotationY: number }) {
 *   const { scene } = useGLTF(modelPath);
 *   return <primitive object={scene} rotation={[0, rotationY, 0]} scale={1.2} position={[0, -1, 0]} />;
 * }
 *
 * Usage:
 * <Canvas camera={{ position: [0, 1.2, 2.5], fov: 45 }}>
 *   <ambientLight intensity={0.8} />
 *   <pointLight position={[10, 10, 10]} intensity={1.5} color={characterAccent} />
 *   <AnimeAvatarModel modelPath="/assets/models/character.glb" rotationY={panAngle} />
 *   <OrbitControls enableZoom={false} enablePan={false} />
 * </Canvas>
 * ============================================================================
 */

export interface CharacterViewerProps {
  /** Character emoji avatar (defaults to '⚡') */
  characterEmoji?: string;
  /** Character display name */
  characterName?: string;
  /** Character archetype / class */
  archetype?: string;
  /** Accent color for gradient aura (defaults to #FF6B4A) */
  accentColor?: string;
  /** Container diameter size in pixels (defaults to 260) */
  size?: number;
  /** Custom wrapper style */
  style?: StyleProp<ViewStyle>;
}

export const CharacterViewer: React.FC<CharacterViewerProps> = ({
  characterEmoji = '⚡',
  characterName = 'Shadow Striker',
  archetype = 'Agility Type',
  accentColor = '#FF6B4A',
  size = 260,
  style,
}) => {
  // Animated values for floating, pulsing aura, and sparkle dots
  const floatAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const sparkle1 = useRef(new Animated.Value(0.2)).current;
  const sparkle2 = useRef(new Animated.Value(0.4)).current;
  const sparkle3 = useRef(new Animated.Value(0.6)).current;
  const sparkle4 = useRef(new Animated.Value(0.3)).current;

  // Interactive simulated rotation on swipe
  const [rotationDeg, setRotationDeg] = useState(0);
  const lastXRef = useRef(0);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: (_evt, gestureState) => {
        lastXRef.current = gestureState.x0;
      },
      onPanResponderMove: (_evt, gestureState) => {
        const delta = gestureState.dx;
        setRotationDeg((prev) => (prev + delta * 0.4) % 360);
      },
      onPanResponderRelease: () => {
        lastXRef.current = 0;
      },
    })
  ).current;

  useEffect(() => {
    // Gentle floating character loop
    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -8,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 6,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    );

    // Glowing aura pulse loop
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.08,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.96,
          duration: 1800,
          useNativeDriver: true,
        }),
      ])
    );

    // Sparkle twinkling loops with staggered delays
    const createSparkle = (anim: Animated.Value, duration: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 1,
            duration: duration,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0.1,
            duration: duration,
            useNativeDriver: true,
          }),
        ])
      );

    const s1 = createSparkle(sparkle1, 800);
    const s2 = createSparkle(sparkle2, 1100);
    const s3 = createSparkle(sparkle3, 950);
    const s4 = createSparkle(sparkle4, 1300);

    floatLoop.start();
    pulseLoop.start();
    s1.start();
    s2.start();
    s3.start();
    s4.start();

    return () => {
      floatLoop.stop();
      pulseLoop.stop();
      s1.stop();
      s2.stop();
      s3.stop();
      s4.stop();
    };
  }, [floatAnim, pulseAnim, sparkle1, sparkle2, sparkle3, sparkle4]);

  const circleRadius = size / 2;

  return (
    <View style={[styles.rootContainer, style]}>
      {/* Interactive 3D Sphere Canvas Area */}
      <View
        {...panResponder.panHandlers}
        style={[
          styles.viewportContainer,
          { width: size, height: size },
        ]}
      >
        {/* Outer Radiant Glow Rings */}
        <Animated.View
          style={[
            styles.auraRingOuter,
            {
              width: size * 0.95,
              height: size * 0.95,
              borderRadius: (size * 0.95) / 2,
              borderColor: `${accentColor}44`,
              transform: [{ scale: pulseAnim }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.auraRingMiddle,
            {
              width: size * 0.82,
              height: size * 0.82,
              borderRadius: (size * 0.82) / 2,
              borderColor: `${accentColor}88`,
              backgroundColor: `${accentColor}12`,
            },
          ]}
        />

        {/* Gradient Core Sphere Simulation */}
        <View
          style={[
            styles.gradientCircle,
            {
              width: size * 0.68,
              height: size * 0.68,
              borderRadius: (size * 0.68) / 2,
              backgroundColor: '#1E1C2B',
              borderColor: accentColor,
            },
          ]}
        >
          {/* Inner Light Glow */}
          <View
            style={[
              styles.innerGlow,
              {
                backgroundColor: `${accentColor}2A`,
              },
            ]}
          />

          {/* Floating Emoji Avatar with simulated 3D swipe angle */}
          <Animated.View
            style={[
              styles.emojiContainer,
              {
                transform: [
                  { translateY: floatAnim },
                  { rotateY: `${rotationDeg}deg` },
                ],
              },
            ]}
          >
            <Text style={[styles.emojiText, { fontSize: size * 0.28 }]}>
              {characterEmoji}
            </Text>
          </Animated.View>

          {/* Floor Ring / Grounding 3D Shadow */}
          <View
            style={[
              styles.floorShadow,
              {
                width: size * 0.45,
                backgroundColor: `${accentColor}40`,
              },
            ]}
          />
        </View>

        {/* Animated Sparkle Particles */}
        <Animated.View
          style={[
            styles.sparkleDot,
            {
              top: circleRadius * 0.25,
              left: circleRadius * 0.35,
              opacity: sparkle1,
              backgroundColor: accentColor,
            },
          ]}
        >
          <Text style={styles.sparkleIcon}>✦</Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.sparkleDot,
            {
              top: circleRadius * 0.2,
              right: circleRadius * 0.3,
              opacity: sparkle2,
              backgroundColor: '#4AFF8B',
            },
          ]}
        >
          <Text style={[styles.sparkleIcon, { color: '#4AFF8B' }]}>★</Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.sparkleDot,
            {
              bottom: circleRadius * 0.45,
              left: circleRadius * 0.2,
              opacity: sparkle3,
              backgroundColor: '#FFFFFF',
            },
          ]}
        >
          <Text style={[styles.sparkleIcon, { color: '#FFFFFF' }]}>✦</Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.sparkleDot,
            {
              bottom: circleRadius * 0.35,
              right: circleRadius * 0.25,
              opacity: sparkle4,
              backgroundColor: accentColor,
            },
          ]}
        >
          <Text style={styles.sparkleIcon}>★</Text>
        </Animated.View>
      </View>

      {/* Meta Labels & Explore Hint */}
      <View style={styles.infoContainer}>
        {characterName ? (
          <Text style={styles.nameText}>{characterName}</Text>
        ) : null}
        {archetype ? (
          <View
            style={[
              styles.archetypeBadge,
              { borderColor: `${accentColor}66` },
            ]}
          >
            <Text style={[styles.archetypeText, { color: accentColor }]}>
              {archetype.toUpperCase()}
            </Text>
          </View>
        ) : null}

        {/* Rotate exploration cue */}
        <View style={styles.rotateHintRow}>
          <Text style={styles.rotateIcon}>⟲</Text>
          <Text style={styles.rotateText}>Rotate to explore</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  rootContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
  },
  viewportContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  auraRingOuter: {
    position: 'absolute',
    borderWidth: 1.5,
    borderStyle: 'dashed',
  },
  auraRingMiddle: {
    position: 'absolute',
    borderWidth: 1,
  },
  gradientCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 16,
    elevation: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  innerGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 999,
  },
  emojiContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  emojiText: {
    textAlign: 'center',
  },
  floorShadow: {
    position: 'absolute',
    bottom: 12,
    height: 8,
    borderRadius: 4,
    opacity: 0.8,
  },
  sparkleDot: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 3,
  },
  sparkleIcon: {
    color: '#FF6B4A',
    fontSize: 12,
  },
  infoContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  nameText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  archetypeBadge: {
    marginTop: 4,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    backgroundColor: '#1E1C2B',
    borderWidth: 1,
  },
  archetypeText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  rotateHintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    opacity: 0.7,
  },
  rotateIcon: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 13,
    marginRight: 4,
  },
  rotateText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});

export default CharacterViewer;
