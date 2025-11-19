import { StyleSheet, View,ScrollView,Image,TouchableOpacity, Dimensions,SafeAreaView, TextInput } from 'react-native'
import React, { useState } from 'react'
import { RadioButton, Text } from 'react-native-paper';
import { adjust } from '../utils/common';
import { useNavigation } from '@react-navigation/native';

const InviteMessage = () => {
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
       <Text style={styles.pagename}>Invite Message</Text> 
</View>

    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.container}>
          <Text style={{ fontFamily: 'Poppins-Bold', color:'#000', fontSize:16, marginBottom:15}}>Default Invite Message</Text>
         
          <Text style={{fontFamily: 'Poppins-Regular', color:'#000', fontSize:13,}}>
          <Text style={{ fontFamily: 'Poppins-Bold', color:'#000', fontSize:13}}>Edit this tempalte once -</Text> 
         Next time you hit 'Share', your own workds automatically appear, saving you from retyping every time.
            </Text>

<View style={styles.inviteMessageBlock}>
<View style={styles.inviteMessageInputBlock}>
      <TextInput
        style={[styles.inviteMessageInput, isEditing && styles.disabledInput]}
        placeholder="Enter your message"
        value={text}
        onChangeText={setText}
        multiline
        editable={!isEditing}
        numberOfLines={4}
      />
      </View>

            {/* <Text style={styles.inviteMessageText}>
            I have been using Clapping.me to celebrate
            great work. Though you'd love it too!</Text> */}

                <View style={styles.iMBottomBlock}>
                    <Text style={styles.imBottomText}>
                    Clapping.me/AvinashGollapudi/invite</Text>

                    <View style={styles.copyLinkBlock}>
                          <TouchableOpacity style={styles.primaryBtn}>
                            <Image source={require('../../assets/images/copy-icon.png')} style={styles.copyIcon}/>
                          <Text style={styles.primaryBtnText}>Copy Link</Text>
                          </TouchableOpacity>

                          <TouchableOpacity style={styles.primaryBtn}>
                            <Image source={require('../../assets/images/share.png')} style={styles.shareIcon}/>
                            <Text style={styles.primaryBtnText}>Share</Text>
                          </TouchableOpacity>
                      </View>
                  </View>
          </View>

            {isEditing && (
          <View style={styles.editBlock}>
           <TouchableOpacity style={styles.primaryTextBtn} onPress={() => setIsEditing(false)}>
              <Image source={require('../../assets/images/edit-icon.png')} style={styles.editIcon}/>
              <Text style={{color:'#EF5350', fontFamily: 'Poppins-Bold', fontSize:16}}>Edit</Text>
            </TouchableOpacity> 
            </View>
          )}
</View>
    </ScrollView>

    {!isEditing && (
      <View style={styles.footerInviteBlock}>
          <TouchableOpacity style={styles.primaryOutlineBtnFooter}  onPress={handleCancel}>
            <Text style={{color:'#EF5350', fontFamily: 'Poppins-Medium', fontSize:14, textAlign:'center'}}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.primaryBtnFooter} onPress={handleSave}>
            <Text style={{color:'#fff', fontFamily: 'Poppins-Medium', fontSize:14, textAlign:'center'}}>Save</Text>
          </TouchableOpacity>
      </View>
   )}

</SafeAreaView>


  )
}

export default InviteMessage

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
  },

  inviteMessageInputBlock:{

  },
  inviteMessageBlock:
  {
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

  copyLinkBlock:
  {
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
  },
  
  iMBottomBlock:{
    backgroundColor:'#380148',
    padding:18,
  },

  imBottomText:
  {
    fontFamily: 'Poppins-Regular', color:'#A8D0FF', fontSize:13, 
    borderBottomWidth:1,
    borderBottomColor:'#A8D0FF',
    marginBottom:20,
  },

  primaryBtn:
  {
    backgroundColor:'#EF5350',
    fontSize:14,
    paddingVertical:6,
    width:'45%',
    borderRadius:40,
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
  },

shareIcon:
{
    width:20,
    height:20,
    marginRight:4,
  },

  copyIcon:
  {
    width:16,
    height:16,
    marginRight:4,
  },

  primaryBtnText:
  {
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
  editBlock:
  {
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

  primaryOutlineBtnFooter:
  {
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

  primaryBtnFooter:
  {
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