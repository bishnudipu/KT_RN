# Ktinoskare React Native App

React Native mobile application for Ktinoskare - Proactive and Predictive Animal Care.

## Features

- 🏠 Home screen with app introduction
- 🔐 Login/Authentication
- 📊 Dashboard with pet health statistics
- 🐾 Pet list and detailed pet profiles
- 📍 GPS tracking (placeholder for future implementation)
- 🏥 Health monitoring with checkup tracking
- ⚙️ Settings and account management

## Prerequisites

- Node.js >= 22.11.0
- React Native development environment set up
- For Android: Android Studio and Android SDK
- For iOS: Xcode (macOS only)

## Installation

1. Install dependencies:
```bash
npm install
```

2. For iOS (macOS only):
```bash
cd ios && pod install && cd ..
```

## Running the App

### Android
```bash
npm run android
```

### iOS (macOS only)
```bash
npm run ios
```

### Start Metro Bundler
```bash
npm start
```

## Project Structure

```
KtinosRN/
├── src/
│   ├── config/          # API configuration and axios instance
│   ├── context/         # React Context providers (Auth, Pets)
│   ├── navigation/      # Navigation setup
│   ├── screens/         # App screens
│   ├── types/           # TypeScript type definitions
├── App.tsx              # Root component
└── package.json
```

## Key Dependencies

- **@react-navigation/native** - Navigation
- **@react-navigation/native-stack** - Stack navigation
- **@react-navigation/bottom-tabs** - Tab navigation
- **axios** - HTTP client
- **react-native-vector-icons** - Icons
- **react-native-maps** - Map integration (for GPS tracking)

## API Configuration

Update the API base URL in `src/config/api.ts`:

```typescript
export const API_BASE_URL = 'https://your-api-url.com';
```

## Screens

1. **HomeScreen** - Landing page with app introduction
2. **LoginScreen** - User authentication
3. **DashboardScreen** - Overview of all pets and health statistics
4. **PetListScreen** - List of all pets
5. **PetDetailsScreen** - Detailed information about a specific pet
6. **PetProfileScreen** - Edit pet information
7. **GpsTrackingScreen** - GPS tracking (placeholder)
8. **HealthMonitoringScreen** - Health statistics and upcoming checkups
9. **SettingsScreen** - App settings and account management

## Development Notes

- The app uses TypeScript for type safety
- Context API is used for state management (Auth and Pets)
- Navigation is handled by React Navigation v7
- The GPS tracking feature requires react-native-maps configuration
- Icons are provided by react-native-vector-icons (Ionicons)

## Next Steps

1. Configure react-native-maps for GPS tracking
2. Implement AsyncStorage for persistent authentication
3. Add form validation and error handling
4. Implement pet creation and editing functionality
5. Add push notifications
6. Integrate real-time health monitoring data
7. Add image picker for pet avatars

## Troubleshooting

If you encounter issues:

1. Clear Metro bundler cache:
```bash
npm start -- --reset-cache
```

2. Clean Android build:
```bash
cd android && ./gradlew clean && cd ..
```

3. Clean iOS build:
```bash
cd ios && xcodebuild clean && cd ..
```

## License

Copyright © 2024 Ktinoskare
