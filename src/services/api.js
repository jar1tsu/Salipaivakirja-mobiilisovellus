// Axios-instanssi lisätty backend-kommunikaatiota varten.
// Liittää JWT-tokenin automaattisesti jokaiseen pyyntöön.
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Rahti-deploymentin osoite
const BASE_URL = 'https://salipaivakirja-git-salipaivakirja.2.rahtiapp.fi';

const api = axios.create({
    baseURL: BASE_URL,
    });

// Request-interceptor: hakee tokenin AsyncStoragesta ja liittää sen Authorization-headeriin ennen jokaista pyyntöä.
api.interceptors.request.use(async (config) => {
    const token = await AsyncStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;