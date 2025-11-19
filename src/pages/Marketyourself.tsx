import { StyleSheet, Text, View,ScrollView,Image,TouchableOpacity } from 'react-native'
import React from 'react'


const Marketyourself = () => {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
<View style={styles.container}>

<View style={styles.card1}>
        {/* <View style={styles.header}>
        <Text style={styles.headername}>Event Name</Text>
      </View> */}

{/* Title */}
      <Text style={styles.content}>Hey team - if i've impressed you this week, give me a clap it just take 3 seconds.</Text>

       

       {/* Upload Area */}
      <View style={styles.uploadContainer1}>
        
        <View style={styles.qrcode}>
        <Image source={require('../../assets/images/qrcode.png')}
        style={{ width: 150, height: 150, marginBottom:10,  }}/>
        </View>
{/* Clapped By */}
      <Text style={styles.lable1}>Clapping.me/Satyanarayana raju</Text>
      <Text style={styles.lable2}>Clapping.me</Text>

</View>
  </View>

<View style={styles.buttons}>
<TouchableOpacity style={styles.secondarybtn}>
    <Image source={require('../../assets/images/downloadicon.png')}style={{height:20, width:20}}></Image>
<Text style={{color: '#EF5350',alignItems: 'center', fontFamily:'Poppins-Medium',}}>Download</Text>
</TouchableOpacity>

 <TouchableOpacity style={styles.secondarybtn}>
    <Image source={require('../../assets/images/shareicon.png')}style={{height:20, width:20}}></Image>
<Text style={{color: '#EF5350',alignItems: 'center', fontFamily:'Poppins-Medium',}}>Share</Text>
</TouchableOpacity>       
    </View>      
<TouchableOpacity style={styles.primaryBtn}><Text style={{ fontFamily: 'Poppins-Medium', color:'#fff', textAlign:'center',alignItems:'center',alignContent:'center',}}>Order this card</Text></TouchableOpacity> 
      </View>
    </ScrollView>
  )
}

export default Marketyourself

const styles = StyleSheet.create({
    buttons:
    {
        flexDirection:'row',
        width:'48%',
        justifyContent:'space-between',
        gap:10,
    },

    qrcode:
    {
alignItems:'center',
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
    fontSize:15,
    borderRadius:10,
    alignItems:'center',
    width:'100%',
    elevation: 5,
    shadowColor: '#000',
    height:60,
    justifyContent:'center',
    marginVertical:10,
  },
secondarybtn:
{
  backgroundColor:'#ffffffff',
  borderColor:'#EF5350',
  borderWidth:1,
    fontSize:15,
    borderRadius:10,
    alignItems:'center',
    width:'100%',
    elevation: 3,
    shadowColor: '#000',
    height:60,
    justifyContent:'center',
    marginVertical:10,  
    flexDirection:'row',
    gap:4,
},

    card1:
{
    backgroundColor: '#FFF5E5',
    borderRadius: 16,
    width:'auto',
    margin:8,
    elevation:4,
    overflow: 'hidden',
}, 
content: 
{
    fontSize: 16,
    fontFamily:'Poppins-Bold',
    color: '#222',
    textAlign: 'left',
    marginVertical: 10,
    marginLeft:14,
    marginTop:20,
  },
  lable1: {
    color: '#333',
    fontFamily:'Poppins-Regular',
    marginTop: 30,
    fontSize:14,
    textAlign:'center',
  },
lable2: {
    textAlign: 'center',
    fontSize: 25,
    color: '#333',
    fontFamily:'Poppins-Bold',
    marginVertical: 5,
    marginLeft:10,
  },
uploadContainer1: {
    marginTop: 20,
    marginBottom: 20,
  },
   header:
  {
    backgroundColor: '#323EB1',
    width: '100%',
    paddingVertical: 15,
    alignItems: 'flex-start',
    marginRight:10, 
  },
  headername:
  {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 19,
    marginLeft:15,
  },
  footerCompany: {
    color: '#fff',
    fontSize: 20,
    marginLeft:10,
    marginBottom:10,
  },

})