# AniFit — Google Play Store Launch Policies & Checklist

**Package ID:** `com.anifits.app`
**Version:** `1.0.0` (`versionCode: 1`)
**Contact Email:** `support@anifit.app`
**Effective Date:** December 6, 2026

---

## 1. Google Play Store Required Policies (Implemented In-App + Hostable Web Docs)

1. **Privacy Policy** (`src/constants/legalPolicies.ts` + `docs/privacy-policy.html`)
   - Available offline inside **Profile -> Privacy Policy**, **Sign Up**, and **Log In**.
   - Explains that workouts are guided by an on-screen tempo animation and do not use the camera, and that the camera and photo library are used only if the user chooses to take or pick an optional baseline/profile photo during onboarding.
   - Discloses local `AsyncStorage` persistence and HTTPS Supabase `profiles` sync for non-guest accounts (including display name, email, gender, character selection, streaks, workout counts, `total_xp`, `current_level`, and local `body_photo_url` URI; image files are not uploaded). Guest Mode stays local-only.
2. **Account & Data Deletion** (`AuthContext.deleteAccount`, **Profile -> Delete Account & Data**, `docs/account-deletion.html`)
   - Complies with Google Play's **Account Deletion Policy** for apps supporting account creation.
   - Immediately purges local profile, session tokens, workout logs, streak records, and removes any synced Supabase `profiles` record when configured.
3. **Health & Safety Disclaimer** (`src/constants/legalPolicies.ts`)
   - Required for **Health & Fitness** apps: clarifies AniFit provides informational workout guidance only, is not medical advice, and advises consulting a physician before strenuous exercise.
4. **Optional Onboarding Photo Capture** (`PhotoUploadScreen.tsx`)
   - Workouts do not use the camera. Camera and photo-library permissions are requested only if the user chooses **Take Photo** or **Browse Gallery** for an optional baseline photo; the photo file stays on-device and is not uploaded.
5. **Android Permission Minimization** (`app.json` & `AndroidManifest.xml`)
   - Blocked unused `android.permission.RECORD_AUDIO` and `android.permission.SYSTEM_ALERT_WINDOW` (`tools:node="remove"`), retaining `CAMERA` (for optional onboarding photo capture), `INTERNET`, `VIBRATE`, and legacy `READ_EXTERNAL_STORAGE` / `WRITE_EXTERNAL_STORAGE` (`maxSdkVersion="32"`).

---

## 2. Google Play Console Data Safety Form Answers

| Data Safety Question | Answer for AniFit |
|---|---|
| Does your app collect or share any of the required user data types? | **Minimal local-first** (Account Info, Fitness Progress, XP & Level in `AsyncStorage`, synced to Supabase `profiles` for registered non-guest accounts) |
| Is camera video / audio collected or shared? | **No** — Workouts do not use the camera. Optional onboarding photos stay on-device and image files are not uploaded (only the local URI string is stored in profile state) |
| Are workout stats / profile data encrypted in transit? | **Yes** — HTTPS/TLS when Supabase `profiles` sync is active for non-guest accounts |
| Does the app support user-requested account deletion? | **Yes** — In-app via **Profile -> Delete Account & Data** and web instructions in `docs/account-deletion.html` |
| Does the app contain ads or third-party ad SDKs? | **No** |

---

## 3. Release Upload Checklist for Play Console

1. Host `docs/privacy-policy.html` and `docs/account-deletion.html` (e.g., GitHub Pages / Netlify / custom domain) and paste both HTTPS URLs into **Play Console -> App content -> Privacy policy** and **Account deletion**.
2. Generate a production upload keystore (`keytool -genkeypair ...`) and configure Play App Signing before building your final `.aab` (`cd android && ./gradlew bundleRelease`) — debug-signed APKs work for direct device testing, whereas Google Play requires a release upload key.
3. Declare **App Category:** Health & Fitness, **Target Audience:** 13+ (not child-directed), and complete the **Health apps** declaration referencing the in-app Health & Safety Disclaimer.
