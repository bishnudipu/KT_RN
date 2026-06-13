import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.title}>Ktinoskare</Text>
        <Text style={styles.subtitle}>Proactive and Predictive Animal Care</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Login')}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About Us</Text>
        <Text style={styles.sectionText}>
          Ktinoskare is focused on proactive and predictive animal care and early awareness.
          We provide comprehensive pet health monitoring and GPS tracking solutions.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Features</Text>
        <View style={styles.feature}>
          <Text style={styles.featureTitle}>🏥 Health Monitoring</Text>
          <Text style={styles.featureText}>Track your pet's health metrics in real-time</Text>
        </View>
        <View style={styles.feature}>
          <Text style={styles.featureTitle}>📍 GPS Tracking</Text>
          <Text style={styles.featureText}>Always know where your pet is</Text>
        </View>
        <View style={styles.feature}>
          <Text style={styles.featureTitle}>📊 Dashboard</Text>
          <Text style={styles.featureText}>Comprehensive overview of all your pets</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  hero: { padding: 40, alignItems: 'center', backgroundColor: '#4F46E5' },
  title: { fontSize: 36, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
  subtitle: { fontSize: 18, color: '#E0E7FF', marginBottom: 30, textAlign: 'center' },
  button: { backgroundColor: '#fff', paddingHorizontal: 30, paddingVertical: 15, borderRadius: 8 },
  buttonText: { color: '#4F46E5', fontSize: 16, fontWeight: '600' },
  section: { padding: 20 },
  sectionTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  sectionText: { fontSize: 16, color: '#666', lineHeight: 24 },
  feature: { marginBottom: 20 },
  featureTitle: { fontSize: 18, fontWeight: '600', marginBottom: 5 },
  featureText: { fontSize: 14, color: '#666' },
});

export default HomeScreen;
