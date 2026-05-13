// Historiasivu, näyttää treenien määrä, kokonaisaika, keskimäärä, viimeisin + treenilista päivämäärän mukaan.
import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getWorkouts } from '../services/workoutService';

export default function History({ navigation }) {
  const [workouts, setWorkouts] = useState([]);

  // Hakee treenit ja järjestää ne päivämäärän mukaan uusin ensin.
  useFocusEffect(
    useCallback(() => {
      const fetch = async () => {
        try {
          const data = await getWorkouts();
          const sorted = [...data].sort((a, b) => new Date(b.date) - new Date(a.date));
          setWorkouts(sorted);
        } catch (error) {
          Alert.alert('Virhe', 'Treenien haku epäonnistui');
        }
      };
      fetch();
    }, [])
  );

  // Laskee tilastot treenilistasta.
  const totalCount = workouts.length;
  const totalDuration = workouts.reduce((sum, w) => sum + (w.durationMin || 0), 0);
  const avgDuration = totalCount > 0 ? Math.round(totalDuration / totalCount) : 0;
  const latest = workouts[0]?.date || '-';

  return (
    <View style={styles.container}>
      <FlatList
        data={workouts}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={
          <View style={styles.statsCard}>
            <Text style={styles.statsTitle}>Tilastot</Text>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Treenejä yhteensä</Text>
              <Text style={styles.statValue}>{totalCount}</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Aikaa yhteensä</Text>
              <Text style={styles.statValue}>{totalDuration} min</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Keskimäärin / treeni</Text>
              <Text style={styles.statValue}>{avgDuration} min</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Viimeisin treeni</Text>
              <Text style={styles.statValue}>{latest}</Text>
            </View>
          </View>
        }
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
        ListEmptyComponent={<Text style={styles.empty}>Ei treenejä vielä</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  statsCard: { backgroundColor: '#fff', margin: 8, padding: 16, borderRadius: 8 },
  statsTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  statLabel: { color: '#666' },
  statValue: { fontWeight: 'bold', color: '#333' },
  card: { backgroundColor: '#fff', margin: 8, padding: 16, borderRadius: 8 },
  date: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  notes: { color: '#666', marginBottom: 4 },
  duration: { color: '#888', fontSize: 13 },
  empty: { textAlign: 'center', marginTop: 40, color: '#888' },
});
