// Käyttäjän treenilista. Hakee treenit backendistä ja näyttää ne.
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { getWorkouts, deleteWorkout } from '../services/workoutService';

export default function WorkoutList({ navigation }) {
  const [workouts, setWorkouts] = useState([]);

  // Hakee kirjautuneen käyttäjän treenit.
  const fetchWorkouts = async () => {
    try {
      const data = await getWorkouts();
      setWorkouts(data);
    } catch (error) {
      Alert.alert('Virhe', 'Treenien haku epäonnistui');
    }
  };

  // Päivittää listan aina kun näkymä tulee näkyviin (uuden treenin lisäyksen jälkeen).
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', fetchWorkouts);
    return unsubscribe;
  }, [navigation]);

  // Vahvistaa ja poistaa treenin.
  const handleDelete = async (id) => {
    Alert.alert('Poista treeni', 'Haluatko varmasti poistaa treenin?', [
      { text: 'Peruuta', style: 'cancel' },
      {
        text: 'Poista',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteWorkout(id);
            fetchWorkouts();
          } catch (error) {
            Alert.alert('Virhe', 'Poisto epäonnistui');
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={workouts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('WorkoutDetail', { workoutId: item.id })}
          >
            <Text style={styles.date}>{item.date}</Text>
            <Text style={styles.notes}>{item.notes}</Text>
            {item.durationMin && (
              <Text style={styles.duration}>{item.durationMin} min</Text>
            )}
            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => navigation.navigate('EditWorkout', { workoutId: item.id })}
              >
                <Text style={styles.editText}>Muokkaa</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDelete(item.id)}
              >
                <Text style={styles.deleteText}>Poista</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Ei treenejä vielä</Text>}
      />
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddWorkout')}
      >
        <Text style={styles.addText}>+ Uusi treeni</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', margin: 8, padding: 16, borderRadius: 8 },
  date: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  notes: { color: '#666', marginBottom: 4 },
  duration: { color: '#888', fontSize: 13 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 8, gap: 8 },
  editButton: { padding: 6, backgroundColor: '#e0e7ff', borderRadius: 6 },
  editText: { color: '#2563eb' },
  deleteButton: { padding: 6, backgroundColor: '#fee2e2', borderRadius: 6 },
  deleteText: { color: '#dc2626' },
  empty: { textAlign: 'center', marginTop: 40, color: '#888' },
  addButton: { backgroundColor: '#2563eb', margin: 16, padding: 16, borderRadius: 8, alignItems: 'center' },
  addText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});