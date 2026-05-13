// Käyttäjän profiili, sisältää tiedot + uloskirjautuminen.
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { logout, getUser } from '../services/authService';

export default function Profile({ navigation }) {
  const [user, setUser] = useState(null);

  // Hakee käyttäjätiedot JWT-tokenista.
  useEffect(() => {
    const fetchUser = async () => {
      const userData = await getUser();
      setUser(userData);
    };
    fetchUser();
  }, []);

  // Kysyy varmistuksen ja kirjaa ulos (poistaa tokenin ja palaa Login-näkymään).
  const handleLogout = async () => {
    Alert.alert('Kirjaudu ulos', 'Haluatko varmasti kirjautua ulos?', [
      { text: 'Peruuta', style: 'cancel' },
      {
        text: 'Kirjaudu ulos',
        style: 'destructive',
        onPress: async () => {
          await logout();
          navigation.replace('Login');
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      {user && (
        <View style={styles.card}>
          <Text style={styles.label}>Käyttäjätunnus</Text>
          <Text style={styles.value}>{user.username}</Text>
          <Text style={styles.label}>ID</Text>
          <Text style={styles.value}>{user.id}</Text>
        </View>
      )}
      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Kirjaudu ulos</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', borderRadius: 8, padding: 16, marginBottom: 24 },
  label: { fontSize: 12, color: '#888', marginBottom: 2 },
  value: { fontSize: 16, fontWeight: '500', marginBottom: 12 },
  button: { backgroundColor: '#dc2626', padding: 14, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});