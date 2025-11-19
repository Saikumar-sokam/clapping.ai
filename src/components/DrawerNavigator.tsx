// src/navigation/DrawerNavigator.tsx
import React from 'react';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { RootStackParamList } from '../../App';
import Feed from '../pages/Feed';
import { StyleSheet,Image } from 'react-native';
// Create Drawer Navigator
const Drawer = createDrawerNavigator<RootStackParamList>();

// Custom Drawer Content
const CustomDrawerContent: React.FC<any> = (props) => {
  return (
    <DrawerContentScrollView {...props}>
      <DrawerItem
        icon={() => (
    <Image
      source={require('../../assets/images/edit-icon.png')}
      style={styles.drawerIcon}
      resizeMode="contain"
    />
        )}
        label="Home"
        onPress={() => props.navigation.navigate('Home')}
      />
      <DrawerItem
        icon={() => (
    <Image
      source={require('../../assets/images/edit-icon.png')}
      style={styles.drawerIcon}
      resizeMode="contain"
    />
        )}
        label="Home"
        onPress={() => props.navigation.navigate('Home')}
      />
      <DrawerItem
        icon={() => (
    <Image
      source={require('../../assets/images/edit-icon.png')}
      style={styles.drawerIcon}
      resizeMode="contain"
    />
        )}
        label="Home"
        onPress={() => props.navigation.navigate('Home')}
      />
      <DrawerItem
        icon={() => (
    <Image
      source={require('../../assets/images/edit-icon.png')}
      style={styles.drawerIcon}
      resizeMode="contain"
    />
        )}
        label="Home"
        onPress={() => props.navigation.navigate('Home')}
      />
      
      
      
      
    </DrawerContentScrollView>
  );
};

// Drawer Navigator Component (Typed as React.FC)
const DrawerNavigator: React.FC = () => {
  return (
    <Drawer.Navigator drawerContent={(props) => <CustomDrawerContent {...props} />}>
      <Drawer.Screen name="Feed" component={Feed} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
const styles = StyleSheet.create({
  drawerIcon: {
    width: 24,
    height: 24,
    marginRight: -5, // optional: aligns better with text
  },
});