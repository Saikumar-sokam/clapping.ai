import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, ImageBackground, Image, TouchableOpacity, Dimensions, Modal, Button } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { Card, } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import AppFooter from '../components/AppFooter';
import { createDrawerNavigator } from '@react-navigation/drawer';
import AppHeader from '../components/AppHeader';
const Drawer = createDrawerNavigator();
const team_members_data = [
  {
    value: '1',
    lable: 'team member1',
  },
  {
    value: '2',
    lable: 'team member2',
  },
  {
    value: '3',
    lable: 'team member3',
  },

];



const clapCardButtons = [
  { id: 1, image: require("../../assets/images/clap-img1.png"), text: "Performs Under Pressure" },
  { id: 2, image: require("../../assets/images/clap-img2.png"), text: "Performs Under Pressure2" },
  { id: 3, image: require("../../assets/images/clap-img3.png"), text: "Performs Under Pressure3" },
  { id: 4, image: require("../../assets/images/clap-img4.png"), text: "Performs Under Pressure4" },
  { id: 5, image: require("../../assets/images/clap-img5.png"), text: "Performs Under Pressure5" },
  { id: 6, image: require("../../assets/images/clap-img6.png"), text: "Performs Under Pressure6" },
  { id: 7, image: require("../../assets/images/clap-img7.png"), text: "Performs Under Pressure7" },
  { id: 8, image: require("../../assets/images/clap-img8.png"), text: "Performs Under Pressure8" },
];




