import * as React from 'react';
import { View, Text, TouchableOpacity, } from 'react-native';
import { Modal, Portal, Provider, Button, } from 'react-native-paper';
// import { StyleSheet } from 'react-native/types_generated/index';
import { StyleSheet } from 'react-native';
import { Image } from 'react-native';
import { ScrollView } from 'react-native';
import { GetNotifications } from '../services/common';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';


const Notifications = () => {
  const [visible, setVisible] = React.useState(false);

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);





  const fetchNotifications = async () => {
    try {
      const userId = await AsyncStorage.getItem("userId");
   
      console.log("storedUserId1", userId);
      const payload = {
        userId:userId,
        pageNumber: 1,
        pageSize: 10,
        // filter: "",
      };
      setLoading(true);
    
      
    const data = await GetNotifications(payload);
   
          
    if (data && data.statusCode === 200) {
      setNotifications(data.result.notifications); 
    } else {
      console.warn("No notifications found or API status not 200");
    }

  } catch (error) {
    console.error("Failed to load notifications", error);
  } finally {
    setLoading(false);
  }
  };


  // Show modal on component mount
  React.useEffect(() => {
    setVisible(true);
    fetchNotifications();
  }, []);

  const hideModal = () => setVisible(false);

  const today = new Date();
  const date = today.toLocaleDateString();

  return (
    <Provider>
      <Portal>
        <Modal
          visible={visible}          
          contentContainerStyle={{
            backgroundColor: 'white',
            padding: 20,
            margin: 20,
            borderRadius: 10,
            marginTop:30,
            marginBottom:30,
          }}
          >
          <View style={styles.notifiHeader}>
            <Text style={styles.headingNotifi}>Notifications</Text>
            <TouchableOpacity onPress={hideModal}>
            <Image source={require('../../assets/images/close.png')} style={styles.closeiconNotifi} />
            </TouchableOpacity>
          </View>
          
            <ScrollView>
            {notifications.map((notification:any, index:any) => (         
            <View style={styles.notifiList} key={notification.id || index}>
                  <View style={styles.cardNotifi} >
                        <Image source={require('../../assets/images/usericon1.png')} style={styles.usericons} />
                        <Text style={styles.contentNotifi}>{notification.message}</Text>
                  </View>
                      <Text style={styles.dateNotifi}>
                        {new Date(notification.createdAt).toLocaleDateString()}
                      </Text>

              </View>   
            ))}
            </ScrollView>
        </Modal>      
      </Portal>
      
    </Provider>
    
  );
};

const styles = StyleSheet.create ({

line: {height: 1, backgroundColor: '#ccc',  width: '100%', marginVertical: 10,},
notifiList:{marginTop:8, borderBottomWidth:1, borderBottomColor:'#e1e9ff', paddingBottom:10,},
headingNotifi:{fontSize:18,  marginBottom: 20,  fontFamily:'Poppins-Bold',},
closeiconNotifi:{height:30, width:30,},
notifiHeader:{ justifyContent:'space-between', flexDirection:'row',},
cardNotifi:{justifyContent:'space-between', flexDirection:'row', alignItems:'center',},
usericons:{height:40, width:40, marginRight:10, marginTop:4,},
contentNotifi:{ width:'83%',  fontSize:12, fontFamily:'Poppins-Regular',},
dateNotifi:{textAlign:'right',fontFamily:'Poppins-regular',  fontSize:12,},

});

export default Notifications;
