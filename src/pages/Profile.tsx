import { Image, ScrollView, StyleSheet, TouchableOpacity, View, TextInput, ImageBackground, Dimensions, } from 'react-native'
import React from 'react'
import { Text, } from 'react-native-paper';
import { adjust } from '../utils/common';
import { useNavigation } from '@react-navigation/native';
const { width, height } = Dimensions.get('window');
// import AppFooter from '../components/AppFooter';
const Profile = () => {
  const navigation = useNavigation();
  return (

    <View style={styles.mainContainer}>
          <ImageBackground
    source={require('../../assets/images/bg-image2.jpg')} 
    style={styles.imgBackground}
    resizeMode='cover'>
         </ImageBackground>
<View style={styles.screenheader}>
 <TouchableOpacity onPress={() => navigation.goBack()}>
  <Image source={require('../../assets/images/backarrow.png')} style={styles.backicon}/>
  </TouchableOpacity>
       <Text style={styles.pagename}>Name & Account</Text> 
</View>
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.container}>
        <View style={styles.profileCont}>
 {/* Profile content top          */}
<View style={styles.topprofile}>
<View style={styles.profileRelative}>
  <View style={styles.profileRounded}>
       <Image source={require('../../assets/images/userimage1.png')} style={styles.profileImg} />
  </View>
  <TouchableOpacity style={styles.editProfileBt}> <Image source={require('../../assets/images/edit-icon.png')} style={{width:18, height:18,}}/></TouchableOpacity>
</View>
<View style={styles.shoutoutsBlock}>
<View>
      <View style={styles.row}>
      <Image source={require('../../assets/images/reclap.png')} style={{width:20, height:20,}} />
        <Text style={{fontFamily: 'Poppins-Bold',  color:'#000',}}>456</Text>
      </View>
        <Text style={{fontFamily: 'Poppins-Regular',fontSize:11,  color:'#333333',}}>Shoutouts Given</Text>
</View>
    <View style={styles.button}>
      <TouchableOpacity style={styles.primaryRoundedFillBtn}><Text style={{fontFamily: 'Poppins-Medium', color:'#fff', textAlign:'center',}}>Follow</Text></TouchableOpacity>
    </View>
</View>
</View>

<View style={styles.buttons}>
<View style={styles.buttonrow}>
      <TouchableOpacity style={styles.connectorroundbutton}>
        <Image source={require('../../assets/images/connector.png')} style={styles.connectorimage}></Image>
         <Text style={styles.buttonrowfonts}> Connector</Text>
          </TouchableOpacity>
    </View>
<View style={styles.buttonrow}>
      <TouchableOpacity style={styles.connectorroundbutton}>
        <Image source={require('../../assets/images/ripple.png')} style={styles.connectorimage}/>
        <Text style={styles.buttonrowfonts}>
          Ripple</Text>
          </TouchableOpacity>
    </View>
</View>

<View style={styles.detailsBlock}>
    <View style={styles.formRow}>
      <Text style={styles.labelForm} >Name</Text>
      <Text style={styles.formInput}>Tanya Kapoor Singh</Text>
   </View>

   <View style={styles.formRow}>
      <Text style={styles.labelForm}>Email</Text>

          <View style={styles.editInputRow}>
             <TextInput style={styles.formInput}
              keyboardType="default"                  
              placeholder="Enter Email"
                placeholderTextColor="#000"
                value='tanyakapoorsingh@gmail.com'
              />
                 <TouchableOpacity><Image source={require('../../assets/images/edit-icon.png')} style={{width:18, height:18,}} /></TouchableOpacity>
          </View>
   </View>
   <View style={styles.formRow}>
      <Text style={styles.labelForm}>Designation</Text>

          <View style={styles.editInputRow}>
             <TextInput style={styles.formInput}
              keyboardType="default"                  
              placeholder="Enter Email"
                placeholderTextColor="#000"
                value='Sr.Manager'
              />
                 <TouchableOpacity><Image source={require('../../assets/images/edit-icon.png')} style={{width:18, height:18,}} /></TouchableOpacity>
          </View>
   </View>


   <View style={styles.formRow}>
      <Text style={styles.labelForm}>Company Name</Text>

          <View style={styles.editInputRow}>
             <TextInput style={styles.formInput}
              keyboardType="default"                  
              placeholder="Enter Email"
                placeholderTextColor="#000"
                value='Microsoft'
              />
                 <TouchableOpacity><Image source={require('../../assets/images/edit-icon.png')} style={{width:18, height:18,}} /></TouchableOpacity>
          </View>
   </View>

   
   <View style={styles.formRow}>
      <Text style={styles.labelForm}>Country & Place</Text>

          <View style={styles.editInputRow}>
             <TextInput style={styles.formInput}
              keyboardType="default"                  
              placeholder="Enter Email"
                placeholderTextColor="#000"
                value='India, Hyderabad'
              />
                 <TouchableOpacity><Image source={require('../../assets/images/edit-icon.png')} style={{width:18, height:18,}} /></TouchableOpacity>
          </View>
   </View>

   <View style={styles.formRow}>
      <Text style={styles.labelForm}>My ID</Text>

          <View style={styles.editInputRow}>
             <TextInput style={styles.formInput}
              keyboardType="default"                  
              placeholder="Enter Email"
                placeholderTextColor="#000"
                value='Clapping.me/Tanyakapoor'
              />
                 <TouchableOpacity><Image source={require('../../assets/images/edit-icon.png')} style={{width:18, height:18,}} /></TouchableOpacity>
          </View>
   </View>

   <View style={styles.formRow}>
      <Text style={styles.labelForm}>Logout</Text>

   </View>

</View>

       
        </View>
      </View>
    </ScrollView>
 
    {/* <AppFooter/> */}
  </View>
  )
}

