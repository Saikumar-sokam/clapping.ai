import React ,{useEffect,useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, BackHandler,Alert} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../App';
import AsyncStorage from '@react-native-async-storage/async-storage';
import  CookieManager  from '@react-native-cookies/cookies';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { CommonActions,useNavigation  } from '@react-navigation/native';
type Props = StackScreenProps<RootStackParamList, 'Home'>;
type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
    const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to log out?', [
    { text: 'Cancel', style: 'cancel' },
    {
      text: 'Logout',
      style: 'destructive',
      onPress: async () => {
        try {
          await AsyncStorage.clear();
          await CookieManager.clearAll(true);
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            })
          );
        } catch (error) {
          console.error('Logout error:', error);
        }
      },
    },
  ]);
};

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        
        return true;
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () => {
        subscription.remove(); 
      };
  }, [])
);
  return (
    <View style={styles.container}>
      <View style={styles.notificationBar}>
        <Text style={styles.notificationText}> Notifications</Text>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button}><Text> Feed</Text></TouchableOpacity>
        <TouchableOpacity style={styles.button}><Text> Add</Text></TouchableOpacity>
        <TouchableOpacity style={styles.button}><Text> Store</Text></TouchableOpacity>
        <TouchableOpacity style={styles.button}><Text> Profile</Text></TouchableOpacity>
      </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50 },
  notificationBar: {
    padding: 10,
    backgroundColor: '#f1f1f1',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  notificationText: { fontSize: 16 },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 50,
  },
  button: {
    padding: 20,
    backgroundColor: '#ddd',
    borderRadius: 10,
  }, logoutButton: {
    marginTop: 40,
    alignSelf: 'center',
    paddingVertical: 12,
    paddingHorizontal: 30,
    backgroundColor: '#e74c3c',
    borderRadius: 24,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default HomeScreen;