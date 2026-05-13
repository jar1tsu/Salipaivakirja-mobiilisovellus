// Käyttäjän autentikointiin liittyvät funktiot: kirjautuminen, rekisteröinti, uloskirjautuminen ja käyttäjätietojen luku JWT-tokenista.
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './api';

// Kirjautuu sisään ja tallentaa palautetun JWT-tokenin AsyncStorageen.
export const login = async (username, password) => {
    const response = await api.post('/api/auth/login', { username, password });
    await AsyncStorage.setItem('token', response.data.token);
    return response.data;
};

// Rekisteröi uuden käyttäjän valitulla roolilla (ROLE_USER tai ROLE_COACH).
export const register = async (username, password, email, role) => {
    const response = await api.post('/api/auth/register', { username, password, email, role });
    return response.data;
};

// Poistaa tokenin AsyncStoragesta.
export const logout = async () => {
    await AsyncStorage.removeItem('token');
};

// Dekoodaa JWT-tokenin payloadin ja palauttaa käyttäjän tiedot (username, id, role).
export const getUser = async () => {
    const token = await AsyncStorage.getItem('token');
    if (!token) return null;
    const payload = JSON.parse(atob(token.split('.')[1]));
    return { username: payload.sub, id: payload.id, role: payload.role };
  };