export default Profile

const styles = StyleSheet.create({
connectorimage:
{
  height:20,
  width:30,
  
  resizeMode:'contain',
},
buttonrow:
{
  flexDirection:'row',
  marginTop:18,
  alignItems:'center',
},
shoutoutcolumnview:
{
   flexDirection:'column',
   alignItems:'center',
   justifyContent:'center',
},
buttons:
{
  flexDirection:'row',
  alignItems:'center',
  justifyContent:'space-around',
  gap:10,
},

// column:
// {
//   flexDirection:'column',
// },
button:
{
  marginTop:10,
},
topprofile:
{
  flexDirection:'row',
  alignItems:'center',
  justifyContent:'center',
  marginRight:30,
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
  mainContainer: {
    backgroundColor: '#fff',
    flex: 1,

  },
pagename:
{
  fontFamily:'Poppins-Bold',
  fontSize:adjust(16),

},
  imgBackground:
  {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      height: '100%',
      opacity:0.4,
      position:'absolute',
      
  },

  scrollContent: {
    padding: 0,
    paddingBottom: 100,
  },

  container: {
    flex: 1,
    paddingBottom: 10,
    paddingTop: 0,
    paddingHorizontal: 15,
  },

  //--
  profileCont:
  {
    padding: 0,
    marginTop:20,
    marginBottom: 10,
    borderRadius: 30,
  },
  row: {
    flexDirection: 'row',
    gap:5,
  },

  profileRelative:{
    position:'relative',
    width:130,
    height:130,
    margin:'auto',

  },

  profileRounded:{
    width:130,
    height:130,
    backgroundColor:'#4EC9DC',
    borderRadius:100,
    overflow:'hidden',
    paddingTop:5,
  },
  profileImg:{
    width:130,
    height:130,  
    resizeMode:'cover',
  },

  editProfileBt:{
    position:'absolute',
    bottom:0,
    right:0,
    backgroundColor:'#FFDDDC',
    padding:6,
    borderRadius:6,
  },


  rowFollowersbt:{
    marginTop:30,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },

  primaryOutlineBtn:{
    borderRadius:30,
    borderWidth:1,
    backgroundColor:'#fff',
    borderColor:'#EF5350',
    paddingHorizontal:15,
    paddingVertical:7,
    color:'#EF5350',
    fontSize:14,
    flexDirection:'row',
    gap:5,
    width:'45%',
  },
connectorroundbutton:
{
  flexDirection:'row',
  backgroundColor: '#D4D4D4',
  borderRadius: 25,
  paddingVertical: 10,
  paddingHorizontal: 20,
  alignItems: 'center',
  justifyContent: 'center',
  gap:10,
},
buttonrowfonts:
{
  fontFamily:'Poppins-Bold',
  
  textAlign:'center',
},

  primaryRoundedFillBtn:
  {
    borderRadius:30,
    borderWidth:1,
    backgroundColor:'#EF5350',
    borderColor:'#EF5350',
    paddingHorizontal:50,
    paddingVertical:7,
    color:'#fff',
    fontSize:14,
    width:'auto',
    textAlign:'center',
  },

  shoutoutsBlock:
  {
    flexDirection:'column',
    justifyContent:'space-between',
    marginTop:0,
  },

  borderMiddle:{
    borderWidth:0.2,
    borderColor:'#A6A6A6',
  },


//---
detailsBlock:{
  marginTop:30,
},

  formRow:{
    flexDirection:'row', 
    justifyContent:'space-between',
    alignItems:'center',
    borderBottomWidth:1,
    borderBottomColor:'#707070', 
    paddingVertical:15,  
  },

  editInputRow:{
    flexDirection:'row',
    alignItems:'center',
  },

  formInput:{
  //  backgroundColor:'#ccc',
   fontSize:13,
   marginHorizontal:5,
   paddingHorizontal:10,
  },
  labelForm:{
    fontSize:12,
    fontFamily:'Poppins-Bold',
  }
})    