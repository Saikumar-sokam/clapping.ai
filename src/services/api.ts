
import AsyncStorage from '@react-native-async-storage/async-storage';
import {API_BASE_URL} from '../utils/environment'
import dayjs from 'dayjs';
import axios, { AxiosRequestConfig } from 'axios';
import { navigate } from '../utils/NavigationService';
// ✅ Extend AxiosRequestConfig to support `skipAuth`
declare module 'axios' {
  export interface AxiosRequestConfig {
    skipAuth?: boolean;
  }
}
const api=axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
})
// const refreshToken = async () => {
//   // const rt = await AsyncStorage.getItem('refreshToken');
//   // if (!rt) return null;

//   try {
//     const { data } = await axios.post(`${API_BASE_URL}/login/refresh`, {
//       refreshToken: rt,
//     });

//     // await AsyncStorage.multiSet([
//     //   ['accessToken', data.AccessToken],
//     //   ['refreshToken', data.RefreshToken],
//     //   ['tokenExpiry', data.Expires],
//     // ]);

//     return data;
//   } catch (err: any) {
//     console.log('[TOKEN REFRESH FAILED]', err?.response?.data);
//     await AsyncStorage.clear();
//     return null;
//   }
// };

api.interceptors.request.use(
 async  (config) => {
    // Skip interceptor if "skipAuth" flag is true
    if (config.skipAuth) {
      return config;
    }
     const token = await AsyncStorage.getItem('accessToken');
    const expiryStr = await AsyncStorage.getItem('tokenExpiry');

    const expiryTime = expiryStr ? parseInt(expiryStr, 10) : null;
    const currentTime = new Date().getTime();

    if (!token || !expiryTime || currentTime >= expiryTime) {
      console.warn('Token expired — redirecting to login.');
      await AsyncStorage.multiRemove(['accessToken', 'refreshToken', 'tokenExpiry']);
      navigate('Login'); // <- navigate to login screen
      return Promise.reject({ message: 'Token expired' });
    }
    // Otherwise, attach token

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);


export default api;