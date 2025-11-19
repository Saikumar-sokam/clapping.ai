import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
    Image
} from 'react-native';
import App, { RootStackParamList } from '../../App';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ImageBackground } from 'react-native';
import { Dimensions } from 'react-native';
import { getRoles } from '../services/common';
import NoData from '../components/Nodata';
import { RFValue } from 'react-native-responsive-fontsize';
import { ScrollView } from 'react-native';
import AppFooter from '../components/AppFooter';
import { ProgressBar, MD3Colors } from 'react-native-paper';
// import Sendinvite from './Sendinvite';
import { NavigationContainer, useNavigation } from '@react-navigation/native';

import { createDrawerNavigator } from '@react-navigation/drawer';
// import AppDrawer from '../components/AppDrawer';
// import CustomDrawerContent from '../components/AppDrawer';
import CustomDrawerContent from '../components/CustomDrawer';
import { adjust } from '../utils/common';
import AppHeader from '../components/AppHeader';
const { width } = Dimensions.get('window');
const Drawer = createDrawerNavigator();
const Company: React.FC = () => {
    const [selectedOption, setSelected] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);
    type StackNavProp = NativeStackNavigationProp<RootStackParamList>;
    const navigation = useNavigation<StackNavProp>();
    const [roles, setRoles] = useState<any[]>([]);
const [currentDate, setCurrentDate] = useState('');

