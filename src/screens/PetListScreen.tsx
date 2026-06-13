import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { usePets } from '../context/PetsContext';
import { Pet } from '../types/Pet';

const PetListScreen = () => {
  const { pets, loading } = usePets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const renderPet = ({ item }: { item: Pet }) => (
    <TouchableOpacity
      style={styles.petCard}
      onPress={() => navigation.navigate('PetDetails', { id: item.id })}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.petInfo}>
        <Text style={styles.petName}>{item.petName}</Text>
        <Text style={styles.petDetails}>{item.breed} • {item.age} years</Text>
        <Text style={styles.ownerName}>Owner: {item.ownerName}</Text>
      </View>
      <View style={[styles.statusBadge, { backgroundColor: item.healthStatus === 'Healthy' ? '#10B981' : item.healthStatus === 'Needs Attention' ? '#F59E0B' : '#EF4444' }]}>
        <Text style={styles.statusText}>{item.healthStatus}</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Pets</Text>
      <FlatList
        data={pets}
        renderItem={renderPet}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', padding: 20 },
  list: { paddingHorizontal: 20 },
  petCard: { flexDirection: 'row', backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 15, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  avatar: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  petInfo: { flex: 1 },
  petName: { fontSize: 18, fontWeight: '600' },
  petDetails: { fontSize: 14, color: '#666', marginTop: 4 },
  ownerName: { fontSize: 12, color: '#999', marginTop: 4 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12 },
  statusText: { color: '#fff', fontSize: 12, fontWeight: '600' },
});

export default PetListScreen;
