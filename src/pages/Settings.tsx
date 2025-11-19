import { StyleSheet, View,ScrollView,Image,TouchableOpacity, Dimensions } from 'react-native'
import React, { useState } from 'react'
import { RadioButton, Text } from 'react-native-paper';
import { adjust } from '../utils/common';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
const { width, height } = Dimensions.get('window');

import { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  Profile: undefined;
  Verification: undefined;
  InAppNotifications: undefined;
  CalenderNudge: undefined;
  EmailDigest: undefined;
  // Add other screens here as needed
};

const Settings = ( ) => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [value, setValue] = React.useState('');
  return (
<SafeAreaView style={{ flex: 1 }}>
 <ScrollView contentContainerStyle={styles.scrollContent}
  showsVerticalScrollIndicator={false} >
<View style={styles.container}>
<Text style={styles.heading}>Profile & Account</Text>
    
    <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
    <View style={styles.card}>
    <Image style={styles.icons} source={require('../../assets/images/Nameandavatar.png')}/>
    <Text style={styles.label}>Name & Account</Text>
    </View>
</TouchableOpacity>

<TouchableOpacity onPress={() => navigation.navigate('Verification')}>
    <View style={styles.card}>
    <Image style={styles.icons} source={require('../../assets/images/Verification.png')}/>
    <Text style={styles.label}>Verification</Text>
    </View>
    </TouchableOpacity>
</View>

<View style={styles.container}>
<Text style={styles.heading}>Notifications</Text>

<TouchableOpacity onPress={() => navigation.navigate('InAppNotifications')}>
    <View style={styles.card}>
    <Image style={styles.icons} source={require('../../assets/images/Inappnotification.png')}/>
    <Text style={styles.label}>In-App Notifications</Text>
    </View>
</TouchableOpacity>

<TouchableOpacity onPress={() => navigation.navigate('EmailDigest')}>
    <View style={styles.card}>
    <Image style={styles.icons} source={require('../../assets/images/Emaildigest.png')}/>
    <Text style={styles.label}>Email Digest</Text>
    </View>
</TouchableOpacity>
<TouchableOpacity onPress={() => navigation.navigate('CalendarNudge')}>
<View style={styles.card}>
    <Image style={styles.icons} source={require('../../assets/images/Calendar.png')}/>
    <Text style={styles.label}>Calendar Nudge</Text>
    </View>
</TouchableOpacity>
<TouchableOpacity onPress={() => navigation.navigate('PrivacyVisibility')}>
 <View style={styles.card}>
    <Image style={styles.icons} source={require('../../assets/images/Privacy.png')}/>
    <Text style={styles.label}>Privacy & Visibility</Text>
    </View>   
</TouchableOpacity>
</View>

<View style={styles.container}>
<Text style={styles.heading}>Invite & Network</Text>
<TouchableOpacity onPress={() => navigation.navigate('InviteMessage')}>
    <View style={styles.card}>
    <Image style={styles.icons} source={require('../../assets/images/Invitemessage.png')}/>
    <Text style={styles.label}>Invite Message</Text>
    </View>
    </TouchableOpacity>

    <TouchableOpacity onPress={() => navigation.navigate('FollowButton')}>
    <View style={styles.card}>
    <Image style={styles.icons} source={require('../../assets/images/Follow.png')}/>
    <Text style={styles.label}>Follow Button</Text>
    </View>
</TouchableOpacity>

<View style={styles.card}>
    <Image style={styles.icons} source={require('../../assets/images/Feeddisplay.png')}/>
    <Text style={styles.label}>Feed Display</Text>
    </View>

    <View style={styles.card}>
    <Image style={styles.icons} source={require('../../assets/images/Terms.png')}/>
    <Text style={styles.label}>Terms & Privacy Policy</Text>
    </View>

    <View style={styles.card}>
    <Image style={styles.icons} source={require('../../assets/images/About.png')}/>
    <Text style={styles.label}>About Clapping.me</Text>
    </View>

</View>

</ScrollView>
</SafeAreaView>
  )
}

export default Settings

const styles = StyleSheet.create({
heading:
{
    fontFamily: 'Poppins-Bold',
    color:'#333',
    fontSize:adjust(16),
    marginTop:10,
},
scrollContent:
{
    padding: 0,
    paddingBottom: 100,
  },
card:
{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'flex-start',
  backgroundColor:'#fff',
  padding:16,
  borderRadius:10,
  elevation:2,
  fontFamily:'Poppins-Regular',
marginBottom:8,
},
  container: 
  {
   marginTop:0,
    paddingBottom: 10,
    paddingTop: 0,
    paddingHorizontal: 20,
  },

  emailDigestImgBlock:{
    overflow:'hidden',
    borderRadius:10,
  },

  eDImg:{
    width:'100%',
    height:Dimensions.get('window').height * 0.2,
    resizeMode:'cover',
  },

  radioContBlock:{
    marginTop:10,
    flexDirection:'row',
    alignItems:'flex-start',
    justifyContent:'flex-start',
  },

  radioText:{
    fontFamily: 'Poppins-Regular',
    color:'#000',
    fontSize:13,
    marginLeft:3,
  },
  icons:
  {
    width: width * 0.05,   // 6% of screen width
    height: height * 0.025, // 3.5% of screen height
    resizeMode: 'contain',
  },
label:
{
    fontFamily: 'Poppins-Medium',
    marginLeft:5,
},

})