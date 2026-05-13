// Harjoituksen nimen muokkausnäyttö.
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { updateExercise } from '../services/workoutService';

export default function EditExercise({ route, navigation }) {
  const { exerciseId, currentName } = route.params;
  const [name, setName] = useState(currentName || '');

  // Tallentaa uuden nimen backendiin.
  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Virhe', 'Nimi ei saa olla tyhjä');
      return;
    }
    try {
      await updateExercise(exerciseId, name.trim());
      navigation.goBack();
    } catch (error) {
      Alert.alert('Virhe', 'Päivitys epäonnistui');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Harjoituksen nimi</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Tallenna</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f5f5f5' },
  label: { fontSize: 14, fontWeight: '500', marginBottom: 6, color: '#333' },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 16 },
  button: { backgroundColor: '#2563eb', padding: 14, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
