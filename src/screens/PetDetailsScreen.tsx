import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import { usePets } from '../context/PetsContext';

type PetDetailsRouteProp = RouteProp<RootStackParamList, 'PetDetails'>;

const PetDetailsScreen = () => {
  const route = useRoute<PetDetailsRouteProp>();
  const { pets } = usePets();
  const pet = pets.find(p => p.id === route.params.id);

  if (!pet) {
    return (
      <View style={styles.centered}>
        <Text>Pet not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: pet.avatar }} style={styles.avatar} />
      
      <View style={styles.header}>
        <Text style={styles.name}>{pet.petName}</Text>
        <View style={[styles.statusBadge, { backgroundColor: pet.healthStatus === 'Healthy' ? '#10B981' : pet.healthStatus === 'Needs Attention' ? '#F59E0B' : '#EF4444' }]}>
          <Text style={styles.statusText}>{pet.healthStatus}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Basic Information</Text>
        <InfoRow label="Breed" value={pet.breed} />
        <InfoRow label="Species" value={pet.species} />
        <InfoRow label="Age" value={`${pet.age} years`} />
        <InfoRow label="Gender" value={pet.gender} />
        <InfoRow label="Weight" value={`${pet.weight} kg`} />
        <InfoRow label="Color" value={pet.color} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Health Information</Text>
        <InfoRow label="Vaccinated" value={pet.vaccinated ? 'Yes' : 'No'} />
        <InfoRow label="Last Checkup" value={pet.lastCheckup || 'N/A'} />
        <InfoRow label="Next Checkup" value={pet.nextCheckup || 'N/A'} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Owner Information</Text>
        <InfoRow label="Name" value={pet.ownerName} />
        <InfoRow label="Email" value={pet.ownerEmail || 'N/A'} />
        <InfoRow label="Phone" value={pet.ownerPhone || 'N/A'} />
      </View>

      {pet.notes && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notes</Text>
          <Text style={styles.notes}>{pet.notes}</Text>
        </View>
      )}
    </ScrollView>
  );
};

const InfoRow = ({ label, value }: { label: string; value: string }) => (
  <View style={styles.infoRow}>
    <Text style={styles.label}>{label}:</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  avatar: { width: '100%', height: 300, resizeMode: 'cover' },
  header: { padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 28, fontWeight: 'bold' },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  statusText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  section: { backgroundColor: '#fff', padding: 20, marginBottom: 10 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 15 },
  infoRow: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  label: { fontSize: 14, color: '#666', width: 120 },
  value: { fontSize: 14, color: '#111', flex: 1, fontWeight: '500' },
  notes: { fontSize: 14, color: '#666', lineHeight: 20 },
});

export default PetDetailsScreen;
