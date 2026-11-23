import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';

export interface StatBarProps {
  /** Stat label (e.g., 'STR', 'AGI', 'END', 'POWER') */
  label: string;
  /** Current value between 0 and 100 */
  value: number;
  /** Fill color for the stat bar (defaults to #FF6B4A) */
  color?: string;
  /** Compact mode for tight layouts such as character cards */
  compact?: boolean;
  /** Alternate prop name for compact mode compatibility */
  compactMode?: boolean;
  /** Maximum value (defaults to 100) */
  maxValue?: number;
  /** Optional emoji or icon tag (e.g. '⚔️', '⚡', '🛡️') */
  icon?: string;
  /** Container custom style */
  style?: StyleProp<ViewStyle>;
  /** Custom label style */
  labelStyle?: StyleProp<TextStyle>;
}

export const StatBar: React.FC<StatBarProps> = ({
  label,
  value,
  color = '#FF6B4A',
  compact = false,
  compactMode = false,
  maxValue = 100,
  icon,
  style,
  labelStyle,
}) => {
  const isCompact = compact || compactMode;
  const clampedValue = Math.min(Math.max(value, 0), maxValue);
  const ratio = maxValue > 0 ? clampedValue / maxValue : 0;
  const animatedFill = useRef(new Animated.Value(ratio)).current;

  useEffect(() => {
    Animated.timing(animatedFill, {
      toValue: ratio,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [ratio, animatedFill]);

  const widthInterpolation = animatedFill.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
    extrapolate: 'clamp',
  });

  if (isCompact) {
    return (
      <View style={[styles.compactContainer, style]}>
        <View style={styles.compactLabelContainer}>
          {icon ? <Text style={styles.compactIcon}>{icon}</Text> : null}
          <Text style={[styles.compactLabel, labelStyle]} numberOfLines={1}>
            {label}
          </Text>
        </View>

        <View style={styles.compactTrack}>
          <Animated.View
            style={[
              styles.compactFill,
              {
                width: widthInterpolation,
                backgroundColor: color,
              },
            ]}
          />
        </View>

        <Text style={styles.compactValue}>{Math.round(clampedValue)}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.standardContainer, style]}>
      <View style={styles.headerRow}>
        <View style={styles.labelGroup}>
          {icon ? <Text style={styles.standardIcon}>{icon}</Text> : null}
          <Text style={[styles.standardLabel, labelStyle]}>{label}</Text>
        </View>
        <Text style={styles.standardValue}>
          <Text style={[styles.standardValueHighlight, { color }]}>
            {Math.round(clampedValue)}
          </Text>
          <Text style={styles.standardValueMax}> / {maxValue}</Text>
        </Text>
      </View>

      <View style={styles.standardTrack}>
        <Animated.View
          style={[
            styles.standardFill,
            {
              width: widthInterpolation,
              backgroundColor: color,
            },
          ]}
        />
        <View
          style={[
            styles.glowIndicator,
            {
              backgroundColor: color,
              left: `${Math.max(0, Math.min(ratio * 100 - 2, 98))}%`,
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  // Compact Mode Styles
  compactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
    width: '100%',
  },
  compactLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 60,
    marginRight: 8,
  },
  compactIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  compactLabel: {
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  compactTrack: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1E1C2B',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  compactFill: {
    height: '100%',
    borderRadius: 3,
  },
  compactValue: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    width: 32,
    textAlign: 'right',
    marginLeft: 8,
    fontVariant: ['tabular-nums'],
  },

  // Standard Mode Styles
  standardContainer: {
    marginVertical: 6,
    width: '100%',
    backgroundColor: '#1E1C2B',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  labelGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  standardIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  standardLabel: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  standardValue: {
    fontSize: 12,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  standardValueHighlight: {
    fontWeight: '800',
    fontSize: 13,
  },
  standardValueMax: {
    color: 'rgba(255, 255, 255, 0.45)',
  },
  standardTrack: {
    height: 10,
    borderRadius: 5,
    backgroundColor: '#0E0D16',
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  standardFill: {
    height: '100%',
    borderRadius: 5,
  },
  glowIndicator: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 4,
    borderRadius: 2,
    opacity: 0.9,
  },
});

export default StatBar;
