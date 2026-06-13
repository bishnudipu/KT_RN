import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const PetProfileScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pet Profile</Text>
      <Text style={styles.subtitle}>Edit pet information here</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F9FAFB' },
  title: { fontSize: 24, fontWeight: 'bold' },
  subtitle: { fontSize: 16, color: '#666', marginTop: 10 },
});

export default PetProfileScreen;
