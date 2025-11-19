import { StyleSheet, View,ScrollView,Image,TouchableOpacity, Dimensions,SafeAreaView, TextInput, Alert,Button, Modal } from 'react-native'
import React, { useState } from 'react'
import { RadioButton, Text } from 'react-native-paper';
import { adjust } from '../utils/common';
import { useNavigation } from '@react-navigation/native';
// import { add } from 'react-native/types_generated/Libraries/Animated/AnimatedExports';


const { height, width } = Dimensions.get('window');
const options = [
  "I Grow Everyday",
  "I Share The Credit",
  "I Learn From Peers",
  "I Reduce Complexity",
  "I Improve The Process",
  "I Cheer Good Work",
  "I Stay Curious",
 "I Embrace Feedback",
 
];


const Affirmation = () => {
const [selected, setSelected] = useState<string[]>([]);

  const toggleSelection = (item: string) => {
    if (selected.includes(item)) {
      setSelected(selected.filter(i => i !== item));
    } else {
      if (selected.length >= 3) {
        Alert.alert("You can only select 3 options.");
        return;
      }
      setSelected([...selected, item]);
    }
  };

  // const [text, setText] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [inputs, setInputs] = useState([""]);
  const [checked, setChecked] = React.useState(false);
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
       <Text style={styles.pagename}>Choose Your Affirmation</Text> 
</View>

    <ScrollView contentContainerStyle={styles.scrollContent}>

<View style={styles.container}>

        <View style={styles.card2}>
<View style={styles.cardcontent}>
            <Image source={require('../../assets/images/Affirmationimage.png')} style={styles.Affirmationimage}/>

<Text style={styles.sideheading}>Choose three for three buttons</Text>
</View>
</View> 


<View style={{ padding: 14,  }}>
      {options.map((item, index) => (
        <TouchableOpacity 
          key={index} 
          style={styles.cardoptions} 
          onPress={() => toggleSelection(item)}
          activeOpacity={0.7}
        >
          {/* Custom checkbox */}
          <View style={[styles.checkbox, selected.includes(item) && styles.checkboxChecked]}>
            {selected.includes(item) && <Image 
    source={require('../../assets/images/tick.png')} 
    style={{ width: 14, height: 10, tintColor: '#fff' }} 
  />}
          </View>

          {/* Text */}
          <Text style={styles.cardtext}>{item}</Text>
        </TouchableOpacity>
      ))}
    </View>

<TouchableOpacity style={styles.addyourbutton} onPress={() => setModalVisible(true)}>
  <Text style={styles.addyourbuttontext}>Add Yours +</Text>
</TouchableOpacity>

{/* Modal */}
<Modal
  transparent={true}
  visible={modalVisible}
  animationType="slide"
  onRequestClose={() => setModalVisible(false)}
>
  <View style={styles.modalOverlay}>
    <View style={styles.modalContainer}>
        <TouchableOpacity onPress={() => setModalVisible(false)}>
        <Image
                source={require("../../assets/images/closeicon.png")}
                style={styles.closeicon}
              />
              </TouchableOpacity>
      <Text style={styles.modalTitle}>Type New Affirmation Here</Text>

      {/* Dynamic Inputs */}
      {inputs.map((input, index) => (
        <View key={index} style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Type here..."
            value={input}
            onChangeText={(text) => {
              const updated = [...inputs];
              updated[index] = text;
              setInputs(updated);
            }}
          />
          {/* Delete icon only for extra fields */}
          {index > 0 && (
            <TouchableOpacity
              style={styles.deleteIconWrapper}
              onPress={() => {
                const updated = inputs.filter((_, i) => i !== index);
                setInputs(updated);
              }}
            >
              <Image
                source={require("../../assets/images/deleteicon.png")}
                style={styles.deleteIcon}
              />
            </TouchableOpacity>
          )}
        </View>
      ))}

      {/* Add new input */}
      <TouchableOpacity style={styles.addfeature} onPress={() => setInputs([...inputs, ""])}>
        <Text style={styles.add}>Add +</Text>
      </TouchableOpacity>

      {/* Action buttons */}
      <View style={styles.modalButtons}>
        <TouchableOpacity 
          style={styles.modalcancelButton} 
          onPress={() => setModalVisible(false)}
        >
          <Text style={styles.modalcancelButtonText}>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.modalsaveButton} 
          onPress={() => {
            console.log("Added inputs:", inputs);
            setModalVisible(false);
          }}
        >
          <Text style={styles.modalsaveButtonText}>Save</Text>
        </TouchableOpacity>
      </View>
    </View>
  </View>
</Modal>




    </View>
      <View style={styles.bottombuttons}>
      <TouchableOpacity style={styles.cancelButton1} onPress={() => navigation.goBack()}>
  <Text style={styles.cancelButtonText}>Cancel</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.saveButton} onPress={() => navigation.goBack()}>
  <Text style={styles.saveButtonText}>Save</Text>
