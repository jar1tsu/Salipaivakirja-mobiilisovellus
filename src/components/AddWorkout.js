// Uuden treenin lisäys. Päivämäärä, kesto ja muistiinpanot. Tallennuksen jälkeen voi lisätä treenin puhelimen kalenteriin.
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Slider from '@react-native-community/slider';
import { createWorkout } from '../services/workoutService';
import * as Calendar from 'expo-calendar';

export default function AddWorkout({ navigation }) {
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [durationMin, setDurationMin] = useState('');
  const [notes, setNotes] = useState('');

  // Lisää treenin puhelimen kalenteriin. Pyytää luvan ensimmäisellä kerralla.
  const addToCalendar = async (workout) => {
    const { status } = await Calendar.requestCalendarPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Kalenterilupa', 'Kalenterilupa tarvitaan treenin lisäämiseksi kalenteriin');
      return;
    }
    const calendars = await Calendar.getCalendarsAsync(Calendar.EntityTypes.EVENT);
    const defaultCalendar = calendars.find(c => c.allowsModifications) || calendars[0];
    const now = new Date();
    const startDate = new Date(date.getFullYear(), date.getMonth(), date.getDate(), now.getHours(), now.getMinutes());
    const endDate = new Date(startDate.getTime() + (parseInt(durationMin) || 60) * 60000);
    await Calendar.createEventAsync(defaultCalendar.id, {
      title: `Salitreeni - ${notes || 'Treeni'}`,
      startDate,
      endDate,
      notes: notes,
      timeZone: 'Europe/Helsinki',
    });
    Alert.alert('Kalenteri', 'Treeni lisätty kalenteriin');
  };

  // Tallentaa treenin backendiin ja kysyy kalenteriin lisäämisestä.
  const handleSave = async () => {
    try {
      const workout = await createWorkout({
        date: date.toISOString().split('T')[0],
        durationMin: durationMin ? parseInt(durationMin) : null,
        notes,
      });
      Alert.alert('Treeni tallennettu',
        'Haluatko lisätä treenin kalenteriin?',
        [
          { text: 'Ei', onPress: () => navigation.goBack(), style: 'cancel' },
          { text: 'Kyllä', onPress: async () => { await addToCalendar(workout); navigation.goBack(); } },
        ]
      );
    } catch (error) {
      Alert.alert('Virhe', 'Treeniä ei voitu tallentaa');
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
        <Text style={styles.buttonText}>Tallenna</Text>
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