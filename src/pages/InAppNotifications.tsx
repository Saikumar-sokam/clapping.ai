import { StyleSheet, Text, View,ScrollView,Image,TouchableOpacity, Dimensions } from 'react-native'
import React from 'react'
import { Switch,Card } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { adjust } from '../utils/common';
import { useNavigation } from '@react-navigation/native';
const InAppNotifications = () => {
const [isSwitchOn, setIsSwitchOn] = React.useState(true);
const onToggleSwitch = () => setIsSwitchOn(!isSwitchOn);
const navigation = useNavigation();
return (
<SafeAreaView>
<View style={styles.screenheader}>
 <TouchableOpacity onPress={() => navigation.goBack()}>
  <Image source={require('../../assets/images/backarrow.png')} style={styles.backicon}/>
  </TouchableOpacity>
       <Text style={styles.pagename}>In-App Notifications</Text> 
</View>

    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.container}>
          <Text style={{ fontFamily: 'Poppins-Bold', color:'#000', fontSize:16, marginBottom:15 }}>Clap Notification</Text>
         
          <Card style={styles.inAppCard}>
         <View style={styles.inAppNotifiImgBlock}>
              <Image style={styles.inAppNotifiImg} source={require('../../assets/images/inappnotifi-img.png')}/>
          </View>

            <View style={styles.toggleBlock}>
              <Text style={styles.inAppNotifiText}>Get notified whenever a colleague gives you a clap.</Text>
              <Switch value={isSwitchOn} onValueChange={onToggleSwitch} 
              trackColor={{ false: '#ccc', true: '#f44336' }}
              thumbColor={isSwitchOn ? '#f4f3f4' : '#f4f3f4'}
              ios_backgroundColor="#ccc"
              style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
            
               />
            </View>
</Card>
</View>
    </ScrollView>
    </SafeAreaView>
  )
}

export default InAppNotifications

const styles = StyleSheet.create({
  scrollContent: {
    padding: 0,
    paddingBottom: 100,
  },

  container: {
    flex: 1,
    marginTop:20,
    paddingBottom: 10,
    paddingTop: 0,
    paddingHorizontal: 20,
  },

  inAppCard:{
    overflow:'hidden',
    borderRadius:10,
  },

  
  inAppNotifiImgBlock:{
    overflow:'hidden',

  },

  inAppNotifiImg:{
    width:'100%',
    height:Dimensions.get('window').height * 0.1,
    resizeMode:'cover',
  },

  inAppNotifiText:{
    marginRight:15, fontFamily: 'Poppins-Regular', color:'#000', fontSize:13,
    width:'80%',
  },

  toggleBlock:{
    flexDirection:'row',
    justifyContent:'space-between',
    paddingHorizontal:13,
    paddingVertical:13,
  },
screenheader:
  {
    backgroundColor:'#fff',
    padding:10,
    flexDirection:'row', 
    elevation:2,
    shadowOffset: { width: 0, height: 2 },
    alignItems:'center',
    height:adjust(58),
  },
backicon:
{
height:Dimensions.get('window').height * 0.025,
width:Dimensions.get('window').width * 0.05,
marginRight:10,
marginLeft:8,
resizeMode:'contain',
},
pagename:
{
  fontFamily:'Poppins-Bold',
  fontSize:adjust(16),

},


})