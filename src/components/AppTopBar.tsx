import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import type { DrawerHeaderProps } from '@react-navigation/drawer';

export default function AppTopBar({ navigation, options, route }: DrawerHeaderProps) {
  const title =
    typeof options.headerTitle === 'string'
      ? options.headerTitle
      : options.title ?? route.name;

  const [count, setCount] = useState(0);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        // TODO: replace with your API + headers
        const res = await fetch('https://api.yourapp.com/v1/notifications/unread-count');
        const data = await res.json();
        if (alive) setCount(Number(data?.count ?? 0));
      } catch {}
    };
    load();
    const id = setInterval(load, 30000);
    return () => { alive = false; clearInterval(id); };
  }, []);

  return (
    <View
      style={{
        height: 56,
        backgroundColor: '#ffffffff',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        borderBottomWidth: 0.5,
        borderBottomColor: '#e5e5e5',
      }}
    >
      {/* Left: open the drawer */}
      <TouchableOpacity onPress={() => navigation.toggleDrawer()}>
        <Image source={require('../../assets/images/Menu.png')} style={{ width: 24, height: 24 }} />
      </TouchableOpacity>

      {/* Center: title */}
      <Text style={{ fontSize: 18, fontWeight: '700', color: '#000',}}>{title}</Text>

      {/* Right: bell -> navigate to hidden route */}
      {/* <TouchableOpacity onPress={() => navigation.navigate('InAppNotifications')}>
        <View>
          <Image source={require('../../assets/images/Notification.png')} style={{ width: 28, height: 28 }} />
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
      </TouchableOpacity> */}

    </View>
  );
}
