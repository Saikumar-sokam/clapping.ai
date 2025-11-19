/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import 'react-native-reanimated';
import { NewAppScreen } from '@react-native/new-app-screen';
import 'react-native-get-random-values';
import { useEffect, useState,useRef } from 'react';
import { StatusBar, StyleSheet, useColorScheme, View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './src/authentication/Login';
import AppTourScreen from './src/pages/Walkthrough';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import HomeScreen from './src/pages/Home';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinkedinLogin from './src/authentication/LinkedinLogin';
import Roledescription from './src/pages/RoleDescription';
import Registration from './src/pages/Registration';
import Samplecard from './src/pages/Samplecard';

import Feed from './src/pages/Feed';
import FeedWithFooter from './src/components/AppFooter';
import Mystory from './src/pages/Mystory';
import Events from './src/pages/Events';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { RegistrationProvider } from './src/context/RegistrationContext';
import { navigationRef } from './src/utils/NavigationService';
import Toast from 'react-native-toast-message';
// import AppDrawer from './src/components/AppDrawer';
import AppFooter from './src/components/AppFooter';
import { createStackNavigator } from '@react-navigation/stack';
import Profile from './src/pages/Profile';
import Verification from './src/pages/Verification';
import EmailDigest from './src/pages/EmailDigest';
import InAppNotifications from './src/pages/InAppNotifications';
import CalendarNudge from './src/pages/CalendarNudge';
import PrivacyVisibility from './src/pages/PrivacyVisibility';
import InviteMessage from './src/pages/InviteMessage';
import FollowButton from './src/pages/FollowButton';
import SubmitAnIdea from './src/pages/SubmitAnIdea';
import Cardslist from './src/pages/Cardslist';
import Clap from './src/pages/Clap';
import Settings from './src/pages/Settings';
import { useNotificationHandler } from './src/notifications/NotificationHandler';
import { NotificationCountProvider } from './src/notifications/NotificationCountProvider';
import HeaderBell from './src/components/headerRight';
import AppDrawer from './src/components/AppDrawer';
import Company from './src/pages/Company';  
import Liftus from './src/pages/Liftus';
import Clapworksfund from './src/pages/Clapworksfund';
import Affirmation from './src/pages/Affirmation';
import Adscreenone from './src/pages/Adscreenone';
import Myimpact from './src/pages/Myimpact';
import Checkout from './src/pages/Checkout';
export type RootStackParamList = {
  Login: undefined;
  AppTour: undefined;
  Home: undefined;
  LinkedinLogin: undefined;
  RoleDescription: undefined;
  Samplecard: undefined;
  Feed:undefined;
  Registration: undefined;
  Mystory:undefined;
  Cardslist:undefined;
  Profile:undefined;
  Verification:undefined;
  InAppNotifications:undefined;
  EmailDigest:undefined;
  CalendarNudge:undefined;
  PrivacyVisibility:undefined;
  InviteMessage:undefined;
  FollowButton:undefined;
  SubmitAnIdea:undefined;
  Clap:undefined;
  Events: undefined;
  Settings: undefined;
  Company: undefined;
  Liftus: undefined;
  Clapworksfund: undefined;
  Affirmation: undefined;
  Adscreenone: undefined;
  Myimpact: undefined;
  Checkout: undefined;
};

// Load Poppins font
const usePoppinsFont = () => {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  return fontsLoaded;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const App = () => {
  const isDarkMode = useColorScheme() === 'dark';

  const [initialRoute, setInitialRoute] = useState<keyof RootStackParamList | null>(null);
const navRef = useRef(navigationRef); 

  useNotificationHandler(navRef); 
  useEffect(() => {
    const determineInitialRoute = async () => {
      try {
        const status = await AsyncStorage.getItem('userStatus');
        // Possible values: 'new' | 'existing' | null
        if (status === 'new') {
          setInitialRoute('Login');
        } else if (status === 'existing') {
          setInitialRoute('Feed');
        } else {
          setInitialRoute('AppTour'); // first-time users
        }
      } catch (error) {
        console.error('Failed to load user status:', error);
        setInitialRoute('Login'); // fallback
      }
    };
    determineInitialRoute();
  }, []);

  if (!initialRoute) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200ee" />
      </View>
    );
  }
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
    <SafeAreaProvider>
      <NavigationContainer ref={navigationRef}>
        <RegistrationProvider>
        <Stack.Navigator
       initialRouteName = {initialRoute} //Change this to initialRoute, after your changes.{initialRoute}               
          screenOptions={{ headerShown: false, animation: 'fade' }}>
          <Stack.Screen name="AppTour" component={AppTourScreen} />
          <Stack.Screen name="Login" component={Login} /> 
          {/* <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Home" component={AppDrawer} /> */}
          {/* <Stack.Screen name="LinkedinLogin" component={LinkedinLogin} /> */}
          {/* <Stack.Screen name="LinkedinLogin" component={Roledescription} /> */}
          <Stack.Screen name="LinkedinLogin" component={LinkedinLogin} /> 
          <Stack.Screen name="RoleDescription" component={Roledescription}   
          options={{
                  headerShown: true,
                  title: 'RoleDescription',
                  headerRight: () => <HeaderBell />,
                }} />
          <Stack.Screen name='Registration' component={Registration}  
           options={{
                  headerShown: true,
                  title: 'Registration',
                  headerRight: () => <HeaderBell />,
                }}/>
          <Stack.Screen name='Samplecard' component={Samplecard} />
          <Stack.Screen name='Feed' component={AppDrawer}  />
           <Stack.Screen name='Mystory' component={Mystory} />
           {/* <Stack.Screen name='Cardslist' component={AppDrawer}/> */}
           <Stack.Screen name='Cardslist' component={Cardslist}/>
           <Stack.Screen name='Profile' component={Profile}  />
           <Stack.Screen name='Verification' component={Verification}  />                   
           <Stack.Screen name='InAppNotifications' component={InAppNotifications} />   
           <Stack.Screen name='EmailDigest' component={EmailDigest}  />         
           <Stack.Screen name='CalendarNudge' component={CalendarNudge} />
           <Stack.Screen name='PrivacyVisibility' component={PrivacyVisibility}  />
           <Stack.Screen name='InviteMessage' component={InviteMessage} />
           <Stack.Screen name='FollowButton' component={FollowButton} />
           <Stack.Screen name='SubmitAnIdea' component={SubmitAnIdea} />
           <Stack.Screen name='Clap' component={AppDrawer} />
           <Stack.Screen name ='Events' component={Events} />
           <Stack.Screen name='Settings' component={Settings}/>
           {/* <Stack.Screen name='Checkout' component={Checkout}/> */}
           <Stack.Screen name='Company' component={AppDrawer} />
           <Stack.Screen name='Liftus' component={AppDrawer} />
           <Stack.Screen name='Clapworksfund' component={Clapworksfund} />
           <Stack.Screen name='Affirmation' component={Affirmation} />
           <Stack.Screen name='Adscreenone' component={Adscreenone} />
           <Stack.Screen name='Myimpact' component={Myimpact} />
            
        </Stack.Navigator>
        </RegistrationProvider>
        
      </NavigationContainer>
           
      <Toast/>
    </SafeAreaProvider>
     </GestureHandlerRootView>
  );
}
const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
export default App;
