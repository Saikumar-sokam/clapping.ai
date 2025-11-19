import { StyleSheet, View,ScrollView,Image,TouchableOpacity, Dimensions } from 'react-native'
import React, { useState } from 'react'
import { RadioButton, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { adjust } from '../utils/common';
import { useNavigation } from '@react-navigation/native';
const PrivacyVisibility = () => {
  const [value, setValue] = React.useState('');
  const navigation = useNavigation();
  return (
<SafeAreaView>
<View style={styles.screenheader}>
 <TouchableOpacity onPress={() => navigation.goBack()}>
  <Image source={require('../../assets/images/backarrow.png')} style={styles.backicon}/>
  </TouchableOpacity>
       <Text style={styles.pagename}>Priavcy & Visibility</Text> 
</View>

    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.container}>
          {/* <Text style={{ fontFamily: 'Poppins-Bold', color:'#000', fontSize:16, marginBottom:15}}>Profile Visibilty</Text> */}
         
          <View style={styles.emailDigestImgBlock}>
              <Image style={styles.eDImg} source={require('../../assets/images/privacyvisibility-img.png')}/>
          </View>

          <Text style={{fontFamily: 'Poppins-Regular', color:'#000', fontSize:13, marginTop:15}}>
          Pick how often we email you a roundup of your
          new claps.
            </Text>

<View style={{marginTop:10}}>
    <RadioButton.Group onValueChange={newValue => setValue(newValue)} value={value}>
      <View style={styles.radioContBlock}>
      <View style={{ transform: [{ scale: 1.2 }] }}>
        <RadioButton value="yes" color="#EF5350"  uncheckedColor="#EF5350" />
      </View>
        <Text style={styles.radioText}>Public ( anyone with your link can see your
          profile and claps )</Text>
      </View>
      <View style={styles.radioContBlock}> 
      <View style={{ transform: [{ scale: 1.2 }] }}>      
        <RadioButton value="no" color="#EF5350"  uncheckedColor="#EF5350"/>
        </View>
        <Text style={styles.radioText}>Private ( Only people you follow or who
          follow you can see your profile and claps )</Text>
      </View>
    </RadioButton.Group>
    </View>

          <Text style={{fontFamily: 'Poppins-Regular', color:'#BCBCBC', fontSize:11, marginTop:35}}>
          Control who can view your profile and clap cards.
            </Text>

      </View>
    </ScrollView>
    </SafeAreaView>
  )
}

export default PrivacyVisibility

const styles = StyleSheet.create({
  scrollContent: {
    padding: 0,
    paddingBottom: 100,
  },

  container: 
  {
    flex: 1,
    marginTop:20,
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
    marginBottom:10,
    flexDirection:'row',
    alignItems:'flex-start',
    justifyContent:'flex-start',
  },

  radioText:{
    fontFamily: 'Poppins-Regular',
    color:'#000',
    fontSize:13,
    marginLeft:3,
    width:'95%',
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