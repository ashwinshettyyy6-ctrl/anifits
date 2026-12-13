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
} from 'react-native';
import { useAuth } from '../../contexts/AuthContext';
import LegalPolicyModal from '../../components/LegalPolicyModal';
import { PolicyKey } from '../../constants/legalPolicies';

const COLORS = {
  bg: '#0A0A0C',
  surface: '#141418',
  surfaceLight: '#1E1E24',
  border: '#26262F',
  borderFocus: '#FF5E1E',
  accent: '#FF5E1E',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  textMuted: '#55555E',
  errorText: '#FF453A',
};

interface SignUpScreenProps {
  navigation?: {
    navigate: (screen: string) => void;
    goBack?: () => void;
    canGoBack?: () => boolean;
  };
  onNavigateToLogin?: () => void;
}

export const SignUpScreen: React.FC<SignUpScreenProps> = ({
  navigation,
  onNavigateToLogin,
}) => {
  const { signUp, continueAsGuest } = useAuth();
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignUp = async () => {
    setError(null);
    const trimmedName = displayName.trim();
    const trimmedEmail = email.trim();
    const pass = password;

    if (!trimmedName) {
      setError('Please enter your display name.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!pass || pass.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      setLoading(true);
      const { error: signUpErr } = await signUp(trimmedEmail, pass, trimmedName);
      if (signUpErr) {
        setError(signUpErr.message);
      }
    } catch (err: any) {
      setError(err?.message || 'Unable to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = async () => {
    setError(null);
    try {
      setGuestLoading(true);
      await continueAsGuest(displayName.trim() || 'Athlete');
    } finally {
      setGuestLoading(false);
    }
  };

  const handleGoToLogin = () => {
    if (onNavigateToLogin) {
      onNavigateToLogin();
    } else if (navigation?.navigate) {
      navigation.navigate('Login');
    }
  };

  const handleGoBack = () => {
    if (navigation?.goBack && navigation.canGoBack?.() !== false) {
      navigation.goBack();
    } else {
      handleGoToLogin();
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="light-content" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroBanner}>
          <View style={styles.heroTopRow}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={handleGoBack}
              accessibilityRole="button"
              accessibilityLabel="Go back"
              activeOpacity={0.75}
            >
              <Text style={styles.backButtonText}>←</Text>
            </TouchableOpacity>
            <View style={styles.badgePill}>
              <Text style={styles.badgePillText}>BEGIN REGIMEN</Text>
            </View>
          </View>
          <Text style={styles.heroHeadline}>Create Profile</Text>
          <Text style={styles.heroSubline}>Select your anime archetype and start leveling up</Text>
        </View>

        <View style={styles.card}>
          {error && <Text style={styles.errorText}>{error}</Text>}

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>DISPLAY NAME</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Toji"
              placeholderTextColor={COLORS.textMuted}
              value={displayName}
              onChangeText={setDisplayName}
              autoCorrect={false}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>EMAIL</Text>
            <TextInput
              style={styles.input}
              placeholder="athlete@anifit.app"
              placeholderTextColor={COLORS.textMuted}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.inputLabel}>PASSWORD</Text>
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Text style={styles.showHideText}>{showPassword ? 'HIDE' : 'SHOW'}</Text>
              </TouchableOpacity>
            </View>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor={COLORS.textMuted}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleSignUp}
            disabled={loading || guestLoading}
            activeOpacity={0.88}
          >
            {loading ? (
              <ActivityIndicator color="#000000" size="small" />
            ) : (
              <Text style={styles.primaryButtonText}>Get Started</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.guestButton}
            onPress={handleQuickDemo}
            disabled={loading || guestLoading}
            activeOpacity={0.8}
          >
            {guestLoading ? (
              <ActivityIndicator color={COLORS.accent} size="small" />
            ) : (
              <Text style={styles.guestButtonText}>Continue Without Signing In</Text>
            )}
          </TouchableOpacity>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={handleGoToLogin}>
              <Text style={styles.footerLink}>Log In</Text>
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

      <LegalPolicyModal
        visible={activePolicy !== null}
        policyKey={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingBottom: 24,
  },
  heroBanner: {
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 64 : 44,
    paddingBottom: 24,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    marginRight: 12,
  },
  backButtonText: {
    color: COLORS.text,
    fontSize: 24,
    lineHeight: 28,
  },
  badgePill: {
    alignSelf: 'flex-start',
    backgroundColor: '#261208',
    borderWidth: 1,
    borderColor: '#4D220F',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  badgePillText: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  heroHeadline: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 0.3,
    marginBottom: 6,
  },
  heroSubline: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 20,
  },
  errorText: {
    color: COLORS.errorText,
    fontSize: 13,
    marginBottom: 12,
  },
  inputGroup: {
    marginBottom: 16,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  inputLabel: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 6,
  },
  showHideText: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '800',
  },
  input: {
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    color: COLORS.text,
    fontSize: 15,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  primaryButton: {
    backgroundColor: COLORS.accent,
    borderRadius: 16,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  primaryButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  guestButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  guestButtonText: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '700',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  footerLink: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '800',
  },
  legalNotice: {
    color: COLORS.textMuted,
    fontSize: 11,
    lineHeight: 17,
    textAlign: 'center',
    marginTop: 14,
  },
  legalLink: {
    color: COLORS.textSecondary,
    textDecorationLine: 'underline',
    fontWeight: '700',
  },
});

export default SignUpScreen;
