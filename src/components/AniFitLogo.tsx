import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface AniFitLogoProps {
  size?: number;
  showWordmark?: boolean;
  subtitle?: string;
}

const ANIFIT_LOGO_SOURCE = require('../../assets/icon.png');

export const AniFitLogo: React.FC<AniFitLogoProps> = ({
  size = 112,
  showWordmark = true,
  subtitle = 'ANIME CALISTHENICS',
}) => {
  const borderRadius = Math.round(size * 0.22);

  return (
    <View style={styles.wrapper}>
      {/* Square Anime Half-Face Emblem */}
      <View
        style={[
          styles.emblemContainer,
          {
            width: size,
            height: size,
            borderRadius,
          },
        ]}
      >
        <Image
          source={ANIFIT_LOGO_SOURCE}
          style={[
            styles.emblemImage,
            {
              width: size - 4,
              height: size - 4,
              borderRadius: Math.max(0, borderRadius - 2),
            },
          ]}
          resizeMode="cover"
        />
      </View>

      {/* Wordmark */}
      {showWordmark && (
        <View style={styles.wordmarkBlock}>
          <Text style={styles.wordmark}>
            ANI<Text style={styles.wordmarkAccent}>FIT</Text>
          </Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emblemContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A0A0C',
    borderWidth: 2,
    borderColor: 'rgba(255, 94, 30, 0.75)',
    overflow: 'hidden',
    shadowColor: '#FF5E1E',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 24,
    elevation: 12,
  },
  emblemImage: {
    backgroundColor: '#0A0A0C',
  },
  wordmarkBlock: {
    alignItems: 'center',
    marginTop: 18,
  },
  wordmark: {
    fontSize: 34,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 7,
  },
  wordmarkAccent: {
    color: '#FF5E1E',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 10,
    fontWeight: '800',
    color: '#8E8E93',
    letterSpacing: 3.5,
  },
});

export default AniFitLogo;
