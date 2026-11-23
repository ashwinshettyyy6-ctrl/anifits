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

export interface ProgressBarProps {
  /** Progress value between 0 and 1 */
  progress: number;
  /** Fill color of the progress bar (defaults to AniFit accent #FF6B4A) */
  color?: string;
  /** Height of the progress bar in pixels (defaults to 8) */
  height?: number;
  /** Whether to display a percentage label above or next to the bar */
  showLabel?: boolean;
  /** Whether to animate progress transitions (defaults to true) */
  animated?: boolean;
  /** Background track color */
  trackColor?: string;
  /** Custom container style */
  style?: StyleProp<ViewStyle>;
  /** Custom label style */
  labelStyle?: StyleProp<TextStyle>;
  /** Optional custom label formatter (e.g., (p) => `${Math.round(p * 100)}%`) */
  labelFormatter?: (progress: number) => string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  color = '#FF6B4A',
  height = 8,
  showLabel = false,
  animated = true,
  trackColor = '#1E1C2B',
  style,
  labelStyle,
  labelFormatter,
}) => {
  // Clamp progress between 0 and 1
  const clampedProgress = Math.min(Math.max(progress, 0), 1);
  const animatedProgress = useRef(new Animated.Value(clampedProgress)).current;

  useEffect(() => {
    if (animated) {
      Animated.timing(animatedProgress, {
        toValue: clampedProgress,
        duration: 400,
        useNativeDriver: false,
      }).start();
    } else {
      animatedProgress.setValue(clampedProgress);
    }
  }, [clampedProgress, animated, animatedProgress]);

  const widthInterpolation = animatedProgress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
    extrapolate: 'clamp',
  });

  const percentageText = labelFormatter
    ? labelFormatter(clampedProgress)
    : `${Math.round(clampedProgress * 100)}%`;

  return (
    <View style={[styles.container, style]}>
      {showLabel && (
        <View style={styles.labelRow}>
          <Text style={[styles.label, labelStyle]}>{percentageText}</Text>
        </View>
      )}
      <View
        style={[
          styles.track,
          {
            height,
            borderRadius: height / 2,
            backgroundColor: trackColor,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.fill,
            {
              width: widthInterpolation,
              height,
              borderRadius: height / 2,
              backgroundColor: color,
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 4,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 4,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  track: {
    width: '100%',
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
  },
});

export default ProgressBar;
