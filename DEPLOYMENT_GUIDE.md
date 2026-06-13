# Deployment Guide - Ktinoskare React Native

## ⚠️ Pre-Deployment Checklist

Before you can deploy, complete these essential steps:

### 1. ✅ Code Quality (DONE)
- [x] All TypeScript errors fixed
- [x] Dependencies installed
- [x] Project structure complete

### 2. 🔧 Configuration Required

#### A. API Configuration
**Status: ⚠️ REQUIRED**

Update the API endpoint in `src/config/api.ts`:
```typescript
export const API_BASE_URL = 'https://your-actual-api-url.com';
```

#### B. App Identity
**Status: ⚠️ REQUIRED**

Update these files with your actual app information:

**Android:** `android/app/build.gradle`
```gradle
defaultConfig {
    applicationId "com.ktinoskare"  // Change this
    minSdkVersion 23
    targetSdkVersion 34
    versionCode 1
    versionName "1.0.0"
}
```

**iOS:** `ios/KtinosRN/Info.plist`
- Update Bundle Identifier
- Update Display Name
- Update Version

#### C. App Icons & Splash Screen
**Status: ⚠️ REQUIRED**

You need to add:
- App icons for Android (multiple sizes)
- App icons for iOS (multiple sizes)
- Splash screen images
- App store screenshots

### 3. 🧪 Testing Required

#### A. Test on Real Devices
```bash
# Android
npm run android

# iOS
npm run ios
```

Test these features:
- [ ] Login/Authentication flow
- [ ] Pet list loading
- [ ] Pet details view
- [ ] Dashboard statistics
- [ ] Health monitoring
- [ ] Settings and logout
- [ ] Navigation between screens
- [ ] API calls (with real backend)

#### B. Test Edge Cases
- [ ] No internet connection
- [ ] Empty pet list
- [ ] API errors
- [ ] Invalid login credentials
- [ ] Loading states
- [ ] Back button behavior

### 4. 🔐 Security & Permissions

#### A. Android Permissions
Check `android/app/src/main/AndroidManifest.xml`:
```xml
<uses-permission android:name="android.permission.INTERNET" />
<!-- Add if using GPS -->
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
```

#### B. iOS Permissions
Check `ios/KtinosRN/Info.plist`:
```xml
<!-- Add if using GPS -->
<key>NSLocationWhenInUseUsageDescription</key>
<string>We need your location to track your pet</string>
```

### 5. 📦 Build Configuration

#### A. Android Release Build

1. **Generate Signing Key:**
```bash
cd android/app
keytool -genkeypair -v -storetype PKCS12 -keystore ktinoskare-release.keystore -alias ktinoskare -keyalg RSA -keysize 2048 -validity 10000
```

2. **Configure Gradle:**
Create `android/gradle.properties`:
```properties
MYAPP_RELEASE_STORE_FILE=ktinoskare-release.keystore
MYAPP_RELEASE_KEY_ALIAS=ktinoskare
MYAPP_RELEASE_STORE_PASSWORD=your_password
MYAPP_RELEASE_KEY_PASSWORD=your_password
```

3. **Update `android/app/build.gradle`:**
```gradle
android {
    signingConfigs {
        release {
            storeFile file(MYAPP_RELEASE_STORE_FILE)
            storePassword MYAPP_RELEASE_STORE_PASSWORD
            keyAlias MYAPP_RELEASE_KEY_ALIAS
            keyPassword MYAPP_RELEASE_KEY_PASSWORD
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            proguardFiles getDefaultProguardFile("proguard-android.txt"), "proguard-rules.pro"
        }
    }
}
```

4. **Build APK/AAB:**
```bash
cd android
./gradlew assembleRelease  # For APK
./gradlew bundleRelease    # For AAB (Google Play)
```

Output:
- APK: `android/app/build/outputs/apk/release/app-release.apk`
- AAB: `android/app/build/outputs/bundle/release/app-release.aab`

#### B. iOS Release Build

1. **Configure Xcode:**
   - Open `ios/KtinosRN.xcworkspace` in Xcode
   - Select your team in Signing & Capabilities
   - Update Bundle Identifier
   - Configure provisioning profiles

