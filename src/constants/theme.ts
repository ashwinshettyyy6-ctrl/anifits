/**
 * AniFit Design System & Theme Constants
 */

export const colors = {
  background: '#0E0D16',
  surface: '#1E1C2B',
  surfaceLight: '#2A2840',
  accent: '#FF6B4A',
  accentDark: '#E55A3A',
  text: '#FFFFFF',
  textSecondary: '#9B99A9',
  textMuted: '#6B6980',
  success: '#4AFF8B',
  warning: '#FFC24A',
  error: '#FF4A6B',
  border: '#2E2C3F',
} as const;

export const characterColors = {
  purple: '#B98CFF',
  blue: '#6FB4FF',
  gold: '#FFC24A',
  crimson: '#FF4A6B',
  emerald: '#4AFF8B',
  orange: '#FF8C4A',
  pink: '#FF6BA8',
  teal: '#4AFFD4',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 9999,
} as const;

export const fontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  display: 40,
} as const;

// Alias fontSizes to fontSize for developer convenience
export const fontSizes = fontSize;

export const theme = {
  colors: {
    ...colors,
    character: characterColors,
  },
  characterColors,
  spacing,
  borderRadius,
  fontSize,
  fontSizes,
} as const;

export type Theme = typeof theme;
export type Colors = typeof colors;
export type CharacterColors = typeof characterColors;
export type Spacing = typeof spacing;
export type BorderRadius = typeof borderRadius;
export type FontSize = typeof fontSize;

export default theme;
