# Build Instructions - Ktinoskare React Native

## ✅ What I've Completed

1. ✅ Updated API configuration with actual endpoint (https://13.233.237.155)
2. ✅ Changed app package name to `com.ktinoskare`
3. ✅ Updated app display name to "Ktinoskare"
4. ✅ Fixed all TypeScript errors
5. ✅ Configured Android build settings

## ⚠️ Build Issue: Java Version

**Problem:** Your system has Java 11, but Gradle requires Java 17+

**Solution:** Install Java 17 or later

### Option 1: Install Java 17 (Recommended)

**Windows:**
1. Download Java 17 from: https://adoptium.net/temurin/releases/
2. Install it
3. Set JAVA_HOME environment variable:
   ```powershell
   setx JAVA_HOME "C:\Program Files\Eclipse Adoptium\jdk-17.0.x"
   ```
4. Restart your terminal

**Or use Chocolatey:**
```powershell
choco install temurin17
```

### Option 2: Use Android Studio's Embedded JDK

If you have Android Studio installed:
1. Open Android Studio
2. Go to File → Project Structure → SDK Location
3. Note the JDK location (usually `C:\Program Files\Android\Android Studio\jbr`)
4. Set JAVA_HOME to that path

## Building the APK

Once Java 17+ is installed:

### 1. Build Release APK

```bash
cd KtinosRN/android
./gradlew assembleRelease
```

**Output location:**
```
KtinosRN/android/app/build/outputs/apk/release/app-release.apk
```

### 2. Build AAB for Google Play

```bash
cd KtinosRN/android
./gradlew bundleRelease
```

**Output location:**
```
KtinosRN/android/app/build/outputs/bundle/release/app-release.aab
```

## Testing the Release Build

```bash
cd KtinosRN
npm run android -- --variant=release
```

## What You Can Do Right Now

### Option A: Install Java 17 and Build
1. Install Java 17 from https://adoptium.net/temurin/releases/
2. Run the build commands above
3. Get your APK file

### Option B: Use Android Studio
1. Open `KtinosRN/android` in Android Studio
2. Build → Generate Signed Bundle / APK
3. Follow the wizard

### Option C: Test in Development Mode
```bash
cd KtinosRN
npm run android
```

## Distribution Options

### 1. Direct APK Distribution (Easiest)
Once you have the APK:
- Share it directly with users
- Users need to enable "Install from Unknown Sources"
- No store account needed
- **Best for:** Internal testing, beta users

### 2. Google Play Store
**Requirements:**
- Google Play Developer account ($25 one-time)
- AAB file (not APK)
- App signing key
- Store listing (screenshots, description)

**Steps:**
1. Create account at https://play.google.com/console
2. Create new app
3. Upload AAB file
4. Fill in store listing
5. Submit for review (1-7 days)

### 3. Alternative App Stores
- **Amazon Appstore** (free account)
- **Samsung Galaxy Store** (free account)
- **APKPure** (free)
- **F-Droid** (open source apps)

## Current Build Configuration

```
App Name: Ktinoskare
Package: com.ktinoskare
Version: 1.0.0 (versionCode: 1)
API URL: https://13.233.237.155/api/v1
Min SDK: 23 (Android 6.0)
Target SDK: 34 (Android 14)
```

## Security Note

⚠️ **Current Setup:** The release build is signed with the debug key.

**For production deployment, you MUST:**
1. Generate a proper release keystore
2. Configure signing in `android/app/build.gradle`
3. Keep the keystore file secure

### Generate Release Keystore:

```bash
cd KtinosRN/android/app
keytool -genkeypair -v -storetype PKCS12 -keystore ktinoskare-release.keystore -alias ktinoskare -keyalg RSA -keysize 2048 -validity 10000
```

Then update `android/app/build.gradle`:
```gradle
signingConfigs {
    release {
        storeFile file('ktinoskare-release.keystore')
        storePassword 'YOUR_PASSWORD'
        keyAlias 'ktinoskare'
        keyPassword 'YOUR_PASSWORD'
    }
}
buildTypes {
    release {
        signingConfig signingConfigs.release
        // ...
    }
}
```

## Quick Commands Summary

```bash
# Install Java 17 (Windows with Chocolatey)
choco install temurin17

# Build APK
cd KtinosRN/android
./gradlew assembleRelease

# Build AAB
cd KtinosRN/android
./gradlew bundleRelease

# Test release build
cd KtinosRN
npm run android -- --variant=release

# Test debug build
cd KtinosRN
npm start
# In another terminal:
npm run android
```

## Troubleshooting

### "Gradle requires JVM 17"
→ Install Java 17 from https://adoptium.net/temurin/releases/

### "SDK location not found"
→ Create `android/local.properties`:
```
sdk.dir=C:\\Users\\YourUsername\\AppData\\Local\\Android\\Sdk
```

### "Build failed"
→ Clean and rebuild:
```bash
cd android
./gradlew clean
./gradlew assembleRelease
```

### "Command not found: gradlew"
→ Use:
```bash
cd android
.\gradlew.bat assembleRelease  # Windows
```

## Next Steps

1. **Install Java 17** (required)
2. **Build the APK** using commands above
3. **Test the APK** on a real device
4. **Choose distribution method:**
   - Direct APK sharing (easiest)
   - Google Play Store (most professional)
   - Alternative stores (middle ground)

## Need Help?

- Java 17 Download: https://adoptium.net/temurin/releases/
- React Native Docs: https://reactnative.dev/docs/signed-apk-android
- Gradle Docs: https://gradle.org/install/

---

**Status:** Ready to build once Java 17 is installed! 🚀
