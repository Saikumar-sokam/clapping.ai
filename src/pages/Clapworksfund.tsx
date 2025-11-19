import { StyleSheet, View,ScrollView,Image,TouchableOpacity, Dimensions,SafeAreaView, TextInput } from 'react-native'
import React, { useState } from 'react'
import { RadioButton, Text } from 'react-native-paper';
import { adjust } from '../utils/common';
import { useNavigation } from '@react-navigation/native';

const { height, width } = Dimensions.get('window');



const Clapworksfund = () => {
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
       <Text style={styles.pagename}>Keep Us Clapping</Text> 
</View>

    <ScrollView contentContainerStyle={styles.scrollContent}>

<View style={styles.container}>
        <View style={styles.card2}>
<View style={styles.cardcontent}>
       <Text style={styles.sideheading}>Dear Community,</Text>
       
       <Text style={styles.cardtext}>
        In India, 90% of startups fail within the first five
years. Building a social media platform like this 
takes courage, significant funding, and support
because social media startups in India have
a success rate of Zero.
</Text>
<Text style={styles.cardtext}>
We don't want to raise prices to keep this
moving. So we created a simple sponsor tap
model.
</Text>
<Text style={styles.cardtext}>1. Tap the three buttons below, once a day.</Text>
<Text style={styles.cardtext}>2. Each tap gives us 50 paise (  0.50) from
sponsors.</Text>
<Text style={styles.cardtext}>Your small tap gives us big hope. It Keeps our
servers running and new features coming.
Please Lift us today and every day, it just takes
few seconds.</Text>
<Text style={styles.cardtext}>With gratitude,</Text>
<Text style={styles.foundersname}>Satyanarayana & Praddepkar</Text>
<Text style={styles.foundersdesignation}>Founders, Clapping.me</Text>

</View>
        </View>
<View style={styles.bottomtagline}>
    <Image source={require('../../assets/images/indianflag.png')} style={styles.indianflag}/>
    <Text style={styles.tagline}>Made in India for the world.</Text>
</View>

    </View>

    </ScrollView>
    
</SafeAreaView>


  )
}

export default Clapworksfund

const styles = StyleSheet.create({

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
foundersname:
{
    fontFamily: 'Poppins-Bold',
    fontSize:width * 0.04,
},    
foundersdesignation:
{
    fontFamily: 'Poppins-Regular',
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

card2:
{
  width: Dimensions.get('window').width * 0.94, 
  
  backgroundColor: '#fff',
  elevation: 2,
  borderRadius: 15, 
  marginBottom: 20,
  justifyContent:'center',
  alignItems:'center',
  paddingBottom: height * 0.012,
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