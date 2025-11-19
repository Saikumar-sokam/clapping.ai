import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { SafeAreaView } from 'react-native-safe-area-context';

type Item = {
  id: number;
  title: string;
  price: number;
  quantity: number;
};

const Cardslist: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  // Manage items in state
  const [items, setItems] = useState<Item[]>([
    { id: 1, title: 'Your debugging saved the day.', price: 150, quantity: 1 },
    { id: 2, title: 'Great teamwork on the project!', price: 150, quantity: 1 },
  ]);

  // Increment quantity
  const handleIncrement = (id: number) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Decrement quantity
  const handleDecrement = (id: number) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // Delete item
  const handleRemove = (id: number) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  // Total price
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <SafeAreaView style={styles.safeAreaView}>
      {/* Top Header */}
      <View style={styles.topnavbar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('../../assets/images/backarrow.png')}
            style={styles.backarrow}
          />
        </TouchableOpacity>
        <Text style={styles.headertitle}>Cards List</Text>
      </View>

      {/* Items List */}
      <ScrollView contentContainerStyle={styles.scrollcontent}>
        <View style={styles.container}>
          {items.map(item => (
            <View style={styles.Listitem} key={item.id}>
              <Image
                source={require('../../assets/images/cardlist.png')}
                style={styles.image}
              />

              <View style={styles.detailsContainer}>
                <View style={styles.rowText}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.price}>
                    ₹ {(item.price * item.quantity).toFixed(2)}
                  </Text>
                </View>

                <View style={styles.actions}>
                  {/* Delete Button */}
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleRemove(item.id)}>
                    <Image
                      source={require('../../assets/images/trash.png')}
                      style={styles.deleteIcon}
                    />
                  </TouchableOpacity>

                  {/* Quantity Controls */}
                  <View style={styles.quantityContainer}>
                    <TouchableOpacity onPress={() => handleDecrement(item.id)}>
                      <Text style={styles.qtyBtn}>-</Text>
                    </TouchableOpacity>

                    <Text style={styles.qtyText}>{item.quantity}</Text>

                    <TouchableOpacity onPress={() => handleIncrement(item.id)}>
                      <Text style={styles.qtyBtn}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          ))}

          {items.length === 0 && (
            <Text style={{ textAlign: 'center', marginTop: 50, fontSize: 16 }}>
              No items in the list.
            </Text>
          )}
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer1}>
        <View style={styles.footerview}>
          <Text style={styles.listview}>
            Selected Items ({items.length})
          </Text>
          <Text style={styles.price}>Total : ₹ {totalPrice.toFixed(2)}</Text>
        </View>
        <TouchableOpacity onPress={()=> navigation.navigate('Checkout')}>
        <Button style={styles.checkoutbutton}>
          <Text style={styles.buttonlabel}>Proceed</Text>
        </Button>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Cardslist;

const styles = StyleSheet.create({


listview:
{
  fontSize:16,
  fontWeight:'bold',
},

buttonlabel:
{
  color:'#fff',
  fontSize:14,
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

footerview:
{
  
  alignItems:'center',
  flexDirection:'row',
  justifyContent:'space-between',
  margin:20,
  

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
     flex:1,
backgroundColor:'#FFFDF7',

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
    fontSize: 16,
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
    backgroundColor: '#FFFDF7',
    borderBottomWidth: 1,
    borderBottomColor: '#DCDCDC',
    marginTop: 0,
    marginBottom:16,
    width: '100%',
    paddingBottom: 10,
  },

});
