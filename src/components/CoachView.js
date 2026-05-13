// Valmentajan hakukenttä: antamalla käyttäjän ID pääsee näkemään tämän treenit.
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function CoachView({ navigation }) {
  const [userId, setUserId] = useState('');

  // Tarkistaa että ID on annettu ja navigoi treeninäkymään.
  const handleSearch = () => {
    if (!userId.trim()) {
      Alert.alert('Virhe', 'Anna käyttäjän ID');
      return;
    }
    navigation.navigate('CoachWorkouts', { userId: userId.trim() });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Käyttäjän ID</Text>
      <TextInput
        style={styles.input}
        placeholder="esim. 2"
        value={userId}
        onChangeText={setUserId}
        keyboardType="numeric"
      />
      <TouchableOpacity style={styles.button} onPress={handleSearch}>
        <Text style={styles.buttonText}>Hae treenit</Text>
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
