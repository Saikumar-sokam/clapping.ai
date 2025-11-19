import React, { useState, useRef } from 'react';
import {
  View, Text,
  TouchableOpacity,
  Alert,
  Image,
  StyleSheet,
  ImageBackground,
} from 'react-native';
import { Button, PaperProvider, TextInput as PaperTextInput } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { ScrollView } from 'react-native';
import SafeArea from 'react-native-safe-area';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RadioButton } from 'react-native-paper';

type CheckoutProps = {
  title: string;
  price: number;
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
};


const Checkout: React.FC<CheckoutProps> = ({ title, price, quantity, onIncrement, onDecrement, onRemove }) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [value, setValue] = React.useState('yes');
  // const [selectedAddress, setSelectedAddress] = useState('address1');
  const [selectedPayment, setSelectedPayment] = useState('card1');
  return (
    <SafeAreaView style={styles.safeAreaView}>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <View style={styles.topnavbar}>
          <Image source={require('../../assets/images/backarrow.png')} style={styles.backarrow} />
          <Text style={styles.headertitle}>Checkout</Text>
        </View>
      </TouchableOpacity>

   <ScrollView contentContainerStyle={styles.scrollcontent} style={styles.scrollView}>
   
 <View style={styles.container}>
    <Text style={styles.listtitle}> Deliver to </Text>
<RadioButton.Group onValueChange={(newValue) => setValue(newValue)} value={value}>
            {/* First Option */}
            <View style={styles.Listitem}>
              <View style={styles.detailsContainer}>
                <View style={styles.radioContBlock}>
                  <RadioButton value="address1" color="#EF5350" uncheckedColor="#EF5350" />
                </View>
                <View style={styles.contactdetails}>
                <Text style={styles.title}>Home</Text>
                <Text style={styles.phone}>+91 99901 69891</Text>
                <Text style={styles.address}>H.No : 123, Laxmi Nagar, Secunderabad, 500506</Text>
              </View>
              <TouchableOpacity style={styles.editbutton1} onPress={()=> console.log('editpage')}>
                <Image source={require('../../assets/images/editicon.png')} style={styles.editbutton}/>
              </TouchableOpacity>
              </View>
            </View>

{/* Second option */}
<View style={styles.Listitem}>
              <View style={styles.detailsContainer}>
                <View style={styles.radioContBlock}>
                  <RadioButton value="address2" color="#EF5350" uncheckedColor="#EF5350" />
                </View>
                <View style={styles.contactdetails}>
                <Text style={styles.title}>Office</Text>
                <Text style={styles.addaddress}>+ Add Address</Text>
              </View>
              <TouchableOpacity style={styles.editbutton1} onPress={()=> console.log('editpage')}>
                <Image source={require('../../assets/images/editicon.png')} style={styles.editbutton}/>
              </TouchableOpacity>
              </View>
            </View>
</RadioButton.Group>
</View>

{/* Payment Method */}
<View style={styles.container}>
  <Text style={styles.listtitle}> Payment Method </Text>
</View>

<RadioButton.Group onValueChange={(newValue) => setSelectedPayment(newValue)} value={selectedPayment}>
<TouchableOpacity onPress={()=> setSelectedPayment('card1')} activeOpacity={0.9}>
<View style={styles.paymentdetails}>
                <View style={styles.carddetails}>
                  <Image source={require('../../assets/images/creditcard.png')} style={styles.cardimage}/>
                <Text style={styles.title}>Credit Card</Text>
                <View style={styles.radioContBlock}>
                  <RadioButton value="card1" color="#EF5350" uncheckedColor="#EF5350" />
                </View>
              </View>
          </View>
</TouchableOpacity>

<TouchableOpacity onPress={()=> setSelectedPayment('card2')} activeOpacity={0.9}>
<View style={styles.paymentdetails}>
                <View style={styles.carddetails}>
                  <Image source={require('../../assets/images/debitcard.png')} style={styles.cardimage}/>
                <Text style={styles.title}>Debit Card</Text>
                <View style={styles.radioContBlock}>
                  <RadioButton value="card2" color="#EF5350" uncheckedColor="#EF5350" />
                </View>
              </View>
          </View>   
</TouchableOpacity>

<TouchableOpacity onPress={()=> setSelectedPayment('card3')} activeOpacity={0.9}>
<View style={styles.paymentdetails}>
                <View style={styles.carddetails}>
                  <Image source={require('../../assets/images/gpay.png')} style={styles.cardimage}/>
                <Text style={styles.title}>Google Pay</Text>
                <View style={styles.radioContBlock}>
                  <RadioButton value="card3" color="#EF5350" uncheckedColor="#EF5350" />
                </View>
              </View>
          </View>  
          </TouchableOpacity>                  
</RadioButton.Group>
      
          

    </ScrollView>
{/* Fixed Footer  */}
<View style={styles.footer1}>
    <View style={styles.footersubtotal}>
      <Text style={styles.listview}>Sub Total</Text>
      <Text style={styles.price}> ₹ {Number(price || 0).toFixed(2)}</Text>
   </View>
    <View style={styles.footerdeliverycharges}>
      <Text style={styles.listview}>Delivery Charges</Text>
      <Text style={styles.price}> ₹ {Number(price || 0).toFixed(2)}</Text>
   </View>
    <View style={styles.footertotal}>
      <Text style={styles.listview1}>Total</Text>
      <Text style={styles.price}> ₹ {Number(price || 0).toFixed(2)}</Text>
   </View>
<Button style={styles.checkoutbutton}>
  <Text style={styles.buttonlabel}>Checkout</Text> 
</Button>
</View>
  </SafeAreaView>
  
);

};
export default Checkout;
const styles = StyleSheet.create({

paymentdetails:
{
  marginBottom:12,
  backgroundColor:'#fff',
  elevation:3,
  shadowOpacity:0.15,
  shadowColor:'#CFCFCF',
  marginHorizontal:10,
  borderRadius:10,
  height:60,
  justifyContent:'center',
},
radioContBlock:
{
  marginLeft:1,
},

cardimage:
{
  height:25,
  width:40,
  marginRight:9,

},

carddetails:
{
 alignItems:'center',
  flexDirection:'row',
  justifyContent:'space-between',
  width:'80%',
  marginHorizontal:25,
  marginBottom:0,
},

addaddress:
{
color:'#EF5350',
fontFamily:'Poppins-Medium',
fontSize:17,
},

contactdetails:
{
width:'85%',
},

address:
{
  fontSize:15,
  fontFamily:'Poppins-Regular',
  
},
phone:
{
  fontSize:15,
  fontFamily:'Poppins-Bold',
},
editbutton:
{
height:20,
width:20,
},
editbutton1:
{
  marginBottom:70,
  marginRight:90,
},

listtitle:
{
fontSize:16,
fontFamily:'Poppins-Bold',
marginBottom:10,
},
radiobuttoncontainer:
{
  width:'60%',
  marginLeft:40,
},

listview:
{
  fontSize:15,
  fontFamily:'Poppins-Medium',
},
listview1:
{
  fontSize:15,
  fontFamily:'Poppins-Bold',
},


buttonlabel:
{
  color:'#fff',
  fontSize:18,
  fontFamily:'Poppins-Medium',
},

checkoutbutton:
{
  backgroundColor:'#EF5350',
  height:60,
  borderRadius:10,
  marginHorizontal:15,
  marginVertical:15,
  alignContent:'center',
  justifyContent:'center',
  fontSize:25,
},
footersubtotal:
{
  alignItems:'center',
  flexDirection:'row',
  justifyContent:'space-between',
  marginHorizontal:15,
  margin:8,
},
footerdeliverycharges:
{
     alignItems:'center',
  flexDirection:'row',
  justifyContent:'space-between',
  marginHorizontal:15,
  margin:8,
},
footertotal:
{
     alignItems:'center',
  flexDirection:'row',
  justifyContent:'space-between',
  marginHorizontal:15,
  margin:8,
  fontFamily:'Poppins-Regular',
},

footerview:
{
  alignItems:'center',
  flexDirection:'row',
  justifyContent:'space-between',
  marginHorizontal:15,
  margin:8,
},
footer1:
{
  backgroundColor: '#fff',
  elevation:10,
},

  safeAreaView:{
flex:1,
backgroundColor:'#FFFDF7',
  },

  scrollView:{
    flex:1,
backgroundColor:'#FFFDF7',
  },

   scrollcontent:
  {
  

  },

  countTextLable: {
    fontSize: 16,
    fontWeight: 'bold',
  },
topnavbar:
{
  flexDirection:'row',
  justifyContent:'center',
  alignItems:'center',
  marginBottom:15,
  backgroundColor:'#fff',
  height:60,
  elevation: 4, 
  
},
  checkout: {},
  bottomcard: {},
  countnumber: {},
  rowText: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#fff',
    marginBottom: 16,
    borderRadius: 20,
  },
  heading: {
    fontSize: 35,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 40,
  },
  buttonRow: {
    width: '49%',
    padding: 15,
    alignItems: 'center',
  }, background: {
    flex: 1,

    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
  },
  containerbutton: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 20,
    fontFamily: 'poppins-bold',
    marginBottom: 40,
  },
  backarrow: {
    width: 24,
    height: 17,
    marginRight: 20,
    marginLeft:10,
    // overflow property removed to avoid type conflict with ImageStyle
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 80,
    padding: 16,
    backgroundColor: '#fff',
    elevation: 5,
    width: '100%',

  },
  containerinput:
  {
    padding: 20,
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
  },
  headertitle:
  {
    fontFamily: 'Poppins-Bold',
    fontSize: 15,
    marginRight: 190,
    textAlign: 'left',
    alignItems:'center',
    flex:1,
  },

  card:
  {
    backgroundColor: '#FFF5E5',
    borderRadius: 16,
    padding: 20,
    margin: 20,
    width: '90%',
    elevation: 4,
    overflow: 'hidden',
  },
  editIcon: {
    alignSelf: 'flex-end',
  },
  title: {
    fontSize: 15,
   fontFamily:'Poppins-SemiBold',
    color: '#222',
    textAlign: 'left',
    marginRight: 10,
    width: '80%',

  },

  outline:
  {
    width: 10, // or any smaller value
    height: 10,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 100, // or any appropriate positioning 

  },

  image: {
    width: 50,
    height: 80,
    borderBottomWidth: 10,
    borderRadius: 8,
    marginRight: 12,
  },
  detailsContainer: {
    flex: 1,
    marginRight: 10,
    flexDirection:'row',
    alignItems:'center',
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  deleteButton: {
    backgroundColor: '#ffe5e5',
    padding: 10,
    borderRadius: 10,
    width: 80,
    alignItems: 'center',
  },
  deleteIcon: {
    width: 18,
    height: 20,
    tintColor: '#f44336',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eee',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 10,
  },
  qtyBtn: {
    fontSize: 23,
    fontWeight: 'bold',
    marginHorizontal: 4,
    color: '#444',
    width: 20,
  },
  qtyText: {
    fontSize: 23,
    fontWeight: 'bold',
    marginHorizontal: 4,
  },
  price: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222',
  },

  container:
  {
    flex: 1,
    paddingHorizontal: 10,
    backgroundColor:'#FFFDF7',
    height:'100%',

  },
  Listitem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    marginTop: 0,
    marginBottom:16,
    width: '100%',
    paddingBottom: 10,
    elevation:10,
    padding:15,
    borderRadius:15,
    shadowColor:'#B6B6B6',
    },

});
