# Web to React Native Migration Guide

## Overview

This document outlines the conversion of the Ktinoskare web application (React + Vite + Tailwind) to a React Native mobile application.

## Key Differences

### Technology Stack

| Web (Original) | React Native |
|----------------|--------------|
| React 18.3.1 | React 19.2.3 |
| Vite | Metro Bundler |
| React Router DOM | React Navigation |
| Tailwind CSS | StyleSheet API |
| Lucide React Icons | React Native Vector Icons |
| Framer Motion | React Native Reanimated |
| HTML/CSS | Native Components |

### Component Mapping

| Web Component | React Native Equivalent |
|---------------|------------------------|
| `<div>` | `<View>` |
| `<span>`, `<p>`, `<h1>` | `<Text>` |
| `<button>` | `<TouchableOpacity>` or `<Pressable>` |
| `<input>` | `<TextInput>` |
| `<img>` | `<Image>` |
| `<a>` | `<TouchableOpacity>` with navigation |
| CSS classes | StyleSheet objects |

### Navigation

**Web (React Router):**
```tsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
  </Routes>
</BrowserRouter>
```

**React Native (React Navigation):**
```tsx
<NavigationContainer>
  <Stack.Navigator>
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="Login" component={LoginScreen} />
  </Stack.Navigator>
</NavigationContainer>
```

### Styling

**Web (Tailwind CSS):**
```tsx
<div className="flex items-center justify-center bg-blue-500 p-4 rounded-lg">
  <h1 className="text-2xl font-bold text-white">Hello</h1>
</div>
```

**React Native (StyleSheet):**
```tsx
<View style={styles.container}>
  <Text style={styles.title}>Hello</Text>
</View>

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3B82F6',
    padding: 16,
    borderRadius: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
});
```

## Converted Features

### ✅ Implemented

1. **Authentication**
   - Login screen
   - Auth context for state management
   - Protected routes via navigation

2. **Pet Management**
   - Pet list with search/filter capability
   - Pet details view
   - Pet context for data management

3. **Dashboard**
   - Health statistics
   - Pet overview
   - Status indicators

4. **Health Monitoring**
   - Health status tracking
   - Checkup reminders
   - Statistics visualization

5. **Settings**
   - Account settings
   - Notification preferences
   - Logout functionality

### 🚧 Placeholder/Future Implementation

1. **GPS Tracking**
   - Requires react-native-maps configuration
   - Location permissions setup
   - Real-time tracking implementation

2. **Pet Profile Editing**
   - Form implementation needed
   - Image picker integration
   - API integration

3. **Advanced Features**
   - Push notifications
   - Real-time health data
   - Camera integration for pet photos

## Setup Instructions

### 1. Install Dependencies

```bash
cd KtinosRN
npm install
```

### 2. iOS Setup (macOS only)

```bash
cd ios
pod install
cd ..
```

### 3. Android Setup

Ensure Android Studio is installed with:
- Android SDK
- Android SDK Platform
- Android Virtual Device

### 4. Configure API

Update `src/config/api.ts` with your API endpoint:

```typescript
export const API_BASE_URL = 'https://your-api-url.com';
```

### 5. Run the App

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

## Notable Changes

### 1. No Direct DOM Manipulation
React Native doesn't have a DOM. All UI is built with native components.

### 2. Flexbox by Default
All layouts use Flexbox. There's no CSS Grid in React Native.

### 3. No CSS Files
Styles are defined in JavaScript using StyleSheet API.

### 4. Platform-Specific Code
Use `Platform.OS` to write platform-specific code:

```tsx
import { Platform } from 'react-native';

const styles = StyleSheet.create({
  container: {
    padding: Platform.OS === 'ios' ? 20 : 16,
  },
});
```

### 5. Navigation Differences
- No URL-based routing
- Stack-based navigation
- Tab navigation for main sections
- Programmatic navigation via hooks

### 6. Async Storage Instead of LocalStorage
```tsx
import AsyncStorage from '@react-native-async-storage/async-storage';

// Save
await AsyncStorage.setItem('key', 'value');

// Retrieve
const value = await AsyncStorage.getItem('key');
```

## Testing

### Run Tests
```bash
npm test
```

### Lint Code
```bash
npm run lint
```

## Deployment

### Android
1. Generate signed APK/AAB
2. Upload to Google Play Console

### iOS
1. Archive in Xcode
2. Upload to App Store Connect

## Additional Resources

- [React Native Documentation](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native Vector Icons](https://github.com/oblador/react-native-vector-icons)
- [React Native Maps](https://github.com/react-native-maps/react-native-maps)

## Support

For issues or questions, refer to the main project documentation or contact the development team.
