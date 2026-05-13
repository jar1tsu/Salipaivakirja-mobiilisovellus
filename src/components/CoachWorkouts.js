// Näyttää valitun käyttäjän treenit valmentajalle/adminille.
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { getWorkoutsByUser } from '../services/workoutService';

export default function CoachWorkouts({ route, navigation }) {
  const { userId } = route.params;
  const [workouts, setWorkouts] = useState([]);

  // Asettaa sivun otsikon ja hakee käyttäjän treenit komponentin yhteydessä.
  useEffect(() => {
    navigation.setOptions({ title: `Käyttäjä ${userId} - treenit` });
    const fetch = async () => {
      try {
        const data = await getWorkoutsByUser(userId);
        setWorkouts(data);
      } catch (error) {
        Alert.alert('Virhe', 'Treenien haku epäonnistui — tarkista ID');
      }
    };
    fetch();
  }, [userId]);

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
            {item.notes ? <Text style={styles.notes}>{item.notes}</Text> : null}
            {item.durationMin ? <Text style={styles.duration}>{item.durationMin} min</Text> : null}
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Ei treenejä</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', margin: 8, padding: 16, borderRadius: 8 },
  date: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  notes: { color: '#666', marginBottom: 4 },
  duration: { color: '#888', fontSize: 13 },
  empty: { textAlign: 'center', marginTop: 40, color: '#888' },
});
