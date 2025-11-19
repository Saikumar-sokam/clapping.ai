import { StyleSheet, Text, View,ScrollView,Image,TouchableOpacity } from 'react-native'
import React from 'react'
import { adjust } from '../utils/common';
import { useNavigation } from '@react-navigation/native';
import { Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Verification = () => {
  const navigation = useNavigation();
return (
<SafeAreaView>
  <View style={styles.screenheader}>
 <TouchableOpacity onPress={() => navigation.goBack()}>
  <Image source={require('../../assets/images/backarrow.png')} style={styles.backicon}/>
  </TouchableOpacity>
       <Text style={styles.pagename}>Verification</Text> 
</View>

<ScrollView contentContainerStyle={styles.scrollContent}>

<View style={styles.container}>
          <Text style={{ fontFamily: 'Poppins-Bold', color:'#000', fontSize:16,}}>My Identity</Text>
          <Text style={{ fontFamily: 'Poppins-Regular', color:'#000', fontSize:14, paddingTop:10, }}>Your account isn't verified yet. Verifying it
          makes your claps more authenitc.</Text>
          <Image source={require('../../assets/images/myidentity-img.png')} style={styles.notifiImg} />
          <TouchableOpacity style={styles.primaryBtn}><Text style={{ fontFamily: 'Poppins-Medium', color:'#fff', textAlign:'center',}}>Verify Now</Text></TouchableOpacity> 
      </View>
    </ScrollView>
    </SafeAreaView>
  )
}

export default Verification

const styles = StyleSheet.create({
  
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
  scrollContent: {
    padding: 0,
    paddingBottom: 100,
  },

  container: {
    flex: 1,
    marginTop:50,
    paddingBottom: 10,
    paddingTop: 0,
    paddingHorizontal: 20,
  },

  notifiImg:{
    width:200,
    height:250,
    resizeMode:'contain',
    margin:'auto',
    marginVertical:20,
  },
  primaryBtn:{
    backgroundColor:'#EF5350',
    fontSize:14,
    borderRadius:6,
    paddingVertical:10,
    width:'100%',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  }
})