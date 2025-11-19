import React from 'react';
import { TouchableOpacity, View, Image, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useNotificationCount } from '../notifications/NotificationCountProvider';
export default function HeaderBell() {
  const navigation = useNavigation<any>();
  const { count } = useNotificationCount();

  return (
    <TouchableOpacity onPress={() => navigation.navigate('InAppNotifications')} style={{ marginRight: 16 }}>
      <View>
        <Image source={require('../../assets/images/Notification.png')} style={{ width: 32, height: 32 }} />
        {count > 0 && (
          <View
            style={{
              position: 'absolute',
              top: -4,
              right: -6,
              backgroundColor: 'red',
              borderRadius: 10,
              width: 16,
              height: 16,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#fff', fontSize: 10, fontWeight: 'bold' }}>{count}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}
