import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
// import LinkedInModal from '@gcou/react-native-linkedin';
import { WebView } from 'react-native-webview';
import LinkedInModal from 'react-native-linkedin';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { CommonActions } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { login } from '../services/auth';
import { ToastService } from '../utils/ToastService';
import DeviceInfo from 'react-native-device-info';
import messaging from '@react-native-firebase/messaging';
const linkedInClientId = '86c50tgxhneype';
// const redirectUri = 'https://www.google.com'; 
const linkedInClientSecret = 'YOUR_CLIENT_SECRET';
const redirectUri = 'https://rpwebapps.us/clapping/api/HomeClapping/callback';
const state = '123';
const scope = 'openid profile email';
const linkedInUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${linkedInClientId}&redirect_uri=${encodeURIComponent(redirectUri)}&state=${state}&scope=${scope}`;
const LinkedinLogin: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState('');
  const [linkedInLoggedIn, setLinkedInLoggedIn] = useState(false);
  const linkedInRef = useRef<any>(null);
  const authHandled = useRef(false);
  type StackNavProp = NativeStackNavigationProp<RootStackParamList>;
  const navigation = useNavigation<StackNavProp>();
  const webviewRef = useRef(null);
  const [showWebView, setShowWebView] = useState(false);
  const [fcmToken, setFcmToken] = useState<string | null>(null);
  useEffect(() => {
    const fetchToken = async () => {
      const token = await messaging().getToken();
      setFcmToken(token);
      console.log('FCM Token:', token);
    };

    fetchToken();
  }, []);
  console.log('Navigation URL:');
  const handleNavigationChange = async (navState: any) => {
    if (authHandled.current) return;

    const { url } = navState;
    console.log('Navigation URL:', url);

    try {
      const urlObj = new URL(url);
      const code = urlObj.searchParams.get('code');
      const error = urlObj.searchParams.get('error');

      if (code) {
        authHandled.current = true;
        const isNewUser = true;
        setLoading(true);
        await validateUser(code);
} else if (error) {
        setShowWebView(false);
        console.log('LinkedIn Error:', error);
      }
    } catch (err) {
      console.error('URL parse error:', err);
    }
  };

  const validateUser = async (code: string) => {
    // 🔁 Replace with your actual API logic
    console.log("Calling validateUser with code:", code);
    const payload = {
      code: code,
      device_id: await DeviceInfo.getUniqueId(),
      app_version: DeviceInfo.getVersion(),
      OSName: DeviceInfo.getSystemName(),
      OSVersion: DeviceInfo.getSystemVersion(),
      DeviceName: await DeviceInfo.getDeviceName(),
      DeviceType: DeviceInfo.getDeviceType(),
      FcmToken: fcmToken

    };
    console.log("Payload for login:", payload);
    await login(payload).then(resp => {
      console.log(resp)
      if (resp) {
        if (resp.result.isUserExits) {
          //  AsyncStorage.setItem('userStatus', !resp.result.isUserExits ? 'new' : 'existing');
          //  AsyncStorage.setItem('userId', resp.result.userId);
          AsyncStorage.multiSet([
            ['userStatus', !resp.result.isUserExits ? 'new' : 'existing'],
            ['userId', resp.result.userId.toString()]
          ])
          console.log("userId", resp.result.userId);
          navigation.navigate('Feed');

        } else {
          navigation.navigate('RoleDescription');
        }

      }
      //  else {
      //   ToastService.showError("Error while login")
      //   navigation.navigate('Login');
      // }
    }).catch(err => {
      console.log(err, "Error in LinkedIn login");
      ToastService.showError("Error while login")
      navigation.navigate('Login');
    });
    setLoading(true);
  };

  return (
    <WebView
      ref={webviewRef}
      source={{ uri: linkedInUrl }}
      onNavigationStateChange={handleNavigationChange}
      startInLoadingState
      renderLoading={() => <ActivityIndicator size="large" />}
    />

  );
};

export default LinkedinLogin;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  tickButton: {
    marginTop: 15,
    backgroundColor: 'green',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  tickText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