2. **Archive:**
   - Product → Archive
   - Distribute App → App Store Connect

### 6. 🚀 Deployment Platforms

#### A. Google Play Store (Android)

**Requirements:**
- [ ] Google Play Developer account ($25 one-time fee)
- [ ] App signed with release key
- [ ] App icons (512x512 PNG)
- [ ] Feature graphic (1024x500 PNG)
- [ ] Screenshots (at least 2)
- [ ] Privacy policy URL
- [ ] App description

**Steps:**
1. Create app in Google Play Console
2. Upload AAB file
3. Fill in store listing
4. Set content rating
5. Set pricing & distribution
6. Submit for review

**Timeline:** 1-7 days for review

#### B. Apple App Store (iOS)

**Requirements:**
- [ ] Apple Developer account ($99/year)
- [ ] App signed with distribution certificate
- [ ] App icons (1024x1024 PNG)
- [ ] Screenshots for all device sizes
- [ ] Privacy policy URL
- [ ] App description

**Steps:**
1. Create app in App Store Connect
2. Archive and upload via Xcode
3. Fill in app information
4. Submit for review

**Timeline:** 1-3 days for review

### 7. 🔄 CI/CD Setup (Optional but Recommended)

Consider setting up automated builds with:
- **GitHub Actions**
- **Bitrise**
- **CircleCI**
- **Fastlane**

### 8. 📊 Analytics & Monitoring

Add these before deploying:
- [ ] Crash reporting (Firebase Crashlytics, Sentry)
- [ ] Analytics (Firebase Analytics, Mixpanel)
- [ ] Performance monitoring
- [ ] Error tracking

### 9. ⚙️ Environment Variables

Create different configs for dev/staging/production:

```typescript
// src/config/environment.ts
const ENV = {
  dev: {
    apiUrl: 'http://localhost:3000',
  },
  staging: {
    apiUrl: 'https://staging-api.ktinoskare.com',
  },
  production: {
    apiUrl: 'https://api.ktinoskare.com',
  },
};

export default ENV[process.env.NODE_ENV || 'dev'];
```

### 10. 📝 Legal Requirements

Before deploying:
- [ ] Privacy Policy
- [ ] Terms of Service
- [ ] Data handling compliance (GDPR, CCPA)
- [ ] Age restrictions (if applicable)

---

## Quick Deployment Commands

### Test Build Locally

**Android:**
```bash
npm run android --variant=release
```

**iOS:**
```bash
npm run ios --configuration Release
```

### Production Build

**Android APK:**
```bash
cd android
./gradlew assembleRelease
```

**Android AAB (for Play Store):**
```bash
cd android
./gradlew bundleRelease
```

**iOS:**
```bash
# Use Xcode: Product → Archive → Distribute
```

---

## Current Status Summary

| Item | Status | Action Required |
|------|--------|-----------------|
| Code Quality | ✅ Complete | None |
| TypeScript Errors | ✅ Fixed | None |
| Dependencies | ✅ Installed | None |
| API Configuration | ⚠️ Pending | Update API URL |
| App Identity | ⚠️ Pending | Update bundle IDs |
| Icons & Splash | ⚠️ Pending | Add assets |
| Testing | ⚠️ Pending | Test all features |
| Signing Keys | ⚠️ Pending | Generate keys |
| Store Accounts | ⚠️ Pending | Create accounts |
| Privacy Policy | ⚠️ Pending | Create document |

---

## Estimated Timeline

1. **Configuration & Assets:** 1-2 days
2. **Testing:** 2-3 days
3. **Build & Sign:** 1 day
4. **Store Setup:** 1 day
5. **Review Process:** 1-7 days

**Total:** ~1-2 weeks from now to live in stores

---

## Need Help?

- React Native Docs: https://reactnative.dev/
- Google Play Console: https://play.google.com/console
- App Store Connect: https://appstoreconnect.apple.com/
- Fastlane: https://fastlane.tools/

---

**Bottom Line:** You're about 70% ready. Complete the checklist above before deploying! 🚀
