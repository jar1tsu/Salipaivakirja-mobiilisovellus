// Yksittäisen treenin näkymä, joka näyttää tiedot, harjoitukset ja sarjat. Sarjoja voi merkitä tehdyiksi, muokata ja poistaa.
import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getWorkoutById, getExercisesByWorkout, completeSet, deleteExercise, deleteSet } from '../services/workoutService';

export default function WorkoutDetail({ route, navigation }) {
  const { workoutId } = route.params;
  const [workout, setWorkout] = useState(null);
  const [exercises, setExercises] = useState([]);

  // Hakee treenin tiedot ja sen harjoitukset.
  const fetchData = async () => {
    try {
      const workoutData = await getWorkoutById(workoutId);
      setWorkout(workoutData);
      const exerciseData = await getExercisesByWorkout(workoutId);
      setExercises(exerciseData);
    } catch (error) {
      Alert.alert('Virhe', 'Tietojen haku epäonnistui');
    }
  };

  // Päivittää tiedot kun näkymä saa fokuksen (esim. takaisin sarjan muokkauksesta).
  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [workoutId])
  );

  // Siirtää sarjan tehty-tilan (true <-> false).
  const handleCompleteSet = async (setId) => {
    try {
      await completeSet(setId);
      fetchData();
    } catch (error) {
      Alert.alert('Virhe', 'Sarjan merkitseminen epäonnistui');
    }
  };

  // Vahvistaa ja poistaa yksittäisen sarjan.
  const handleDeleteSet = (setId) => {
    Alert.alert('Poista sarja', 'Haluatko varmasti poistaa sarjan?', [
      { text: 'Peruuta', style: 'cancel' },
      {
        text: 'Poista',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteSet(setId);
            fetchData();
          } catch (error) {
            Alert.alert('Virhe', 'Poisto epäonnistui');
          }
        },
      },
    ]);
  };

  // Vahvistaa ja poistaa harjoituksen sarjoineen.
  const handleDeleteExercise = (exerciseId) => {
    Alert.alert('Poista harjoitus', 'Haluatko varmasti poistaa harjoituksen?', [
      { text: 'Peruuta', style: 'cancel' },
      {
        text: 'Poista',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteExercise(exerciseId);
            fetchData();
          } catch (error) {
            Alert.alert('Virhe', 'Poisto epäonnistui');
          }
        },
      },
    ]);
  };

  if (!workout) return <View style={styles.container}><Text>Ladataan...</Text></View>;

  return (
    <View style={styles.container}>
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <Text style={styles.date}>{workout.date}</Text>
              {workout.durationMin && <Text style={styles.duration}>{workout.durationMin} min</Text>}
              {workout.notes && <Text style={styles.notes}>{workout.notes}</Text>}
            </View>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => navigation.navigate('AddExercise', { workoutId })}
            >
              <Text style={styles.addText}>+ Lisää harjoitus</Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.exerciseCard}>
            <View style={styles.exerciseHeader}>
              <Text style={styles.exerciseName}>{item.name}</Text>
              <View style={styles.exerciseActions}>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => navigation.navigate('EditExercise', { exerciseId: item.id, currentName: item.name })}
                >
                  <Text style={styles.editText}>Muokkaa</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDeleteExercise(item.id)}
                >
                  <Text style={styles.deleteText}>Poista</Text>
                </TouchableOpacity>
              </View>
            </View>
            {item.exerciseSets && item.exerciseSets.map((set) => (
              <View key={set.id} style={[styles.setRow, set.completed && styles.setCompleted]}>
                <TouchableOpacity style={styles.setMain} onPress={() => handleCompleteSet(set.id)}>
                  <Text style={styles.setText}>
                    Sarja {set.setNumber}: {set.weight} kg × {set.reps} toistoa
                  </Text>
                  <Text style={styles.setStatus}>
                    {set.completed ? '✓ Tehty (paina kumotaksesi)' : 'Merkitse tehdyksi'}
                  </Text>
                </TouchableOpacity>
                <View style={styles.setActions}>
                  <TouchableOpacity
                    style={styles.setEditBtn}
                    onPress={() => navigation.navigate('EditSet', { set })}
                  >
                    <Text style={styles.setEditText}>✎</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.setDeleteBtn}
                    onPress={() => handleDeleteSet(set.id)}
                  >
                    <Text style={styles.setDeleteText}>✕</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Ei harjoituksia</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#fff', padding: 16, marginBottom: 8 },
  date: { fontSize: 20, fontWeight: 'bold', marginBottom: 4 },
  duration: { color: '#666', marginBottom: 4 },
  notes: { color: '#888' },
  exerciseCard: { backgroundColor: '#fff', margin: 8, padding: 16, borderRadius: 8 },
  exerciseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  exerciseName: { fontSize: 16, fontWeight: 'bold', flex: 1 },
  exerciseActions: { flexDirection: 'row', gap: 6 },
  editButton: { padding: 6, backgroundColor: '#e0e7ff', borderRadius: 6 },
  editText: { color: '#2563eb', fontSize: 12 },
  deleteButton: { padding: 6, backgroundColor: '#fee2e2', borderRadius: 6 },
  deleteText: { color: '#dc2626', fontSize: 12 },
  setRow: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 6, backgroundColor: '#f0f0f0', marginBottom: 6 },
  setCompleted: { backgroundColor: '#dcfce7' },
  setMain: { flex: 1 },
  setText: { color: '#333' },
  setStatus: { color: '#666', fontSize: 12 },
  setActions: { flexDirection: 'row', gap: 4, marginLeft: 8 },
  setEditBtn: { paddingHorizontal: 8, paddingVertical: 4, backgroundColor: '#e0e7ff', borderRadius: 4 },
  setEditText: { color: '#2563eb', fontSize: 14 },
  setDeleteBtn: { paddingHorizontal: 8, paddingVertical: 4, backgroundColor: '#fee2e2', borderRadius: 4 },
  setDeleteText: { color: '#dc2626', fontSize: 14 },
  empty: { textAlign: 'center', marginTop: 40, color: '#888' },
  addButton: { backgroundColor: '#2563eb', margin: 16, padding: 12, borderRadius: 8, alignItems: 'center' },
  addText: { color: '#fff', fontWeight: 'bold' },
});