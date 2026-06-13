import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { PetsProvider } from './src/context/PetsContext';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <PetsProvider>
          <AppNavigator />
          <StatusBar style="auto" />
        </PetsProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
};

export default App;
