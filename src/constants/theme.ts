/**
 * AniFit Design System & Theme Constants
 * Athletic Electric Orange & Black Aesthetic (Matching Strava / Nike Fitness UI)
 */

export const colors = {
  background: '#0A0A0C',
  surface: '#141418',
  surfaceLight: '#1E1E24',
  surfaceHighlight: '#2A2A34',
  accent: '#FF5E1E', // Athletic Electric Orange
  accentLight: '#FF7B42',
  accentDark: '#E54907',
  accentOrange: '#FF5E1E',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  textMuted: '#585860',
  success: '#34C759',
  warning: '#FF5E1E',
  error: '#FF3B30',
  border: '#222228',
  borderLight: '#30303A',
} as const;

export const characterColors = {
  orange: '#FF5E1E',
  amber: '#FF5E1E',
  purple: '#AF52DE',
  blue: '#0A84FF',
  gold: '#FFD60A',
  crimson: '#FF453A',
  emerald: '#30D158',
  pink: '#FF375F',
  teal: '#64D2FF',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 28,
  xxl: 40,
} as const;

export const borderRadius = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 9999,
} as const;

export const fontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  xxxl: 30,
  display: 36,
} as const;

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
