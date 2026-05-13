// Treenin muokkaussivu (päivämäärä, kesto, muistiinpanot).
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Slider from '@react-native-community/slider';
import { getWorkoutById, updateWorkout } from '../services/workoutService';

export default function EditWorkout({ route, navigation }) {
  const { workoutId } = route.params;
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [durationMin, setDurationMin] = useState('');
  const [notes, setNotes] = useState('');

  // Hakee nykyisen treenin tiedot ja täyttää lomakkeen.
  useEffect(() => {
    const fetchWorkout = async () => {
      try {
        const workout = await getWorkoutById(workoutId);
        setDate(new Date(workout.date));
        setDurationMin(workout.durationMin ? workout.durationMin.toString() : '');
        setNotes(workout.notes || '');
      } catch (error) {
        Alert.alert('Virhe', 'Treenin haku epäonnistui');
      }
    };
    fetchWorkout();
  }, [workoutId]);

  // Tallentaa muokkaukset backendiin.
  const handleSave = async () => {
    try {
      await updateWorkout(workoutId, {
        date: date.toISOString().split('T')[0],
        durationMin: durationMin ? parseInt(durationMin) : null,
        notes,
      });
      navigation.goBack();
    } catch (error) {
      Alert.alert('Virhe', 'Treenin muokkaaminen epäonnistui');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Päivämäärä</Text>
      <TouchableOpacity style={styles.input} onPress={() => setShowPicker(true)}>
        <Text>{date.toLocaleDateString('fi-FI')}</Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, selectedDate) => {
            setShowPicker(Platform.OS === 'ios');
            if (selectedDate) setDate(selectedDate);
          }}
        />
      )}

        <Text style={styles.label}>Kesto: {durationMin || 0} min</Text>
        <Slider
        style={{ marginBottom: 16 }}
        minimumValue={0}
        maximumValue={180}
        step={5}
        value={durationMin ? parseInt(durationMin) : 0}
        onValueChange={(value) => setDurationMin(value.toString())}
        minimumTrackTintColor="#2563eb"
        maximumTrackTintColor="#ccc"
    />
      <Text style={styles.label}>Muistiinpanot</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Treenin kuvaus..."
        value={notes}
        onChangeText={setNotes}
        multiline
      />
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Tallenna muutokset</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f5f5f5' },
  label: { fontSize: 14, fontWeight: '500', marginBottom: 6, color: '#333' },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 16 },
  textArea: { height: 100, textAlignVertical: 'top' },
  button: { backgroundColor: '#2563eb', padding: 14, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});