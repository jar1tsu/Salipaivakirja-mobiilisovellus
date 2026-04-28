import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'https://salipaivakirja-git-salipaivakirja.2.rahtiapp.fi';

const api = axios.create({
    baseURL: BASE_URL,
    });

api.interceptors.request.use(async (config) => {
    const token = await AsyncStorage.getItem('token');
    console.log(`[API] ${config.method?.toUpperCase()} ${config.url} | token: ${token ? token.substring(0, 20) + '...' : 'EI TOKENIA'}`);
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;