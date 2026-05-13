// Adminin käyttäjälista: kaikki käyttäjät klikattavina, joista pääsee tämän treeneihin.
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { getUsers } from '../services/workoutService';

export default function AdminView({ navigation }) {
  const [users, setUsers] = useState([]);

  // Hakee kaikki käyttäjät backendistä.
  const fetchUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      Alert.alert('Virhe', 'Käyttäjien haku epäonnistui');
    }
  };

  // Päivittää käyttäjälistan aina kun näkymä tulee näkyviin.
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', fetchUsers);
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('CoachWorkouts', { userId: item.id })}
          >
            <Text style={styles.username}>{item.username}</Text>
            <Text style={styles.email}>{item.email}</Text>
            <Text style={styles.meta}>ID: {item.id} | {item.role}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Ei käyttäjiä</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', margin: 8, padding: 16, borderRadius: 8 },
  username: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  email: { color: '#666', marginBottom: 4 },
  meta: { color: '#888', fontSize: 12 },
  empty: { textAlign: 'center', marginTop: 40, color: '#888' },
});
