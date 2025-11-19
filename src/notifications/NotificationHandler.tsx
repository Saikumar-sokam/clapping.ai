// src/notifications/NotificationHandler.tsx
import { useEffect } from 'react';
import messaging from '@react-native-firebase/messaging';
import { Alert } from 'react-native';
import { NavigationContainerRef } from '@react-navigation/native';

export const useNotificationHandler = (
  navigationRef: React.RefObject<NavigationContainerRef<any>>
) => {
  useEffect(() => {
    const requestPermission = async () => {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (enabled) {
        const fcmToken = await messaging().getToken();
      }
    };

    requestPermission();

    // Foreground message handler
    const unsubscribeForeground = messaging().onMessage(async remoteMessage => {
      const { title, body } = remoteMessage.notification ?? {};
      Alert.alert(title ?? 'Notification', body ?? 'You have a new message');
    });

    // Background: App opened from background
    const unsubscribeNotificationOpened = messaging().onNotificationOpenedApp(remoteMessage => {
      const screen = remoteMessage?.data?.screen;
      if (screen && navigationRef.current) {
        navigationRef.current.navigate(screen.toString());
      }
    });

    // Quit state: App opened from killed state
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        const screen = remoteMessage?.data?.screen;
        if (screen && navigationRef.current) {
          navigationRef.current.navigate(screen.toString());
        }
      });

    return () => {
      unsubscribeForeground();
      unsubscribeNotificationOpened();
    };
  }, [navigationRef]);
};
