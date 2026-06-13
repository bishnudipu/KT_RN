import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { usePets } from '../context/PetsContext';

const DashboardScreen = () => {
  const { pets, loading } = usePets();

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  const healthyCount = pets.filter(p => p.healthStatus === 'Healthy').length;
  const needsAttention = pets.filter(p => p.healthStatus === 'Needs Attention').length;
  const critical = pets.filter(p => p.healthStatus === 'Critical').length;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>

      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: '#10B981' }]}>
          <Text style={styles.statNumber}>{pets.length}</Text>
          <Text style={styles.statLabel}>Total Pets</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#3B82F6' }]}>
          <Text style={styles.statNumber}>{healthyCount}</Text>
          <Text style={styles.statLabel}>Healthy</Text>
        </View>
      </View>

      <View style={styles.statsContainer}>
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
        <Text style={styles.sectionTitle}>Recent Pets</Text>
        {pets.slice(0, 5).map(pet => (
          <TouchableOpacity key={pet.id} style={styles.petCard}>
            <Text style={styles.petName}>{pet.petName}</Text>
            <Text style={styles.petInfo}>{pet.breed} • {pet.age} years</Text>
            <View style={[styles.statusBadge, { backgroundColor: pet.healthStatus === 'Healthy' ? '#10B981' : pet.healthStatus === 'Needs Attention' ? '#F59E0B' : '#EF4444' }]}>
              <Text style={styles.statusText}>{pet.healthStatus}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', padding: 20 },
  statsContainer: { flexDirection: 'row', paddingHorizontal: 20, marginBottom: 15 },
  statCard: { flex: 1, padding: 20, borderRadius: 12, marginHorizontal: 5, alignItems: 'center' },
  statNumber: { fontSize: 32, fontWeight: 'bold', color: '#fff' },
  statLabel: { fontSize: 14, color: '#fff', marginTop: 5 },
  section: { padding: 20 },
  sectionTitle: { fontSize: 20, fontWeight: '600', marginBottom: 15 },
  petCard: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 },
  petName: { fontSize: 18, fontWeight: '600' },
  petInfo: { fontSize: 14, color: '#666', marginTop: 5 },
  statusBadge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, marginTop: 8 },
  statusText: { color: '#fff', fontSize: 12, fontWeight: '600' },
});

export default DashboardScreen;
