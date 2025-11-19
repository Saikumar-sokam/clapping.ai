import { StyleSheet, View,ScrollView,Image,TouchableOpacity, Dimensions } from 'react-native'
import React, { useState } from 'react'
import { RadioButton, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { adjust } from '../utils/common';

const CalendarNudge = () => {
  const [value, setValue] = React.useState('');
  const navigation = useNavigation();
  return (

<SafeAreaView>
    <View style={styles.screenheader}>
 <TouchableOpacity onPress={() => navigation.goBack()}>
  <Image source={require('../../assets/images/backarrow.png')} style={styles.backicon}/>
  </TouchableOpacity>
       <Text style={styles.pagename}>Select Any Reminder</Text> 
</View>
    <ScrollView contentContainerStyle={styles.scrollContent}>
    <View style={styles.container}>
        <View style={styles.emailDigestImgBlock}>
            <Image style={styles.eDImg} source={require('../../assets/images/calendarnudge-img.png')}/>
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
          <Text style={styles.radioText}>Remind me daily if I haven't clapped</Text>
      </View>

      <View style={styles.radioContBlock}> 
           <View style={{ transform: [{ scale: 1.2 }] }}>      
            <RadioButton value="no" color="#EF5350"  uncheckedColor="#EF5350"/>
            </View>
            <Text style={styles.radioText}>Remind me weekly if I haven't sent any</Text>
      </View>

      <View style={styles.radioContBlock}> 
           <View style={{ transform: [{ scale: 1.2 }] }}>      
            <RadioButton value="no" color="#EF5350"  uncheckedColor="#EF5350"/>
            </View>
            <Text style={styles.radioText}>Biweekly reminder if no claps</Text>
      </View>

    </RadioButton.Group>
    </View>

         

    </View>
  </ScrollView>
  </SafeAreaView>
  )
}

export default CalendarNudge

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