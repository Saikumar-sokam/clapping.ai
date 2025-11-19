// src/components/AppHeader.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { DrawerHeaderProps } from '@react-navigation/drawer';
import { useNotificationCount } from '../notifications/NotificationCountProvider';
import { Modal, Portal, PaperProvider, Button, } from 'react-native-paper';
import { GetNotifications } from '../services/common';
import { GetUnreadNotificationCount } from '../services/common';
import AsyncStorage from '@react-native-async-storage/async-storage';
export default function AppHeader({ navigation, route, options, title }: DrawerHeaderProps & { title?: string }) {
  const { count } = useNotificationCount();

  // notifications
  const [visible, setVisible] = React.useState(false);
  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);
  const containerStyle = {backgroundColor: 'white', padding: 20};
  
  const [notifications, setNotifications] = useState([]);
  const [notificationsCount, setNotificationsCount] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);



    const getUnreadNotificationCount = async () => {
    try {
      const userId = await AsyncStorage.getItem("userId");
   
      console.log("CountNotification", userId);
      const payload = {
        userId:userId 
      };
      setLoading(true);
    
      
    const data = await GetUnreadNotificationCount(payload);
   
          
    if (data && data.statusCode === 200) {
      setNotificationsCount(data.result); 
    } else {
      console.warn("No notificationsCount found or API status not 200");
    }

  } catch (error) {
    console.error("Failed to load notificationsCount", error);
  } finally {
    setLoading(false);
  }
  };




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

  React.useEffect(() => {
    fetchNotifications();
    getUnreadNotificationCount();
  
  }, []);


   // notifications end

  const headerTitle =
    title ??
    (typeof options.headerTitle === 'string'
      ? options.headerTitle
      : route.name);

  return (
    <>
    <View style={{ height: 60, backgroundColor: '#ffffffff', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, justifyContent: 'space-between', borderBottomWidth: 0.5, borderBottomColor: '#e5e5e5' }}>
      <TouchableOpacity onPress={() => navigation.toggleDrawer()}>
        <Image source={require('../../assets/images/Menu.png')} style={{ width: 28, height: 28, resizeMode: 'contain' }} />
      </TouchableOpacity>

      <Text style={{ fontSize: 18, fontWeight: '700', color: '#000' }}>{headerTitle}</Text>

      {/* <TouchableOpacity onPress={() => navigation.navigate('Notifications')}> */}
      <TouchableOpacity onPress={() => showModal()}>
        <View style={styles.notifiCountRelative}>
          <Text style={styles.notifiCount}>{notificationsCount}</Text>
          <Image source={require('../../assets/images/Notification.png')} style={{ width: 32, height: 32 }} />
          {count > 0 && (
            <View style={{ position: 'absolute', top: -4, right: -6, backgroundColor: 'red', borderRadius: 10, width: 16, height: 16, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontSize: 10, fontWeight: 'bold' }}>{count}</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </View>



<PaperProvider >
<Portal>
<Modal

 visible={visible}
 onDismiss={hideModal} 
 contentContainerStyle={styles.transparentContainer}
  >
  <View style={styles.modalContainer}>

  <View style={styles.modalInnerCont}>
  <View style={styles.notifiHeader}>
    <Text style={styles.headingNotifi}>Notifications</Text>
    <TouchableOpacity onPress={hideModal}>
    <Image source={require('../../assets/images/close.png')} style={styles.closeiconNotifi} />
    </TouchableOpacity>
  </View>
  
    <ScrollView style={styles.scrollViewModal}>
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
    </View>
    </View>
</Modal>      
</Portal>
</PaperProvider>


    </>
  );
}

const styles = StyleSheet.create ({
//Count Notification
notifiCountRelative:{
  position:'relative',
},
notifiCount:{
  position:'absolute',
  top:-5,
  right:-5,
  backgroundColor:'#EF5350',
  borderRadius:10,
  width:18,
  height:18,
  zIndex:1,
  textAlign:'center',
  color:'#fff',
  fontSize:10,
  fontFamily:'Poppins-Medium',
  padding:1,

},

//NotificationsCountEnd
scrollViewModal:{},
 transparentContainer: {
    position: 'absolute',
    top:-60,    
    height: Dimensions.get('window').height - 1,
    width: Dimensions.get('window').width - 1,
    zIndex: 1000,
    backgroundColor: 'rgba(0,0,0,0.5)"',
    flexDirection:'column',
    justifyContent:'flex-start',
    alignItems:'flex-start',
  },


  modalContainer:{ 
    backgroundColor: '#fff',
    marginHorizontal:10,
    marginVertical: 10,
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 20,
    color: '#fff',  

  },

  modalInnerCont:{

  },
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