import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import api from './api';
export const login = async (payload: any) => {
  try {
    if (!payload.code) 
    {
      throw new Error('Authorization code is missing');
    }

    //const apiUrl = `https://192.168.1.128:7241/api/HomeClapping/linkedin-callback?code=${code}`;

    // const apiUrl = `https://www.rpwebapps.us/clapping/api/HomeClapping/linkedin-callback?code=${code}+1`;
    // console.log('Requesting:', apiUrl);

    // const response = await axios.post(apiUrl, {

    //   headers: {
    //     'Accept': '*/*',
    //   },
    //   timeout: 10000, // Optional: extend timeout to prevent UND_ERR_HEADERS_TIMEOUT
    // });
    const response = await api.post('HomeClapping/linkedin-callback', payload, {
      skipAuth: true,
      headers: {
        'Accept': '*/*',
      },
      timeout: 10000,
    });
    console.log('Response:', response);
    const data = response.data
    const expiryTimestamp = new Date().getTime() + 20 * 60 * 60 * 1000; // 20 hours in milliseconds

    await AsyncStorage.multiSet([
      ['accessToken', data.result.token || ''],
      ['tokenExpiry', expiryTimestamp.toString() || ''],
      ['clapUserId', data.result.userId.toString()]
    ]);
    const token = await AsyncStorage.getItem('accessToken');
    const expiryStr = await AsyncStorage.getItem('tokenExpiry');
    return data;
  } catch (error: any) {
    console.error('Error in LinkedIn callbackUI:', error);
    if (axios.isAxiosError(error)) {
      console.error('Axios Error:', error.response?.data || error.message);
    } else {
      console.error('Unknown Error:', error.message || error);
    }
    return null;
  }
};