useEffect(() => {
        getRolesData();
    }, []);
    const getRolesData = async () => {
        try {
            const response = await getRoles();
            if (response.result?.roles) {
                setRoles(response.result.roles);
            } else {
                setRoles([]);
            }
        } catch (error) {
            console.error('API error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleNext = () => {
        if (selectedOption !== null) {
            // Proceed to next screen
            console.log('Selected Role ID:', selectedOption);
        }
        console.log(selectedOption)
        navigation.navigate('Registration')
    };

    const handleCancel = () => {
        setSelected(null);
        Alert.alert('Cancelled');
    };
  const loginWithLinkedIn = async () => {
    console.log('Opening linkedin');
   navigation.navigate('Samplecard');
   
  };
useEffect(() => {
    const date = new Date();
    const formattedDate = date.toLocaleDateString(); // e.g. 14/8/2025
    setCurrentDate(formattedDate);
  }, []);
  

const [progress, setProgress] = useState(0);
const targetProgress = 0.8; // 👈 final value (80%)

useEffect(() => {
  let current = 0;
  const interval = setInterval(() => {
    current += 0.02; // speed of progress
    if (current >= targetProgress) {
      current = targetProgress;
      clearInterval(interval);
    }
    setProgress(current);
  }, 50);
  return () => clearInterval(interval);
}, []);



    return (
        // <View style={styles.header}>

        <ImageBackground
            source={require('../../assets/images/bg-image2.jpg')} 
            style={styles.background}
            resizeMode='cover'>
              


<ScrollView style={styles.scrollcontainer} contentContainerStyle={{ 
    alignItems: 'center', // centers horizontally
    justifyContent: 'center',
    paddingBottom:100,
    paddingTop:10,
     // centers vertically if there's enough height
  }}>

<View style={styles.companyimage}>
    <Image source={require('../../assets/images/tcs.png')} style={styles.companylogo}/>
</View>

{/* starts code here */}
<View style={styles.progressbarsection}>
<View style={styles.clapsreceived}>
    <View style={styles.value1}>
        <Image source={require('../../assets/images/clapsreceived.png')} style={styles.greenicon}/>
        <Text style={styles.text1}>180</Text>
    </View>
    <Text style={styles.text1label}>Claps Received</Text>
<View style={{ marginTop: 10, width: width * 0.4, }}>
    <ProgressBar progress={progress} color="#235EA4" style={{height:12, borderRadius:15}}/>
    <Text style={{ textAlign: 'center', marginTop: 5, fontFamily: 'Poppins-Medium', alignSelf:'flex-end' }}>
      {(progress * 100).toFixed(0)}%
    </Text>
  </View>
</View>

<View style={styles.clapsreceived}>
    <View style={styles.value1}>
        <Image source={require('../../assets/images/clapssent.png')} style={styles.greenicon}/>
        <Text style={styles.text1}>100</Text>
    </View>
    <Text style={styles.text1label}>Claps Sent</Text>
<View style={{ marginTop: 10, width: width * 0.4, }}>
    <ProgressBar progress={progress} color="#EF5350" style={{height:12, borderRadius:15}}/>
    <Text style={{ textAlign: 'center', marginTop: 5, fontFamily: 'Poppins-Medium', alignSelf:'flex-end' }}>
      {(progress * 100).toFixed(0)}%
    </Text>
  </View>
</View>

</View>
<View style={styles.headings}>
    <Text style={styles.heading1}>
        Top Clap Traits</Text>
        </View>

<View style={styles.card1}>
<View style={styles.communicatedclearly}>
<Text style={styles.cardtext}>Communicated Clearly</Text>
<Image source={require('../../assets/images/metalballs.png')} style={styles.metalballs}/>
</View>
<View style={styles.labelsandimage}>
 <View style={styles.labelrow}>
 <Text style={styles.text1}>456</Text>
 <Text style={styles.text1label}>80% Increase than before</Text>
 </View>
  <View style={styles.communicate}>
 <Image source={require('../../assets/images/communicated.png')} style={styles.goodwork}/>
  </View>
</View>
</View>

<View style={styles.card2}>
<View style={styles.communicatedclearly}>
<Text style={styles.cardtext}>Took Ownership</Text>
<Image source={require('../../assets/images/metalballs.png')} style={styles.metalballs}/>
</View>
<View style={styles.labelsandimage}>
 <View style={styles.labelrow}>
 <Text style={styles.text1}>98</Text>
 <Text style={styles.text1label}>80% Increase than before</Text>
 </View>
  <View style={styles.communicate}>
 <Image source={require('../../assets/images/tookownership.png')} style={styles.goodwork}/>
  </View>
</View>
</View>

<View style={styles.card3}>
<View style={styles.communicatedclearly}>
<Text style={styles.cardtext}>Help Me Grow</Text>
<Image source={require('../../assets/images/metalballs.png')} style={styles.metalballs}/>
</View>
<View style={styles.labelsandimage}>
 <View style={styles.labelrow}>
 <Text style={styles.text1}>134</Text>
 <Text style={styles.text1label}>80% Increase than before</Text>
 </View>
  <View style={styles.communicate}>
 <Image source={require('../../assets/images/helpmegrow.png')} style={styles.goodwork}/>
  </View>
</View>
</View>

<View style={styles.card4}>
<View style={styles.communicatedclearly}>
<Text style={styles.cardtext}>Freshness</Text>
<Image source={require('../../assets/images/metalballs.png')} style={styles.metalballs}/>
</View>
</View>

<View style={styles.card5}>
<View style={styles.communicatedclearly}>
<Text style={styles.cardtext}>Freshness</Text>
<Image source={require('../../assets/images/metalballs.png')} style={styles.metalballs}/>
</View>
</View>

</ScrollView>
<AppFooter/>
</ImageBackground>
 );
};

export default Company;
const styles = StyleSheet.create({
 companyimage: 
 {
  width:Dimensions.get('window').width  * 0.95,
  height: Dimensions.get('window').height / 4.5,
  marginTop:15,
  borderRadius: 15,
  overflow: 'hidden',
  justifyContent: 'center',
  alignItems:'center',
  marginBottom:20,

 },
companylogo:
{
width:'100%',
resizeMode:'cover',
},
clapsreceived:
{
  width: Dimensions.get('window').width * 0.45,   // 50% width
  height: Dimensions.get('window').height / 4.5,
  backgroundColor: '#fff',
  elevation: 5,
  borderRadius: 15,   // ⬅️ broader rounded corners
  marginBottom: 10,
  alignSelf: 'flex-start',
  justifyContent: 'center',
  alignItems: 'center',
  padding: 15,       
},
value1:
{
  flexDirection:'row',
  alignItems:'center',
  alignSelf:'flex-start',
  gap:8,
  marginBottom:-5,
},
text1:
{
    fontSize:25,
    fontFamily:'Poppins-Bold',
},
greenicon:
{
  height:25,
  width:25,
},
text1label:
{
 fontFamily:'Poppins-Regular',
 alignSelf:'flex-start',
 fontSize:13,
},
progressbarsection:
{
  flexDirection:'row',
  gap:10,
},
headings:
{
 alignSelf:'flex-start',
 marginLeft:12,
 marginBottom:8,
},
heading1:
{
 fontFamily:'Poppins-Bold',
 fontSize:17,
 marginTop:8,
},

clappedfor:
{
  justifyContent:'flex-end',
  fontSize:adjust(15),
  marginRight:adjust(30),
  fontFamily:'Poppins-Medium',
},

cardfooter:
{
  flexDirection: 'row',
  
},
  nameandcompany:
  {
    // fontFamily is not valid for View, so remove it
  },

reclapbutton:
{
marginRight:10,
},
card1:
{
  width: Dimensions.get('window').width * 0.92, 
  height: Dimensions.get('window').height / 4.5,
  backgroundColor: '#fff',
  elevation: 5,
  borderRadius: 15, 
  marginBottom: 15,
 },
card2:
{
  width: Dimensions.get('window').width * 0.92, 
  height: Dimensions.get('window').height / 4.5,
  backgroundColor: '#fff',
  elevation: 5,
  borderRadius: 15, 
  marginBottom: 15,
 },
card3:
{
    width: Dimensions.get('window').width * 0.92, 
  height: Dimensions.get('window').height / 4.5,
  backgroundColor: '#fff',
  elevation: 5,
  borderRadius: 15, 
  marginBottom: 15,
},
card4:
{
  width: Dimensions.get('window').width * 0.92, 
  height: Dimensions.get('window').height / 4.5,
  backgroundColor: '#fff',
  elevation: 5,
  borderRadius: 15, 
  marginBottom: 15,
},
card5:
{
  width: Dimensions.get('window').width * 0.92, 
  height: Dimensions.get('window').height / 4.5,
  backgroundColor: '#fff',
  elevation: 5,
  borderRadius: 15, 
  marginBottom: 15,  
},

communicatedclearly:
{
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingHorizontal:10,
  marginTop:12,
},
labelsandimage:
{
 marginTop:15,
 flexDirection:'row',
 justifyContent:'space-between',
 paddingHorizontal:10,
},
communicate:
{
  justifyContent:'flex-end',
},
goodwork:
{
  height:60,
  resizeMode:'contain',
  marginLeft:25,
},
cardtext:
{
  fontFamily:'Poppins-Medium',
},
metalballs:
{
height:5,
width:23,
marginRight:10,
},
reclap:
{
  height:50,
  width:50,
  elevation:15,
},
  card:
  {
    backgroundColor:'red',
    borderRadius: 16, 
    width:'auto',
  },
    container: {
        flex: 1,
        padding: 30,
        justifyContent: 'center',

        // backgroundColor: '#fff',
    },
    buttoncancel: {
        width: '45%',
        textAlign: 'center',
    },
  

    // background image styles  
    background:
    {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: '100%',
    },
   invitecard: 
    { 
      width: '92%',
      marginTop:3,
      marginBottom:10,
  borderRadius: 15,
  overflow: 'hidden',
  justifyContent: 'center',
  alignItems:'center',
  
},
  cardContent: {
    padding: 16,
  },

  titleInvite:{
    fontSize: 13,
    fontFamily:'Poppins-SemiBold',
    marginBottom: 8,
    color:'#fff'
  },
  title: {
    fontSize: 13,
    fontFamily:'Poppins-SemiBold',
    marginBottom: 8,
    color:'#fff'
  },
  description: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#F25855',
    paddingVertical: 10,
    borderRadius: 30,
    alignItems: 'center',
    width:'30%',
    

  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
scrollcontainer:
 {
    paddingHorizontal: 0,
    marginRight:0,
   
  },
title1: {
    fontSize:24,
    fontFamily:'Poppins-Bold',
    color: '#222',
    textAlign: 'left',
    marginVertical: 10,
    marginLeft:10,
  },
  label1: {
    color: '#EF5350',
    fontFamily:'Poppins-Regular',
    marginTop: 30,
    fontSize:14,
    marginLeft:10,
  },
clapper1: {
    textAlign: 'left',
    fontSize: 14,
    color: '#333',
    fontFamily:'Poppins-SemiBold',
    marginVertical: 5,
    marginLeft:10,
  },
uploadContainer1: {
    marginTop: 20,
    marginBottom: 20,
  },
 userimage1:
{
    position: 'relative',
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  }, 

  userimage2:
{
    position: 'relative',
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  }, 

  footer: {
    backgroundColor: '#323EB1',
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: 'flex-start',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    marginTop: -70,
    margin:-20,
  },
  footerName: {
    color: '#fff',
    fontFamily:'Poppins-Medium',
    fontSize:18,
    marginLeft:10,
  },
  footerCompany: {
    color: '#fff',
    fontSize:15,
    fontFamily:'Poppins-Regular',
    marginLeft:10,
    marginBottom:10,
  },
 modalView: {
   width: '92%',
    alignItems: 'center',
    marginBottom:20,
    // shadow on Android
  },
 modalContent:{   
    backgroundColor: '#FFF8E6',
    borderRadius: 15,
    elevation: 5,
    width:'100%',
    overflow:'hidden',
  },


  modalText: {
    paddingTop:30,
    // width:'70%',
    marginBottom:Dimensions.get('window').height/20,
    fontSize: adjust(30),
    
    color:'#000',
    fontFamily:'Poppins-Bold',
  },


  textImageModal:{
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'flex-start',
    width:'100%',

  },

  textModalBlock:
  {
    width:'30%',
    // fontSize: adjust(30), 
  },

  imageModalBlock:{
    width:'70%',
  },

  imgUserModal:
  {
    width:'100%',
    height: Dimensions.get('window').height/4.1,
    resizeMode:'contain',
    marginTop:10,
  }, 
  clppedBy:
  {
    paddingTop:10,
    fontSize:adjust(14),
    color:'#EF5350',
    fontFamily:'Poppins-Bold',

  },

  nameClap:
  {
    fontSize:adjust(14),
    color:'#000',
    fontFamily:'Poppins-SemiBold',
    lineHeight:adjust(23),
  },

  closeModal:{
    width:30,
    height:30,
    backgroundColor:'#FFDDDC',
    borderRadius:100,
    position:'absolute',
    right:15,
    top:15,
    justifyContent:'center',
    alignItems:'center',
    padding:10,
  },

  closeiconModal:{
    width:12,
    height:12,
    resizeMode:'contain',
 
  },

  blueName:
  {
    flexDirection:'row',
    justifyContent:'space-between',
    backgroundColor:'#323EB1',
    width:'100%',
    paddingVertical:10,
    marginTop:0,  
    alignItems:'flex-start',
  },
  footerModal:{
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    width:'90%',
    marginTop:0,
  },
  currentdate: {
    fontSize: adjust(13),
    color: '#323EB1',
    fontFamily: 'Poppins-Regular',
    marginLeft: 10,
    marginTop: 2,
  },
  labelrow:
  {

  },
});

