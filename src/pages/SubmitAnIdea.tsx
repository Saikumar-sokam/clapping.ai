import { StyleSheet, Text, View,ScrollView,Image,TouchableOpacity, Dimensions } from 'react-native'
import React from 'react'
import { Card } from 'react-native-paper';

const SubmitAnIdea = () => {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
    <View style={styles.container}>
        <Text style={{ fontFamily: 'Poppins-Bold', color:'#000', fontSize:16, marginBottom:15 }}>Send your ideas to</Text>
        <Card style={styles.inAppCard}>
       <View style={styles.inAppNotifiImgBlock}>
            <Image style={styles.inAppNotifiImg} source={require('../../assets/images/submit-idea-img.png')}/>
        </View>
          <View style={styles.cardCont}>
           <TouchableOpacity style={styles.primaryBtn}>
            <Text style={styles.primaryBtnText}>Satya@clapping.me</Text>
            <Image source={require('../../assets/images/clappingbtn-icon.png')} style={{width:30, height:30}}/>
           </TouchableOpacity>
          
          </View>

          </Card>
 </View>
  </ScrollView>
  )
}

export default SubmitAnIdea

const styles = StyleSheet.create({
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


  cardCont:{ 
    paddingHorizontal:15,
    paddingVertical:25,
  },

  primaryBtn:{
    backgroundColor:'#EF5350',
    padding:10,
    borderRadius:40,
    width:'100%',
    height:40,
    alignItems:'center',
    justifyContent:'center',
    flexDirection:'row',
    color:'#fff', 
  },
  primaryBtnText:{
    fontFamily: 'Poppins-SemiBold', color:'#fff', fontSize:13, marginRight:10
  },

})