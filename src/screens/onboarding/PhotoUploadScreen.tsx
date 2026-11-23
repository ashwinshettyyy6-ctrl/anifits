import React, { useState, useContext, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Image,
  Dimensions,
  Alert,
  Animated,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import characters from '../../constants/characters';
import OnboardingContext, { useOnboarding } from '../../contexts/OnboardingContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const COLORS = {
  bg: '#0E0D16',
  surface: '#1E1C2B',
  surfaceLight: '#2A2840',
  accent: '#FF6B4A',
  text: '#FFFFFF',
  textSecondary: '#9B99A9',
  border: '#2E2C3F',
  cyanGlow: '#4AFFD4',
  green: '#4AFF8B',
};

interface PhotoUploadScreenProps {
  navigation?: {
    navigate: (screen: string) => void;
    goBack?: () => void;
  };
}

export const PhotoUploadScreen: React.FC<PhotoUploadScreenProps> = ({ navigation }) => {
  const onboardingContext = useContext(OnboardingContext);
  const contextHook = useOnboarding ? useOnboarding() : undefined;
  const context = onboardingContext || contextHook;

  const initialPhoto =
    context?.data?.body_photo_url ||
    (context?.data as any)?.bodyPhotoUri ||
    null;

  const [photoUri, setPhotoUri] = useState<string | null>(initialPhoto);
  const [analyzing, setAnalyzing] = useState(false);
  const buttonScale = useRef(new Animated.Value(1)).current;

  const selectedCharId = context?.data?.selected_character_id;
  const selectedChar = characters ? characters.find((c: any) => c.id === selectedCharId) : null;
  const targetAvatarName =
    context?.data?.custom_character?.name ||
    selectedChar?.name ||
    'Target Warrior';

  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'We need access to your photos to personalize your transformation.');
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [3, 4],
        quality: 0.85,
      });
      if (!result.canceled && result.assets && result.assets[0]?.uri) {
        const uri = result.assets[0].uri;
        setPhotoUri(uri);
        if (context?.setBodyPhoto) context.setBodyPhoto(uri);
      }
    } catch (err: any) {
      Alert.alert('Upload Error', err?.message || 'Could not access image library.');
    }
  };

  const takePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Camera Required', 'We need camera permission to take your baseline scan.');
        return;
      }
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [3, 4],
        quality: 0.85,
      });
      if (!result.canceled && result.assets && result.assets[0]?.uri) {
        const uri = result.assets[0].uri;
        setPhotoUri(uri);
        if (context?.setBodyPhoto) context.setBodyPhoto(uri);
      }
    } catch (err: any) {
      Alert.alert('Camera Error', err?.message || 'Could not open camera.');
    }
  };

  const handleAnalyze = () => {
    if (!photoUri) return;
    Animated.sequence([
      Animated.timing(buttonScale, { toValue: 0.95, duration: 80, useNativeDriver: true }),
      Animated.timing(buttonScale, { toValue: 1, duration: 80, useNativeDriver: true }),
    ]).start(() => {
      setAnalyzing(true);
      setTimeout(() => {
        setAnalyzing(false);
        if (context?.setBodyPhoto) context.setBodyPhoto(photoUri);
        if (context?.nextStep) context.nextStep();
        if (navigation?.navigate) navigation.navigate('TransformationPlan');
      }, 1000);
    });
  };

  const handleSkip = () => {
    if (context?.skipPhoto) context.skipPhoto();
    if (context?.nextStep) context.nextStep();
    if (navigation?.navigate) navigation.navigate('TransformationPlan');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Step Indicator */}
        <View style={styles.header}>
          <View style={styles.stepBadge}><Text style={styles.stepBadgeText}>STEP 3 / 4</Text></View>
          <View style={styles.progressBarTrack}><View style={[styles.progressBarFill, { width: '75%' }]} /></View>
        </View>

        {/* Title */}
        <View style={styles.titleSection}>
          <Text style={styles.eyebrow}>PHYSIQUE INITIALIZATION</Text>
          <Text style={styles.mainTitle}>Let's see where you're starting</Text>
          <Text style={styles.subTitle}>
            Upload a baseline photo to compare against {targetAvatarName} and formulate your 12-week gap analysis.
          </Text>
        </View>

        {/* Dashed Upload Area */}
        <View style={styles.uploadCard}>
          {photoUri ? (
            <View style={styles.photoPreviewWrapper}>
              <Image source={{ uri: photoUri }} style={styles.previewImage} resizeMode="cover" />
              <View style={styles.hudOverlay}>
                <View style={styles.hudHeader}>
                  <View style={styles.hudDot} />
                  <Text style={styles.hudScanText}>BIO-CALIBRATION ACTIVE</Text>
                </View>
                <View style={styles.cornerTL} /><View style={styles.cornerTR} />
                <View style={styles.cornerBL} /><View style={styles.cornerBR} />
              </View>
              <TouchableOpacity activeOpacity={0.85} onPress={pickImage} style={styles.retakeFloatingButton}>
                <Text style={styles.retakeIcon}>🔄</Text>
                <Text style={styles.retakeButtonText}>Retake Photo</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.dashedUploadBox}>
              <View style={styles.cameraIconRing}><Text style={styles.cameraEmoji}>📷</Text></View>
              <Text style={styles.dashedUploadHeading}>Upload Full Body Photo</Text>
              <Text style={styles.dashedUploadSubtext}>
                Front pose in good lighting. We map muscle symmetry, posture & V-taper deltas.
              </Text>
              <View style={styles.uploadButtonGroup}>
                <TouchableOpacity activeOpacity={0.85} onPress={takePhoto} style={styles.actionPillPrimary}>
                  <Text style={styles.pillEmoji}>📸</Text>
                  <Text style={styles.actionPillTextPrimary}>Take Photo</Text>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.85} onPress={pickImage} style={styles.actionPillSecondary}>
                  <Text style={styles.pillEmoji}>📁</Text>
                  <Text style={styles.actionPillTextSecondary}>Browse Gallery</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* Privacy Notice */}
        <View style={styles.privacyCard}>
          <Text style={styles.privacyShieldEmoji}>🛡️</Text>
          <View style={styles.privacyTextContainer}>
            <Text style={styles.privacyHeading}>100% Secure & Private</Text>
            <Text style={styles.privacyParagraph}>
              Your photos are analyzed locally or encrypted in transit. Never published, shared, or used for model training.
            </Text>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actionsContainer}>
          <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={handleAnalyze}
              disabled={!photoUri || analyzing}
              style={[styles.analyzeButton, !photoUri && styles.analyzeButtonDisabled]}
            >
              {analyzing ? (
                <View style={styles.analyzingRow}>
                  <ActivityIndicator color="#FFFFFF" size="small" />
                  <Text style={styles.analyzingButtonText}>CALIBRATING ANIME STATS...</Text>
                </View>
              ) : (
                <>
                  <Text style={styles.analyzeButtonText}>ANALYZE MY PHOTO</Text>
                  <Text style={styles.analyzeArrow}>➔</Text>
                </>
              )}
            </TouchableOpacity>
          </Animated.View>

          <TouchableOpacity activeOpacity={0.75} onPress={handleSkip} style={styles.skipButton}>
            <Text style={styles.skipButtonText}>Skip photo, build standard baseline plan</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.bg },
  scrollContainer: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32 },
  header: { marginBottom: 16 },
  stepBadge: { alignSelf: 'flex-start', backgroundColor: COLORS.surfaceLight, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 16, marginBottom: 8, borderWidth: 1, borderColor: '#383552' },
  stepBadgeText: { color: COLORS.accent, fontSize: 12, fontWeight: '800', letterSpacing: 1.2 },
  progressBarTrack: { height: 6, backgroundColor: COLORS.surfaceLight, borderRadius: 3, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: COLORS.accent, borderRadius: 3 },
  titleSection: { marginBottom: 18 },
  eyebrow: { color: COLORS.accent, fontSize: 12, fontWeight: '700', letterSpacing: 2, marginBottom: 4 },
  mainTitle: { color: COLORS.text, fontSize: 27, fontWeight: '900', letterSpacing: 0.3, marginBottom: 6 },
  subTitle: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 18 },
  uploadCard: { marginBottom: 16, borderRadius: 22, overflow: 'hidden' },
  dashedUploadBox: { backgroundColor: COLORS.surface, borderWidth: 2, borderColor: '#3E3B54', borderStyle: 'dashed', borderRadius: 22, padding: 22, alignItems: 'center' },
  cameraIconRing: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.surfaceLight, justifyContent: 'center', alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: '#4A466A' },
  cameraEmoji: { fontSize: 30 },
  dashedUploadHeading: { color: COLORS.text, fontSize: 17, fontWeight: '800', marginBottom: 4 },
  dashedUploadSubtext: { color: COLORS.textSecondary, fontSize: 12, textAlign: 'center', lineHeight: 16, marginBottom: 16 },
  uploadButtonGroup: { flexDirection: 'row', gap: 10 },
  actionPillPrimary: { backgroundColor: COLORS.accent, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, flexDirection: 'row', alignItems: 'center' },
  pillEmoji: { fontSize: 14, marginRight: 6 },
  actionPillTextPrimary: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  actionPillSecondary: { backgroundColor: COLORS.surfaceLight, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#423F5D' },
  actionPillTextSecondary: { color: COLORS.text, fontSize: 13, fontWeight: '700' },
  photoPreviewWrapper: { width: '100%', height: SCREEN_WIDTH * 0.92, borderRadius: 22, position: 'relative', overflow: 'hidden', backgroundColor: COLORS.surface },
  previewImage: { width: '100%', height: '100%' },
  hudOverlay: { ...StyleSheet.absoluteFillObject, padding: 12, justifyContent: 'space-between' },
  hudHeader: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(14, 13, 22, 0.75)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, alignSelf: 'flex-start' },
  hudDot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: COLORS.cyanGlow, marginRight: 6 },
  hudScanText: { color: COLORS.cyanGlow, fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  cornerTL: { position: 'absolute', top: 12, left: 12, width: 16, height: 16, borderTopWidth: 2, borderLeftWidth: 2, borderColor: COLORS.cyanGlow },
  cornerTR: { position: 'absolute', top: 12, right: 12, width: 16, height: 16, borderTopWidth: 2, borderRightWidth: 2, borderColor: COLORS.cyanGlow },
  cornerBL: { position: 'absolute', bottom: 12, left: 12, width: 16, height: 16, borderBottomWidth: 2, borderLeftWidth: 2, borderColor: COLORS.cyanGlow },
  cornerBR: { position: 'absolute', bottom: 12, right: 12, width: 16, height: 16, borderBottomWidth: 2, borderRightWidth: 2, borderColor: COLORS.cyanGlow },
  retakeFloatingButton: { position: 'absolute', bottom: 14, alignSelf: 'center', backgroundColor: 'rgba(30, 28, 43, 0.92)', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#4A466A' },
  retakeIcon: { fontSize: 13, marginRight: 6 },
  retakeButtonText: { color: COLORS.text, fontSize: 12, fontWeight: '700' },
  privacyCard: { flexDirection: 'row', backgroundColor: COLORS.surface, borderRadius: 16, padding: 12, borderWidth: 1, borderColor: COLORS.surfaceLight, alignItems: 'center', marginBottom: 18 },
  privacyShieldEmoji: { fontSize: 22, marginRight: 10 },
  privacyTextContainer: { flex: 1 },
  privacyHeading: { color: COLORS.text, fontSize: 13, fontWeight: '800', marginBottom: 2 },
  privacyParagraph: { color: COLORS.textSecondary, fontSize: 11, lineHeight: 15 },
  actionsContainer: { alignItems: 'center' },
  analyzeButton: { backgroundColor: COLORS.accent, width: SCREEN_WIDTH - 40, height: 52, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', shadowColor: COLORS.accent, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.45, shadowRadius: 14, elevation: 6, marginBottom: 10 },
  analyzeButtonDisabled: { backgroundColor: '#383548', shadowOpacity: 0 },
  analyzingRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  analyzingButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '900', letterSpacing: 1.2 },
  analyzeButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '900', letterSpacing: 1.2, marginRight: 8 },
  analyzeArrow: { color: '#FFFFFF', fontSize: 16, fontWeight: '900' },
  skipButton: { paddingVertical: 8 },
  skipButtonText: { color: COLORS.textSecondary, fontSize: 13, fontWeight: '600', textDecorationLine: 'underline' },
});

export default PhotoUploadScreen;
