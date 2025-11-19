import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import AppHeader from './AppHeader';
import CustomDrawerContent from './CustomDrawer';

// Screens
import Feed from '../pages/Feed';
import Sendinvite from '../pages/Sendinvite';
import Mystory from '../pages/Mystory';
import Notifications from '../pages/Notifications';
// import InAppNotifications from '../pages/InAppNotifications';
import Marketyourself from '../pages/Marketyourself';
import Settings from '../pages/Settings';
import Verification from '../pages/Verification';
import Clap from '../pages/Clap';
import Company from '../pages/Company';
import Liftus from '../pages/Liftus';
import AppFooter from './AppFooter';
import { View, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';

// If you have a Notifications screen, make sure it’s in your root/stack.
const Drawer = createDrawerNavigator();

export default function AppDrawer() {

  const route = useRoute();
  const hideFooterOn = ['Profile', 'Settings']

  return (
    // <View style={styles.container}>
      <Drawer.Navigator
        initialRouteName="Feed"
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          header: (props) => <AppHeader {...props} />, // <<< Reusable header here
        }}
      >
        {/* <Drawer.Screen name="Feed" component={Feed} options={{ headerTitle: 'Feed' }} />
      <Drawer.Screen name="Mystory" component={Mystory} options={{ headerTitle: 'My Story' }} />
      <Drawer.Screen name="Sendinvite" component={Sendinvite} options={{ headerTitle: 'Send Invite' }} /> */}
        <Drawer.Screen name="Feed" component={Feed} options={{ headerTitle: 'Feed' }} />
        <Drawer.Screen name="Mystory" component={Mystory} options={{ headerTitle: 'My Story' }} />
        <Drawer.Screen name="Sendinvite" component={Sendinvite} options={{ headerTitle: 'Send Invite' }} />
        <Drawer.Screen name="Clap" component={Clap} options={{ headerTitle: 'Clap' }} />
        <Drawer.Screen name="Company" component={Company} options={{ headerTitle: 'Company' }} />
        <Drawer.Screen name='Liftus' component={Liftus} options={{ headerTitle: 'LiftUs' }} />
        <Drawer.Screen name="Market" component={Marketyourself} />
        <Drawer.Screen name="Settings" component={Settings} />
        <Drawer.Screen name="Name & Avatar" component={Sendinvite} />
        {/* <Drawer.Screen name="Verification" component={Verification} /> */}
        <Drawer.Screen name="In-App" component={Sendinvite} />
        <Drawer.Screen name="Email Digest" component={Sendinvite} />
        <Drawer.Screen name="Calendar Nudge" component={Sendinvite} />
        <Drawer.Screen name="Invite Message" component={Sendinvite} />
        <Drawer.Screen name="Follow Button" component={Sendinvite} />
        <Drawer.Screen name="Submit An Idea" component={Sendinvite} />
        <Drawer.Screen name="Feed Display" component={Sendinvite} />
        <Drawer.Screen name="Terms & Privacy Policy" component={Sendinvite} />
        <Drawer.Screen name="About Clapping.me" component={Sendinvite} />
        {/* <Drawer.Screen name="InAppNotifications" component={InAppNotifications}
          options={{ title: 'Notifications', drawerItemStyle: { display: 'none' } }}
        /> */}
      </Drawer.Navigator>

      // {!hideFooterOn.includes(route.name) && <AppFooter />}
    // </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
