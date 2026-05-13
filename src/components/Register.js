// Rekisteröintinäkymä. Luo uuden käyttäjän valitulla roolilla (käyttäjä tai valmentaja).
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { register } from '../services/authService';

export default function Register({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('ROLE_USER');

  // Validoi kentät, lähettää rekisteröinnin backendille ja navigoi kirjautumiseen.
  const handleRegister = async () => {
    if (!username || !password || !email) {
      Alert.alert('Virhe', 'Täytä kaikki kentät');
      return;
    }
    try {
      await register(username, password, email, role);
      Alert.alert('Onnistui', 'Tili luotu! Kirjaudu sisään.', [
        { text: 'OK', onPress: () => navigation.navigate('Login') }
      ]);
    } catch (error) {
      Alert.alert('Virhe', 'Rekisteröityminen epäonnistui');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rekisteröidy</Text>
      <TextInput
        style={styles.input}
        placeholder="Käyttäjätunnus"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Sähköposti"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Salasana"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Text style={styles.label}>Rooli</Text>
      <View style={styles.roleContainer}>
        <TouchableOpacity
          style={[styles.roleButton, role === 'ROLE_USER' && styles.roleSelected]}
          onPress={() => setRole('ROLE_USER')}
        >
          <Text style={[styles.roleText, role === 'ROLE_USER' && styles.roleTextSelected]}>
            Käyttäjä
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.roleButton, role === 'ROLE_COACH' && styles.roleSelected]}
          onPress={() => setRole('ROLE_COACH')}
        >
          <Text style={[styles.roleText, role === 'ROLE_COACH' && styles.roleTextSelected]}>
            Valmentaja
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Rekisteröidy</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.link}>Onko sinulla jo tili? Kirjaudu</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 32, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '500', marginBottom: 8, color: '#333' },
  roleContainer: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  roleButton: { flex: 1, padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#ccc', alignItems: 'center' },
  roleSelected: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  roleText: { color: '#333', fontWeight: '500' },
  roleTextSelected: { color: '#fff' },
  button: { backgroundColor: '#2563eb', padding: 14, borderRadius: 8, alignItems: 'center', marginBottom: 16 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  link: { textAlign: 'center', color: '#2563eb' },
});