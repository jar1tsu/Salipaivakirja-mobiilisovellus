// Yhden sarjan paino ja toistot -muokkaussivu.
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { updateSet } from '../services/workoutService';

export default function EditSet({ route, navigation }) {
  const { set } = route.params;
  const [weight, setWeight] = useState(String(set.weight ?? ''));
  const [reps, setReps] = useState(String(set.reps ?? ''));

  // Tallentaa muokatun sarjan backendiin.
  const handleSave = async () => {
    try {
      await updateSet(set.id, {
        setNumber: set.setNumber,
        weight: parseFloat(weight) || 0,
        reps: parseInt(reps) || 0,
        completed: set.completed,
      });
      navigation.goBack();
    } catch (error) {
      Alert.alert('Virhe', 'Päivitys epäonnistui');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sarja {set.setNumber}</Text>
      <Text style={styles.label}>Paino (kg)</Text>
      <TextInput
        style={styles.input}
        value={weight}
        onChangeText={setWeight}
        keyboardType="numeric"
      />
      <Text style={styles.label}>Toistot</Text>
      <TextInput
        style={styles.input}
        value={reps}
        onChangeText={setReps}
        keyboardType="numeric"
      />
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Tallenna</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f5f5f5' },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '500', marginBottom: 6, color: '#333' },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 16 },
  button: { backgroundColor: '#2563eb', padding: 14, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