const Clap = () => {
  const [team_members, SetTeammembers] = useState('1');
  const navigation = useNavigation();
  const [visible, setVisible] = useState(false);
  const [selectedTrait, setSelectedTrait] = useState(null);



  const [activeBtn, setActiveBtn] = useState(null);
  const handlePress = (id: any) => {
    setActiveBtn((prev) => (prev === id ? null : id)); // toggle active
  };

  return (
  <ScrollView contentContainerStyle={styles.scrollContent}>
    <View style={styles.clapContainer}>
        <ImageBackground source={require('../../assets/images/bg-image2.jpg')} style={styles.imgBackground} resizeMode='cover'>
        </ImageBackground>
      </View>

      <View style={styles.clapContainer}>
<Text style={styles.titleHeading}>Who impressed you today ?</Text>
        <View style={styles.dropdownBlock}>
          <View style={styles.imageDropdownView}>
            <Image source={require('../../assets/images/clap-user.png')} style={styles.imageDropdown} />
          </View>
          <Dropdown
            style={styles.dropdownSelect}
            selectedTextStyle={styles.selectedTextTeam}
            placeholderStyle={styles.placeholderTeam}
            maxHeight={200}
            value={team_members}
            data={team_members_data}
            valueField="value"
            labelField="lable"
            placeholder="@Clapping for"
            containerStyle={styles.dropdownList}
            activeColor="#fff"
            onChange={e => SetTeammembers(e.value)}
          />
        </View>
        {/* <View style={styles.traitName}>
                <Text>Trait name displays here</Text>
            </View> */}
<View style={styles.traitName}>
          <Text>
            {activeBtn
              ? clapCardButtons.find((b) => b.id === activeBtn)?.text
              : "Trait name displays here"}
          </Text>
        </View>
      </View>

      <View style={styles.traitCards}>
        {clapCardButtons.map((clapBtn) => (
          <TouchableOpacity key={clapBtn.id} style={[styles.traitCBtn, activeBtn === clapBtn.id && styles.activeTraitCBtn]}
            onPress={() => handlePress(clapBtn.id)}>

            <Image source={clapBtn.image} style={styles.traitCardImage} />

          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.primaryButton} onPress={() => setVisible(true)}>
        <Text style={styles.primaryButtonText}>Generate Card</Text>
      </TouchableOpacity>


      <Modal
        animationType="slide"   // 'slide' | 'fade' | 'none'
        transparent={true}      // Makes background transparent
        visible={visible}
        onRequestClose={() => setVisible(false)} // Handles Android back button
      >
        <View style={styles.overlay}>
          <View style={styles.modalView}>
            <View style={styles.modalContent}>

              <View style={{ paddingLeft: 12, }}>
                <TouchableOpacity style={styles.closeModal} onPress={() => setVisible(false)}>
                  <Image source={require('../../assets/images/close-red.png')} style={styles.closeiconModal} />
                </TouchableOpacity>
                <Text style={styles.modalText}>Your debugging saved the day.</Text>


                <View style={styles.textImageModal}>
                  <View style={styles.textModalBlock}>
                    <Text style={styles.clppedBy}> Clapped By: </Text>
                    <Text style={styles.nameClap}> Rakesh, </Text>
                    <Text style={styles.nameClap}> Sr.Manager, </Text>
                    <Text style={styles.nameClap}> Microsoft </Text>
                  </View>
                  <View style={styles.imageModalBlock}>
                    <Image source={require('../../assets/images/userimage1.png')} style={styles.imgUserModal} />
                  </View>
                </View>
              </View>

              <View style={styles.blueName}>
                <Text style={{ fontSize: 16, fontFamily: 'Poppins-SemiBold', color: '#fff', textAlign: 'center', }}>Tanya Kapoor Singh</Text>
                <Text style={{ fontSize: 14, fontFamily: 'Poppins-Regular', color: '#fff', textAlign: 'center', }}>Clapping.me</Text>
              </View>

              {/* <Button title="Close" onPress={() => setVisible(false)} /> */}
            </View>

          </View>

          <View style={styles.footerModal}>
            <TouchableOpacity style={styles.primaryButtonModal} onPress={() => setVisible(true)}>
              <Image source={require('../../assets/images/share-icon-w.png')} style={styles.shareIcon} />
              <Text style={styles.primaryButtonTextModal}>Share</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.primaryButtonModal} onPress={() => setVisible(true)}>
              <Image source={require('../../assets/images/send-icon-w.png')} style={styles.shareIcon} />
              <Text style={styles.primaryButtonTextModal}>Send</Text>
            </TouchableOpacity>
          </View>

        </View>
      </Modal>
      <AppFooter />

    </ScrollView>

  )
}


export default Clap

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    // backgroundColor: '#e52f2fff',

  },
  clapContainer: {
    paddingHorizontal: 15,

  },

  imgBackground:
  {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
    opacity: 0.4,
    position: 'absolute',
  },
  titleHeading:
  {
    fontSize: 20,
    color: '#333333',
    fontFamily: 'Poppins-Bold',
    marginTop: 10,
    marginBottom: 2,
  },

  //dropdown
  dropdownBlock: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    borderRadius: 10,
    width: '100%',
    marginTop: 10,
    position: 'relative',
  },

  imageDropdownView: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E9E9F7',
    borderRadius: 10,
    marginLeft: 15,
    marginTop: 10,
    position: 'absolute',
    left: 0,
    top: 0,
  },

  imageDropdown: {
    backgroundColor: 'transparent',
    width: 25,
    height: 25,
    borderRadius: 10,
    resizeMode: 'contain',
    margin: 'auto',
  },

  dropdownSelect: {
    width: '100%',
    height: 60,
    paddingLeft: 70,
    paddingRight: 20,


  },

  placeholderTeam: {
    fontSize: 16,
    color: '#000',
    fontFamily: 'Poppins-Regular',
  },
  selectedTextTeam: {
    fontSize: 14,
    color: '#000',
    fontFamily: 'Poppins-Regular',
  },

  dropdownList: {
    marginLeft: 0,
    marginRight: 10,
    padding: 0,
    textAlign: 'left',
    fontFamily: 'Poppins-Regular',
    borderRadius: 10,
  },

  traitName: {
    fontSize: 13,
    backgroundColor: '#fff',
    borderRadius: 10,
    width: '100%',
    marginTop: 10,
    position: 'relative',
    color: '#000',
    fontFamily: 'Poppins-Regular',
    paddingVertical: 23,
    paddingHorizontal: 15,
    marginBottom: 10,
  },

  traitCards: {
    borderRadius: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    alignItems: 'flex-start',
    paddingHorizontal: 10,
    marginTop: 10,
  },

  traitCBtn: {
    width: Dimensions.get('window').width / 5,
    height: 75,
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#fff',

    marginVertical: 10,
  },

  activeTraitCBtn: {
    width: Dimensions.get('window').width / 5,
    height: 75,
    borderRadius: 10,
    backgroundColor: '#1F2560',
    marginVertical: 10,
  },

  traitCardImage: {
    width: 40,
    height: 40,
    borderRadius: 10,
    resizeMode: 'contain',
    margin: 'auto',
  },

  primaryButton: {
    backgroundColor: '#EF5350',
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginHorizontal: 15,
    marginTop: 30,
  },

  primaryButtonText: {
    fontSize: 14,
    color: '#fff',
    fontFamily: 'Poppins-Medium',
    textAlign: 'center',
  },

  //--Modal
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)', // Dark overlay
  },
  modalView: {
    width: '100%',
    alignItems: 'center',
    // shadow on Android
  },

  modalContent: {
    backgroundColor: '#FFF8E6',
    borderRadius: 15,
    elevation: 5,
    width: '92%',
    overflow: 'hidden',
  },


  modalText: {
    paddingTop: 30,
    width: '75%',
    marginBottom: Dimensions.get('window').height / 20,
    fontSize: 18,
    color: '#000',
    fontFamily: 'Poppins-Regular',
  },


  textImageModal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '100%',

  },

  textModalBlock: {
    width: '30%',
  },

  imageModalBlock: {
    width: '70%',
  },

  imgUserModal: {
    width: '100%',
    height: 197,
    resizeMode: 'contain',
  },
  clppedBy:
  {
    paddingTop: 10,
    fontSize: 15,
    color: '#EF5350',
    fontFamily: 'Poppins-Regular',
  },

  nameClap:
  {
    fontSize: 15,
    color: '#000',
    fontFamily: 'Poppins-Medium',
    lineHeight: 20,
  },

  closeModal:
  {
    width: 30,
    height: 30,
    backgroundColor: '#FFDDDC',
    borderRadius: 100,
    position: 'absolute',
    right: 15,
    top: 15,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },

  closeiconModal: {
    width: 12,
    height: 12,
    resizeMode: 'contain',

  },

  blueName: {
    backgroundColor: '#323EB1',
    width: '100%',
    paddingVertical: 20,
  },



  footerModal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '90%',
    marginTop: 0,
  },

  primaryButtonModal: {
    backgroundColor: '#EF5350',
    height: 55,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginTop: 30,
    width: '45%',
  },

  primaryButtonTextModal: {
    fontSize: 14,
    color: '#fff',
    fontFamily: 'Poppins-Medium',
    textAlign: 'center',
  },

  shareIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginRight: 6,
  },
  //--Modal



  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 30
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#ddd",
    borderRadius: 8
  },
  activeButton: {
    backgroundColor: "#007bff"
  },
  buttonText: {
    fontSize: 16,
    color: "#333"
  },
  activeButtonText: {
    color: "#fff",
    fontWeight: "bold"
  },
  textBlock: {
    alignItems: "center"
  },
});