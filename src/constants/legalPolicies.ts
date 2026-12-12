/**
 * AniFit Play Store Legal & Policy Documents
 * Offline-accessible Privacy Policy, Terms of Service, Health & Safety Disclaimer,
 * and Data Safety / Camera Disclosure required for Google Play Store distribution.
 */

export type PolicyKey = 'privacy' | 'terms' | 'health' | 'dataSafety';

export interface PolicySection {
  heading: string;
  body: string;
}

export interface PolicyDocument {
  key: PolicyKey;
  title: string;
  lastUpdated: string;
  sections: PolicySection[];
}

export const POLICY_CONTACT_EMAIL = 'support@anifit.app';

export const POLICY_DOCUMENTS: Record<PolicyKey, PolicyDocument> = {
  privacy: {
    key: 'privacy',
    title: 'Privacy Policy',
    lastUpdated: 'December 6, 2026',
    sections: [
      {
        heading: '1. Overview',
        body: 'AniFit ("we", "our", or "the App") respects your privacy. AniFit is designed as an on-device-first fitness companion that tracks workouts locally without selling your personal information or displaying third-party behavioral ads.',
      },
      {
        heading: '2. Camera & Pose Tracking Data',
        body: 'When you start a camera workout session, AniFit accesses your device camera solely to detect body keypoints and count repetitions in real time. Pose inference runs locally on your device. Raw camera video and frames are never recorded, stored to disk, or uploaded to any cloud server.',
      },
      {
        heading: '3. Photos & Media Access',
        body: 'If you optionally select or capture a progress photo during onboarding, that photo reference remains stored privately on your device.',
      },
      {
        heading: '4. Account, Workout & Streak Information',
        body: 'If you create an account or use Guest Mode, your display name, email (if provided), selected training character, workout counts, calorie logs, and daily streak history are stored locally on your device. If optional Supabase cloud sync is configured, profile metrics sync over HTTPS solely to preserve your account progress.',
      },
      {
        heading: '5. Account & Data Deletion',
        body: `You can permanently delete your account and all locally stored workout, streak, and profile data anytime inside the app under Profile -> Delete Account & Data, or by emailing ${POLICY_CONTACT_EMAIL}.`,
      },
      {
        heading: '6. Children’s Privacy',
        body: 'AniFit is not directed to children under 13 (or the minimum digital consent age in your jurisdiction). We do not knowingly collect personal information from children under 13.',
      },
    ],
  },
  terms: {
    key: 'terms',
    title: 'Terms of Service',
    lastUpdated: 'December 6, 2026',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        body: 'By downloading, accessing, or using AniFit, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, do not use the App.',
      },
      {
        heading: '2. Eligibility',
        body: 'You must be at least 13 years old (or the minimum age required by applicable law in your country) to use AniFit.',
      },
      {
        heading: '3. Fitness Guidance & User Responsibility',
        body: 'AniFit provides automated rep counting, workout plans, and calorie estimates for educational and motivational fitness tracking only. You are solely responsible for ensuring your training space is safe, clear of hazards, and appropriate for physical exercise.',
      },
      {
        heading: '4. Acceptable Use',
        body: 'You agree not to reverse engineer, redistribute, or use automated scraping against the App or any connected services.',
      },
      {
        heading: '5. Disclaimer of Warranties & Liability',
        body: 'AniFit is provided "as is" without warranties of any kind. To the maximum extent permitted by law, the developers of AniFit are not liable for physical injury, data loss, or damages resulting from use of the App.',
      },
      {
        heading: '6. Contact',
        body: `Questions regarding these Terms may be sent to ${POLICY_CONTACT_EMAIL}.`,
      },
    ],
  },
  health: {
    key: 'health',
    title: 'Health & Safety Disclaimer',
    lastUpdated: 'December 6, 2026',
    sections: [
      {
        heading: '1. Not Medical Advice',
        body: 'AniFit is a general fitness and wellness application and does NOT provide medical advice, diagnosis, or treatment. Exercise plans and calorie targets are informational only.',
      },
      {
        heading: '2. Consult a Healthcare Professional',
        body: 'Consult a qualified physician before beginning any new workout routine, especially if you have pre-existing cardiovascular, joint, respiratory, or metabolic conditions, or if you are pregnant or recovering from injury.',
      },
      {
        heading: '3. Listen to Your Body',
        body: 'Stop exercising immediately and seek medical attention if you feel sharp pain, chest discomfort, dizziness, faintness, or abnormal shortness of breath.',
      },
      {
        heading: '4. AI Pose Estimation Limitations',
        body: 'On-device pose estimation depends on lighting, camera placement, and clothing visibility. It assists with rep tracking and form cues but cannot prevent injury or replace certified human coaching.',
      },
    ],
  },
  dataSafety: {
    key: 'dataSafety',
    title: 'Camera & Data Safety',
    lastUpdated: 'December 6, 2026',
    sections: [
      {
        heading: 'Camera Permission (CAMERA)',
        body: 'Used strictly during active workouts to detect joint landmarks on-device for automatic repetition counting. Video frames stay in transient memory and are discarded immediately.',
      },
      {
        heading: 'Local Device Storage',
        body: 'Workout streaks, session counts, selected character, and calorie logs are saved on your device via AsyncStorage so AniFit works offline without cloud servers.',
      },
      {
        heading: 'Optional Cloud Sync',
        body: 'Only active when Supabase credentials are configured by the build. No third-party ad networks, analytics brokers, or AWS servers receive your data.',
      },
    ],
  },
};
