import { StyleSheet, View,ScrollView,Image,TouchableOpacity, Dimensions,SafeAreaView, TextInput } from 'react-native'
import React, { useState } from 'react'
import { RadioButton, Text } from 'react-native-paper';
import { adjust } from '../utils/common';
import { useNavigation } from '@react-navigation/native';

const { height, width } = Dimensions.get('window');
const Adscreenone = () => {
  // const [text, setText] = useState('');
  const navigation = useNavigation();
  const [originalText, setOriginalText] = useState('I have been using Clapping.me to celebrate great work. Though you\'d love it too!');
  const [text, setText] = useState('I have been using Clapping.me to celebrate great work. Though you\'d love it too!');
  const [isEditing, setIsEditing] = useState(true);
  const handleSave = () => {
    setOriginalText(text); // Save changes
    setIsEditing(true);
  };

  const handleCancel = () => {
    setText(originalText); 
    setIsEditing(true);    
  };

  return (
    <SafeAreaView style={styles.safeArea}>

<View style={styles.screenheader}>
<TouchableOpacity onPress={() => navigation.goBack()}>
  <Image source={require('../../assets/images/backarrow.png')} style={styles.backicon}/>
  </TouchableOpacity>
       <Text style={styles.pagename}>I Cheer Good Work</Text> 
</View>

    <ScrollView contentContainerStyle={styles.scrollContent}>

<View style={styles.container}>
  <Text style={styles.sideheading}>You are helping build India's own social media platform</Text>
        <View style={styles.card2}>
          
<View style={styles.cardcontent}>

<Text style={styles.cardtext}>Sponsor added <Image source={require('../../assets/images/rupee-icon.png')} style={styles.rupeeicon}/> 0.50 to Clapping.me on your behalf.</Text>
<TouchableOpacity style={styles.bannerButton} onPress={() => navigation.navigate('Myimpact')}>
    <Text style={styles.bannerButtonText}>My Impact</Text>
  </TouchableOpacity>
</View>
        </View>
<View style={styles.adone}>
  <Image source={require('../../assets/images/adone.png')} style={styles.adoneimage}/>
</View>

<Text style={styles.adheading}>Delicious Food..!</Text>
<Text style={styles.adtagline}>Made in India for the world.</Text>
<TouchableOpacity style={styles.primaryBtn} onPress={()=>{}}><Text style={{ fontFamily: 'Poppins-Medium', color:'#ffffffff', textAlign:'center',}}>Order Now</Text></TouchableOpacity>

    </View>

    </ScrollView>
    
</SafeAreaView>


  )
}

export default Adscreenone

const styles = StyleSheet.create({

rupeeicon:
{
  height:10,
  width:10,
  resizeMode:'contain',
  marginLeft:5,
},

primaryBtn:
  {
    backgroundColor:'#EF5350',
    fontSize:15,
    borderRadius:10,
    // paddingVertical:10,
    width:'100%',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    height: Math.round(height * 0.065),
    justifyContent:'center',
    alignItems:'center',
},

adone:
{
  justifyContent:'center',
  alignItems:'center',
  marginTop:1,
},
adoneimage:
{
  height:Dimensions.get('window').height * 0.52,
  marginTop:10,
  marginBottom:3, 
  borderRadius:10,
  resizeMode:'contain',
},
  bannerButton: 
{
  backgroundColor:'#EF5350',
  borderRadius:8,
  alignItems:'center',
  padding:8,
  width:Dimensions.get('window').width * 0.3,
  alignSelf:'flex-end',
},

bannerButtonText: 
{
  color: '#ffffffff',
  fontSize: adjust(14),
  // fontSize: Math.round(width * 0.036),
  fontFamily:'Poppins-Regular',
},

  bottomtagline:
  {
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    gap:8,
  }, 
  tagline:
  {
fontFamily: 'Poppins-Regular',
  },
   indianflag:
   {
    width:24,
    height:16,
    borderRadius:2,
   }, 
cardcontent:
{
  fontFamily: 'Poppins-Medium',
  paddingHorizontal:20,
  paddingTop:20,
  paddingBottom:15,
},    
cardtext:
{
    fontFamily: 'Poppins-Regular',
    marginBottom:10,
},
sideheading:
{
    fontFamily: 'Poppins-Bold',
    color:'#000',
    fontSize:17,
    marginBottom:10,
    justifyContent:'flex-start',
    alignItems:'flex-start',
    width:'100%',
},
adheading:
{
    fontFamily: 'Poppins-Bold',
    color:'#0B1739',
    fontSize:20,
    marginBottom:10,
    justifyContent:'flex-start',
    alignItems:'flex-start',
    width:'100%',
},
adtagline:
{
    fontFamily: 'Poppins-Medium',
    color:'#636363ff',
    fontSize:13,
    marginBottom:10,
    justifyContent:'flex-start',
    alignItems:'flex-start',
    width:'100%',
    marginTop:-10,
},
card2:
{
  backgroundColor: '#fff',
  elevation: 2,
  borderRadius: 15, 
  justifyContent:'center',
  alignItems:'center',
  shadowOpacity: 0.25,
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

  safeArea:{
    flex:1,
  },
  scrollContent: {
    padding: 0,
    paddingBottom: 100,
  },

  container: {
    flex: 1,
    marginTop:15,
    paddingBottom: 10,
    paddingTop: 0,
    paddingHorizontal: 20,
    justifyContent:'center',
    alignItems:'center',
  },

  inviteMessageInputBlock:{

  },
  inviteMessageBlock:{
borderWidth:1,
borderColor:'#B695B3',
borderRadius:10,
overflow:'hidden',
marginTop:20,
backgroundColor:'#FCFCFC',
  },

  inviteMessageInput:{
    fontFamily: 'Poppins-Medium', color:'#000', fontSize:13,
    padding:18,
    height: 120,
    textAlignVertical: 'top',
    backgroundColor:'#FDF5FF',
  },

  disabledInput: {
    fontFamily: 'Poppins-Medium', color:'#000', fontSize:13,
    padding:18,
    backgroundColor: '#fff',
    cursor: 'pointer',
  },

  copyLinkBlock:{
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
  },
  
  iMBottomBlock:{
    backgroundColor:'#380148',
    padding:18,
  },

  imBottomText:{
    fontFamily: 'Poppins-Regular', color:'#A8D0FF', fontSize:13, 
    borderBottomWidth:1,
    borderBottomColor:'#A8D0FF',
    marginBottom:20,

  },

  shareIcon:{
    width:20,
    height:20,
    marginRight:4,
  },

  copyIcon:{
    width:16,
    height:16,
    marginRight:4,
  },

  primaryBtnText:{
    fontFamily: 'Poppins-Medium', color:'#fff', fontSize:13, 
    textAlign:'right',
  },

  primaryTextBtn:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    marginTop:10,
  },

  editIcon:{
    width:18,
    height:18,
    marginRight:4,
  },
  editBlock:{
    marginTop:0,
    marginBottom:10,
    alignItems:'flex-end',
    justifyContent:'flex-end',
    width:'100%',
  },

  footerInviteBlock:
  {
    backgroundColor: '#fff',
    padding: 15,
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    width:'100%',
  },

  primaryOutlineBtnFooter:{
    borderRadius:10,
    borderWidth:1,
    backgroundColor:'#fff',
    borderColor:'#EF5350',
    paddingHorizontal:15,
    paddingVertical:7,
    color:'#EF5350',
    fontSize:14,
    width:'45%',

  },

  primaryBtnFooter:{
    backgroundColor:'#EF5350',
    fontSize:14,
    paddingVertical:6,
    width:'45%',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    borderRadius:10,
  },



})