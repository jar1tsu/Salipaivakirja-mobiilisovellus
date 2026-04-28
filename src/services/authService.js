import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './api';

export const login = async (username, password) => {
    const response = await api.post('/api/auth/login', { username, password });
    await AsyncStorage.setItem('token', response.data.token);
    return response.data;
};

export const register = async (username, password, email, role) => {
    const response = await api.post('/api/auth/register', { username, password, email, role });
    return response.data;
};

export const logout = async () => {
    await AsyncStorage.removeItem('token');
};

export const getUser = async () => {
    const token = await AsyncStorage.getItem('token');
    if (!token) return null;
    const payload = JSON.parse(atob(token.split('.')[1]));
    return { username: payload.sub, id: payload.id, role: payload.role };
  };