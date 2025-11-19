import React, { useState, useRef, useEffect } from 'react';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,

  ActivityIndicator
} from 'react-native';
import LinkedInModal from '@gcou/react-native-linkedin';
import { WebView } from 'react-native-webview';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { CommonActions } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ImageBackground } from 'react-native';
import jestConfig from '../../jest.config';
import { getSystemAvailableFeatures } from 'react-native-device-info';
//for text input
GoogleSignin.configure({
  webClientId: '592218002818-ebl3rb0k99c1bf3lda31jtmuoeeeju3h.apps.googleusercontent.com',
});


const handleGoogleLogin = async () => {
  try {
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();

    console.log("Google User Info:", userInfo);

    // Redirect user inside your app
    // navigation.navigate("Home", { user: userInfo });

  } 
  catch (error) 
  {
    console.log("Google Sign-In Error:", error);
  }
};

const linkedInClientId = '86c50tgxhneype';
// const redirectUri = 'https://www.google.com'; 
const redirectUri = 'http://148.72.246.27:8050/api/HomeClapping/callback';
const state = 'xyz123';
const scope = 'openid profile email';
process.env.REACT_APP_REDIRECT_URI
const linkedInUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${linkedInClientId}&redirect_uri=${encodeURIComponent(redirectUri)}&state=${state}&scope=${scope}`;
//const linkedInUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${linkedInClientId}&state=${state}&scope=${scope}`;



const Login: React.FC = () => {
  

  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState('');
  const [linkedInLoggedIn, setLinkedInLoggedIn] = useState(false);
  const linkedInRef = useRef<any>(null);
      type StackNavProp = NativeStackNavigationProp<RootStackParamList>;
    const navigation = useNavigation<StackNavProp>();
  const handleTickButtonPress = () => {
    if (!linkedInLoggedIn) {
      Alert.alert('Please sign in with LinkedIn first');
      return;
    }

    if (!username.trim()) 
      {
      Alert.alert('Please enter your app username');
      return;
    }

    // Simulate checking if username is valid
    Alert.alert('Authenticated!', `Welcome ${username}`);
  };
  const handleLinkedInLogin = async (token: any) => {
    console.log('LinkedIn Access Token:', token);
  };

  const loginWithLinkedIn = async () => {
    console.log('Opening linkedin');

    navigation.navigate('LinkedinLogin');
   
  };

  
return (


  
  <ImageBackground
    source={require('../../assets/images/bg-image.png')} 
    style={styles.background}
    resizeMode="cover">
      
      <View style={styles.header}>
        <Image
          source={require('../../assets/images/clapping-icon.png')} // Replace with your path
          style={styles.clapIcon}
        />
        <View>
          <Text style={styles.joinText}>Join</Text>
          <Text style={styles.siteText}>Clapping.me</Text>
          <Text style={styles.freeText}>It's Free</Text>
        </View>
      </View>
    

<View style={styles.overlay}>
      <View style={styles.inputRow}>
      <TextInput
        style={styles.input}
        placeholder="Enter your app username"
        placeholderTextColor={'#333'}
        value={username}
        onChangeText={setUsername}
      />
      <TouchableOpacity style={styles.tickButton} onPress={handleTickButtonPress}>
        <Text style={styles.tickText}>✔</Text>
      </TouchableOpacity>
</View>
</View>

<View style={styles.overlay}>
      <View style={{ marginVertical: 30 }} />



    <View style={styles.containerbutton}>

        <TouchableOpacity
          style={[styles.buttoncolor, { backgroundColor: '#EF5350',  borderRadius: 8, alignItems: 'center' }]}
          onPress={loginWithLinkedIn}>
          <View style={{ flexDirection: 'row', justifyContent:'center', padding:10, alignItems: 'center', marginBottom:0}}>
          <Image source={require('../../assets/images/linkedin.png')} // replace with your icon path
      style={styles.linkedinIcon}/>
          <Text style={{ color: '#fff', fontSize: 14, fontFamily:'Poppins-Regular', paddingTop:5 }}>Sign in with LinkedIn</Text>
          </View>
        </TouchableOpacity>
    
    <TouchableOpacity
          style={[styles.buttoncolor, { backgroundColor: '#ffffffff',  borderRadius: 8, alignItems: 'center', marginBottom:20, marginTop:15, elevation:2, borderColor:'#ccc', borderWidth:1 }]}
          onPress={handleGoogleLogin}>
          <View style={{ flexDirection: 'row', justifyContent:'center', padding:10, alignItems: 'center', marginBottom:0}}>
          <Image source={require('../../assets/images/gmail.png')} // replace with your icon path
      style={styles.gmailIcon}/>
          <Text style={{ color: '#000000ff', fontSize: 14, fontFamily:'Poppins-Regular', paddingTop:5 }}>Sign in with Gmail</Text>
          </View>
        </TouchableOpacity>
    
    </View>


    </View>
  </ImageBackground>
);
};

export default Login;

const styles = StyleSheet.create({
gmailIcon:
{
  height:18,
  width:25,
  marginRight:10,
},

  container: {
    flex: 1,
    padding: 30,
    justifyContent: 'center',
    // backgroundColor: '#fff',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
 
  tickButton: {
    marginTop:2,
    backgroundColor: '#3FA171',
    padding: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    height: 50,
  },
  tickText: {
    color: 'white',
    fontSize: 20,

    marginTop: 2,
  },
joinText: {
  fontSize:25,
  fontFamily:'Poppins-Bold',
    color: '#444', 
    lineHeight:30,
  },
  siteText: {
    fontSize: 27,
    fontFamily:'Poppins-Bold',
    color: '#222',
    lineHeight:36,
  },
freeText: {
    fontSize: 33  ,
    fontFamily:'Poppins-Bold',
    color: '#333333',
    lineHeight:45,
  },

// background image styles  
background:
{
  flex:1,
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
  height: '100%',
},
overlay: {
  // backgroundColor: 'rgba(255, 255, 255, 0.85)', // Semi-transparent white
  // padding: 30,
  // borderRadius: 16,
  flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ccc',
   
   
    marginBottom: 25,
  width: '100%',
},
containerbutton:
{
  width: '100%',
  paddingHorizontal: 20,
  fontFamily: 'poppins-bold',
},
inputRow:
{
  flexDirection: 'row',
  alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
},
buttoncolor:
{
  backgroundColor: '#EF5350', 
  fontSize: 40,
},

 input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    width: '85%',
    height: 50,
  },
linkedinIcon:
{

  height:20,
  width:22,
  marginRight:10,
},
clapIcon:
{
  width:80,
  height:90,
  marginRight: 10,

},
header: {
    flexDirection: 'row', // Horizontal layout
    alignItems: 'center',
    padding: 16,
  },

});
