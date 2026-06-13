import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const GpsTrackingScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>GPS Tracking</Text>
      <Text style={styles.subtitle}>Track your pet's location in real-time</Text>
      <Text style={styles.note}>Map integration coming soon...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F9FAFB', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold' },
  subtitle: { fontSize: 16, color: '#666', marginTop: 10, textAlign: 'center' },
  note: { fontSize: 14, color: '#999', marginTop: 20, fontStyle: 'italic' },
});

export default GpsTrackingScreen;