</TouchableOpacity>
</View>


</ScrollView>


</SafeAreaView>


  )
}

export default Affirmation

const styles = StyleSheet.create({
inputRow: {
  position: "relative",
  width: "100%",
  marginBottom: 10,
},
deleteIconWrapper: {
  position: "absolute",
  right: 10,
  top: "50%",
  transform: [{ translateY: -30 }, { translateX: 8 }],
},
    deleteIcon:
    {
width: 40,
  height: 40,
   },
   closeicon:
   {
     height:30,
     width:30,
     marginBottom:10,
     marginLeft:'auto',
     resizeMode:'contain',
     alignItems:'flex-start',
     
   },
   add:
    {
color: '#3FA171',
fontFamily: 'Poppins-SemiBold',
fontSize: adjust(15),
alignItems:'flex-end',
marginBottom:10,
    },
    addfeature:
    {
alignItems:'flex-end',

    },
    modalcancelButton:
    {
backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#EF5350',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  justifyContent: 'center',
    width:'45%',
    },
    modalsaveButton:
    {
  backgroundColor: '#EF5350',
  paddingVertical: 10,
  paddingHorizontal: 20,
  borderRadius: 8,
  alignItems: 'center',
  justifyContent: 'center',
  width:'45%',
    },
modalcancelButtonText:
{
    color: '#EF5350',
    fontFamily: 'Poppins-Medium',   
},
modalsaveButtonText:
{
    color: '#fff',
    fontFamily: 'Poppins-Medium',   
},
 modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
    fontFamily: 'Poppins-Regular',
    backgroundColor: '#ffffffff',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#EF5350',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  cancelButtonText: {
    color: '#EF5350',
    fontFamily: 'Poppins-Medium',
  },
  addButton: {
    backgroundColor: '#EF5350',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontFamily: 'Poppins-Medium',
  },   
addyourbutton:
{
    borderWidth: 1,
    borderColor: '#3FA171',
    paddingVertical: 10,
    paddingHorizontal: 20,
    width:'100%',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D5E9DA',
},
addyourbuttontext:
{
    color: '#3FA171',
    fontSize: adjust(15),
    fontFamily: 'Poppins-Medium',
},
bottombuttons:
{
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 50,
    paddingBottom: 20,
    gap:20,
},

cancelButton1: {
  backgroundColor: '#fff',
  borderWidth: 1,
  borderColor: '#EF5350',
  paddingVertical: 10,
  paddingHorizontal: 20,
  borderRadius: 8,
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 15,
    width:'55%',
},

// cancelButtonText: {
//   color: '#EF5350',
//   fontSize: 14,
//   fontFamily: 'Poppins-Medium',
// },

saveButton:
{
backgroundColor: '#EF5350',
  paddingVertical: 10,
  paddingHorizontal: 20,
  borderRadius: 8,
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 15,
    width:'55%',
},
saveButtonText:
{
color: '#ffffffff',
  fontSize: 14,
  fontFamily: 'Poppins-Medium',
},


containerbutton:
{
  flexDirection: 'row',
  justifyContent: 'center',
  paddingHorizontal: 20,
  fontFamily: 'poppins-bold',
},

checkbox: {
    width: 18,
    height: 18,
    borderWidth: 2,
    borderColor: '#EF5350',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: '#EF5350',
  },

    Affirmationimage:
    {
  width: Dimensions.get('window').width * 0.25,  // responsive image size
  height: Dimensions.get('window').width * 0.25,
  resizeMode: 'contain',
  marginRight: Dimensions.get('window').width * 0.01, // gap between image & text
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
    flexDirection:'row',
    alignItems:'center',
    gap:1,
  fontFamily: 'Poppins-Medium',
  flex:1,
  justifyContent:'center',
  
},    
cardtext:
{
    fontFamily: 'Poppins-Regular',
    
},
sideheading:
{
    fontFamily: 'Poppins-Bold',
    color:'#321660',
    fontSize:20,
    marginBottom:10,
    justifyContent:'flex-start',
    alignItems:'flex-start',
    marginRight:2,
    width:'80%',
},

card2:
{
  width: Dimensions.get('window').width * 0.92,
  padding: Dimensions.get('window').width * 0.04, 
  flexDirection:'row',
  alignItems:'center',
  backgroundColor: '#fff',
  elevation: 2,
  borderRadius: 15, 
  marginBottom: 20,
  justifyContent:'center',
  paddingBottom: height * 0.012,
  shadowOpacity: 0.25,
 },

 cardoptions:
{
  width: Dimensions.get('window').width * 0.92,
  padding: Dimensions.get('window').width * 0.04, 
  flexDirection:'row',
  alignItems:'center',
  backgroundColor: '#fff',
  elevation: 2,
  borderRadius: 12, 
  marginBottom: 20,
  justifyContent:'flex-start',
  shadowOpacity: 0.25,
  height:adjust(60),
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