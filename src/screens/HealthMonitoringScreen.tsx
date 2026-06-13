import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { usePets } from '../context/PetsContext';

const HealthMonitoringScreen = () => {
  const { pets } = usePets();

  const healthyCount = pets.filter(p => p.healthStatus === 'Healthy').length;
  const needsAttention = pets.filter(p => p.healthStatus === 'Needs Attention').length;
  const critical = pets.filter(p => p.healthStatus === 'Critical').length;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Health Monitoring</Text>

      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: '#10B981' }]}>
          <Text style={styles.statNumber}>{healthyCount}</Text>
          <Text style={styles.statLabel}>Healthy</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#F59E0B' }]}>
          <Text style={styles.statNumber}>{needsAttention}</Text>
          <Text style={styles.statLabel}>Needs Attention</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#EF4444' }]}>
          <Text style={styles.statNumber}>{critical}</Text>
          <Text style={styles.statLabel}>Critical</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Upcoming Checkups</Text>
        {pets.filter(p => p.nextCheckup).map(pet => (
          <View key={pet.id} style={styles.checkupCard}>
            <Text style={styles.petName}>{pet.petName}</Text>
            <Text style={styles.checkupDate}>{pet.nextCheckup}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  title: { fontSize: 28, fontWeight: 'bold', padding: 20 },
  statsContainer: { flexDirection: 'row', paddingHorizontal: 15, marginBottom: 20 },
  statCard: { flex: 1, padding: 20, borderRadius: 12, marginHorizontal: 5, alignItems: 'center' },
  statNumber: { fontSize: 32, fontWeight: 'bold', color: '#fff' },
  statLabel: { fontSize: 14, color: '#fff', marginTop: 5 },
  section: { padding: 20 },
  sectionTitle: { fontSize: 20, fontWeight: '600', marginBottom: 15 },
  checkupCard: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 },
  petName: { fontSize: 16, fontWeight: '600' },
  checkupDate: { fontSize: 14, color: '#666', marginTop: 5 },
});

export default HealthMonitoringScreen;
