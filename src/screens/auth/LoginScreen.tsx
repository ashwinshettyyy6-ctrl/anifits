import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { useAuth } from '../../contexts/AuthContext';
import LegalPolicyModal from '../../components/LegalPolicyModal';
import { PolicyKey } from '../../constants/legalPolicies';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const COLORS = {
  orangeBg: '#FF5E1E', // Athletic Electric Orange
  orangeAccent: '#FF5E1E',
  blackCard: '#101014', // Sleek deep black card
  surfaceInput: '#181820',
  borderInput: '#262632',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  textMuted: '#585864',
  errorText: '#FF453A',
};

interface LoginScreenProps {
  navigation?: {
    navigate: (screen: string) => void;
  };
  onNavigateToSignUp?: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  navigation,
  onNavigateToSignUp,
}) => {
  const { signIn, continueAsGuest } = useAuth();
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);
  const [showInputFields, setShowInputFields] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignIn = async () => {
    setError(null);
    const trimmedEmail = email.trim();
    const pass = password;

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!pass) {
      setError('Please enter your password.');
      return;
    }

    try {
      setLoading(true);
      const { error: signInErr } = await signIn(trimmedEmail, pass);
      if (signInErr) {
        setError(signInErr.message);
      }
    } catch (err: any) {
      setError(err?.message || 'Unable to sign in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = async () => {
    setError(null);
    try {
      setGuestLoading(true);
      await continueAsGuest('Athlete');
    } finally {
      setGuestLoading(false);
    }
  };

  const handleGoToSignUp = () => {
    if (onNavigateToSignUp) {
      onNavigateToSignUp();
    } else if (navigation?.navigate) {
      navigation.navigate('SignUp');
    }
  };

  return (
    <View style={styles.screenWrapper}>
      <StatusBar barStyle="light-content" />

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* ======================================================== */}
          {/* TOP ORANGE BANNER: Athletic Typographic Watermark (Pic Match) */}
          {/* ======================================================== */}
          <View style={styles.topOrangeBanner}>
            {/* Repeating Angled Typographic Watermark */}
            <View style={styles.watermarkTiltedBox}>
              <Text style={styles.watermarkLine}>PERSONAL CHALLENGE</Text>
              <Text style={styles.watermarkLine}>GPS WORKOUT SPLITS</Text>
              <Text style={styles.watermarkLine}>KUDOS BEACON POWER</Text>
              <Text style={styles.watermarkLine}>CALISTHENICS LIMITLESS</Text>

              {/* Big Prominent Center WELCOME Title (Matching Pic) */}
              <View style={styles.welcomeRow}>
                <Text style={styles.welcomeText}>WELCOME</Text>
              </View>

              <Text style={styles.watermarkLine}>ANALYSIS SPLITS REPS</Text>
              <Text style={styles.watermarkLine}>ANIME ATHLETIC FORGE</Text>
              <Text style={styles.watermarkLine}>TRANSCEND YOUR LIMITS</Text>
            </View>
          </View>

          {/* ======================================================== */}
          {/* BOTTOM SHEET: Sleek Black Card (User Requested Black) */}
          {/* ======================================================== */}
          <View style={styles.bottomBlackCard}>
            {/* Header Text */}
            <Text style={styles.cardHeaderTitle}>
              Sign in to AniFit
            </Text>

            {error && <Text style={styles.errorText}>{error}</Text>}

            {/* Email & Password Input Fields (Expandable or Direct) */}
            <View style={styles.inputsContainer}>
              <View style={styles.inputGroup}>
                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  placeholderTextColor={COLORS.textMuted}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              <View style={styles.inputGroup}>
                <View style={styles.passwordWrapper}>
                  <TextInput
                    style={[styles.input, styles.passwordInput]}
                    placeholder="Password"
                    placeholderTextColor={COLORS.textMuted}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.eyeBtn}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.eyeBtnText}>{showPassword ? 'HIDE' : 'SHOW'}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Primary Log In Pill Button (Matching Pic) */}
            <TouchableOpacity
              style={styles.loginPillButton}
              onPress={handleSignIn}
              disabled={loading || guestLoading}
              activeOpacity={0.88}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={styles.loginPillText}>Log In</Text>
              )}
            </TouchableOpacity>

            {/* Guest Access */}
            <TouchableOpacity
              style={styles.guestPillButton}
              onPress={handleQuickDemo}
              disabled={loading || guestLoading}
              activeOpacity={0.8}
            >
              {guestLoading ? (
                <ActivityIndicator color={COLORS.orangeAccent} size="small" />
              ) : (
                <Text style={styles.guestPillText}>Continue as Guest</Text>
              )}
            </TouchableOpacity>

            {/* Footer: Create Account Link */}
            <View style={styles.footerRow}>
              <Text style={styles.footerText}>New athlete? </Text>
              <TouchableOpacity onPress={handleGoToSignUp} activeOpacity={0.7}>
                <Text style={styles.footerLink}>Create Account</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.legalNotice}>
              By continuing, you agree to AniFit’s{' '}
              <Text style={styles.legalLink} onPress={() => setActivePolicy('terms')}>
                Terms of Service
              </Text>
              ,{' '}
              <Text style={styles.legalLink} onPress={() => setActivePolicy('privacy')}>
                Privacy Policy
              </Text>
              , and{' '}
              <Text style={styles.legalLink} onPress={() => setActivePolicy('health')}>
                Health Disclaimer
              </Text>
              .
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <LegalPolicyModal
        visible={activePolicy !== null}
        policyKey={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screenWrapper: {
    flex: 1,
    backgroundColor: COLORS.orangeBg,
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },

  // TOP ORANGE BANNER
  topOrangeBanner: {
    backgroundColor: COLORS.orangeBg,
    height: SCREEN_HEIGHT * 0.44,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
    paddingTop: Platform.OS === 'ios' ? 44 : 20,
  },
  watermarkTiltedBox: {
    transform: [{ rotate: '-12deg' }],
    width: SCREEN_WIDTH * 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  watermarkLine: {
    color: 'rgba(255, 255, 255, 0.45)',
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 3,
    marginVertical: 4,
    textAlign: 'center',
  },
  welcomeRow: {
    marginVertical: 8,
  },
  welcomeText: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: 4,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.25)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 10,
  },

  // BOTTOM SHEET: BLACK CARD
  bottomBlackCard: {
    backgroundColor: COLORS.blackCard,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    borderTopWidth: 1.5,
    borderTopColor: '#262632',
    paddingHorizontal: 26,
    paddingTop: 28,
    paddingBottom: Platform.OS === 'ios' ? 36 : 24,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 12,
  },
  cardHeaderTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
    lineHeight: 26,
    marginBottom: 18,
  },
  errorText: {
    color: COLORS.errorText,
    fontSize: 13,
    marginBottom: 12,
  },

  // INPUTS
  inputsContainer: {
    gap: 12,
    marginBottom: 16,
  },
  inputGroup: {
    position: 'relative',
  },
  input: {
    backgroundColor: COLORS.surfaceInput,
    borderWidth: 1,
    borderColor: COLORS.borderInput,
    borderRadius: 16,
    color: COLORS.text,
    fontSize: 14,
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  passwordWrapper: {
    position: 'relative',
    justifyContent: 'center',
  },
  passwordInput: {
    paddingRight: 64,
  },
  eyeBtn: {
    position: 'absolute',
    right: 14,
    height: '100%',
    justifyContent: 'center',
  },
  eyeBtnText: {
    color: COLORS.orangeAccent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  // LOG IN PILL BUTTON (MATCHING PIC)
  loginPillButton: {
    backgroundColor: COLORS.orangeAccent,
    borderRadius: 27,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.orangeAccent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 4,
  },
  loginPillText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.5,
  },

  guestPillButton: {
    backgroundColor: COLORS.surfaceInput,
    borderWidth: 1,
    borderColor: COLORS.borderInput,
    borderRadius: 28,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    marginBottom: 18,
  },
  guestPillText: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '700',
  },

  // FOOTER
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  footerLink: {
    color: COLORS.orangeAccent,
    fontSize: 13,
    fontWeight: '800',
  },
  legalNotice: {
    color: COLORS.textMuted,
    fontSize: 11,
    lineHeight: 17,
    textAlign: 'center',
    marginTop: 16,
  },
  legalLink: {
    color: COLORS.textSecondary,
    textDecorationLine: 'underline',
    fontWeight: '700',
  },
});

export default LoginScreen;
