// Harjoituksen ja sen sarjojen lisäysnäkymä. Käyttäjä syöttää harjoituksen nimen ja yhden tai useamman sarjan.
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { addExercise } from '../services/workoutService';
import api from '../services/api';

export default function AddExercise({ route, navigation }) {
  const { workoutId } = route.params;
  const [name, setName] = useState('');
  const [sets, setSets] = useState([{ setNumber: 1, weight: '', reps: '' }]);

  // Lisää tyhjän sarjan lomakkeelle.
  const addSet = () => {
    setSets([...sets, { setNumber: sets.length + 1, weight: '', reps: '' }]);
  };

  // Päivittää yhden kentän (paino tai toistot) tietyssä sarjassa.
  const updateSet = (index, field, value) => {
    const updated = [...sets];
    updated[index][field] = value;
    setSets(updated);
  };

  // Tallentaa harjoituksen ja sen jälkeen kaikki sarjat yksi kerrallaan.
  const handleSave = async () => {
    if (!name) {
      Alert.alert('Virhe', 'Harjoituksen nimi on pakollinen');
      return;
    }
    try {
      const exercise = await addExercise(name, workoutId);
      for (const set of sets) {
        await api.post('/api/exercisesets', {
          setNumber: set.setNumber,
          weight: parseFloat(set.weight) || 0,
          reps: parseInt(set.reps) || 0,
          completed: false,
          exercise: { id: exercise.id }
        });
      }
      navigation.goBack();
    } catch (error) {
        const msg = error.response?.data?.message || error.response?.data || error.message || 'Tuntematon virhe';
        Alert.alert('Virhe', JSON.stringify(msg));
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Harjoituksen nimi</Text>
      <TextInput
        style={styles.input}
        placeholder="esim. Penkkipunnerrus"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.sectionTitle}>Sarjat</Text>
      {sets.map((set, index) => (
        <View key={index} style={styles.setRow}>
          <Text style={styles.setNumber}>Sarja {set.setNumber}</Text>
          <TextInput
            style={styles.setInput}
            placeholder="kg"
            value={set.weight}
            onChangeText={(v) => updateSet(index, 'weight', v)}
            keyboardType="numeric"
          />
          <TextInput
            style={styles.setInput}
            placeholder="toistot"
            value={set.reps}
            onChangeText={(v) => updateSet(index, 'reps', v)}
            keyboardType="numeric"
          />
        </View>
      ))}

      <TouchableOpacity style={styles.addSetButton} onPress={addSet}>
        <Text style={styles.addSetText}>+ Lisää sarja</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Tallenna</Text>
      </TouchableOpacity>
    </ScrollView>
  );

}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f5f5f5' },
  label: { fontSize: 14, fontWeight: '500', marginBottom: 6, color: '#333' },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 12, color: '#333' },
  setRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  setNumber: { width: 60, color: '#333' },
  setInput: { flex: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  addSetButton: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#2563eb', alignItems: 'center', marginBottom: 16 },
  addSetText: { color: '#2563eb', fontWeight: '500' },
  button: { backgroundColor: '#2563eb', padding: 14, borderRadius: 8, alignItems: 'center', marginBottom: 32 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});