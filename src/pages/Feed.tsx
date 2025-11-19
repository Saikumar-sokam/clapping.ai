import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ImageBackground,
  Dimensions,
  ScrollView,
  Animated,
  Easing,
} from 'react-native';
import { Provider as PaperProvider } from 'react-native-paper';
import { Dropdown } from 'react-native-element-dropdown';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { getRoles } from '../services/common';
import AppFooter from '../components/AppFooter';
import { adjust } from '../utils/common';

type StackNavProp = NativeStackNavigationProp<RootStackParamList>;

const Feed: React.FC = () => {
  const selectedPerson = 'Tanya Kapoor'; // Example selected person
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const updateDate = () => {
      const d = new Date();
      const formatted = d.toLocaleDateString(); // or format as you like
      setCurrentDate(formatted);
    };

    updateDate(); // set initially
    const interval = setInterval(updateDate, 1000 * 60 * 60 * 24); // update every day

    return () => clearInterval(interval);
  }, []);
  

  const [loading, setLoading] = useState(true);
  const [roles, setRoles] = useState<any[]>([]);
  const [selectedMembers, setSelectedMembers] = useState<any[]>([]);
  const [isFocus, setIsFocus] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const flipAnim = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation<StackNavProp>();
  const data = [
    { label: 'Item 1', value: '1' },
    { label: 'Item 2', value: '2' },
    { label: 'Item 3', value: '3' },
    { label: 'Item 4', value: '4' },
    { label: 'Item 5', value: '5' },
  ];

  useEffect(() => {
    getRolesData();
  }, []);

  const getRolesData = async () => {
    try {
      const response = await getRoles();
      if (response.result?.roles) setRoles(response.result.roles);
      else setRoles([]);
    } catch (error) {
      console.error('API error:', error);
    } finally {
      setLoading(false);
    }
  };

  const frontInterpolate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const flipToFront = () => {
    Animated.timing(flipAnim, {
      toValue: 0,
      duration: 800,
      useNativeDriver: true,
      easing: Easing.out(Easing.ease),
    }).start(() => setIsFlipped(false));
  };

  const flipToBack = () => {
    Animated.timing(flipAnim, {
      toValue: 180,
      duration: 800,
      useNativeDriver: true,
      easing: Easing.out(Easing.ease),
    }).start(() => setIsFlipped(true));
  };

  const InviteMessage = () => navigation.navigate('InviteMessage');

  

  return (
    <PaperProvider
      theme={{
        colors: {
          primary: '#ed3f3f',
          outline: '#ed3f3f',
          background: '#FFF8E6',
        },
      }}
    >
      <ImageBackground
        source={require('../../assets/images/bg-image2.jpg')}
        style={styles.background}
        resizeMode="cover"
      >
        <ScrollView
          style={styles.scrollcontainer}
          contentContainerStyle={{
            alignItems: 'center',
            justifyContent: 'center',
            paddingBottom: 100,
            paddingTop: 10,
          }}
        >
          {/* Invite Card */}
          <View style={styles.invitecard}>
            <ImageBackground
              source={require('../../assets/images/cardbg.jpg')}
              imageStyle={{ borderRadius: 10 }}
              style={{ width: '100%' }}
            >
              <View style={styles.cardContent}>
                <Text style={styles.titleInvite}>
                  Invite your colleagues, friends, or any contacts. To view their clap cards right in this feed.
                </Text>
                <View style={{ alignItems: 'flex-end' }}>
                  <TouchableOpacity style={styles.button} onPress={InviteMessage}>
                    <Text style={styles.buttonText}>Invite</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </ImageBackground>
          </View>

 {/* Card 01 */}

              <View style={styles.card1}>
                <Text style={styles.title1}>Your debugging{'\n'}saved the day.</Text>
                <Text style={styles.label1}>Clapped By :</Text>
                <Text style={styles.clapper1}>
                  Rakesh,{"\n"}Sr. Manager,{"\n"}Microsoft
                </Text>
<View style={styles.uploadContainer1}>
                  <Image
                    source={require('../../assets/images/userimage1.png')}
                    style={styles.userImage}/>
                </View>
<View style={styles.reclapfooter}>
                <View style={styles.footerLeft}>
                  <Text style={styles.footerName}>Tanya Kapoor Singh</Text>
                  <Text style={styles.footerCompany}>Clapping.me</Text>
                </View>
 <View style={styles.footerRight}>
  <Image source={require('../../assets/images/reclap.png')}
  style={styles.reclapicon}/>
  <Text style={styles.reclaptext}>Re-Clap</Text>
 </View>
</View>
</View>

<View style={styles.cardfooter}>
  <Text style={styles.cardfootername}>Clapped for : {selectedPerson}</Text>
  <Text style={styles.cardfooterdate}>{currentDate}</Text>
</View>

          {/* Flip Card */}
          <View style={styles.modalView}>
            <Animated.View
              style={[
                styles.modalContent,
                {
                  transform: [
                    { perspective: 1200 },
                    { rotateY: isFlipped ? backInterpolate : frontInterpolate },
                  ],
                },
              ]}
            >
              {/* FRONT SIDE */}
              {!isFlipped && (
                <View>
                  <View style={{ paddingLeft: 12 }}>
                    <View style={styles.imageModalBlock}>
                      <Image
                        source={require('../../assets/images/icecube.png')}
                        style={styles.imgUserModa}
                      />
                    </View>
                    <Text style={styles.modalText}>Performs under pressure</Text>
                    <View style={styles.ring}>
                      <Image
                        source={require('../../assets/images/ellipse.png')}
                        style={styles.ellipseImg}
                      />
                    </View>
                    <Text style={styles.modalText1}>Who deserves this clap card today?</Text>
                  </View>
                  <View style={styles.line} />
                  <View style={styles.flipcardname}>
                    <TouchableOpacity style={styles.flipiconbutton} onPress={flipToBack}>
                      <Text style={styles.flipText}>Flip Card</Text>
                      <Image source={require('../../assets/images/Flipicon.png')} style={styles.flipicon} />
                    </TouchableOpacity>
                  </View>
                </View>
              )}

              {/* BACK SIDE */}
              {isFlipped && (
                <View>
                  <View style={{ paddingLeft: 12 }}>
                    <View style={styles.imageModalBlock}>
                      <Image
                        source={require('../../assets/images/icecube.png')}
                        style={styles.imgUserModa}
                      />
                    </View>
                    <Text style={styles.modalText}>Performs under pressure</Text>
                    <View style={styles.ring}>
                      <Image
                        source={require('../../assets/images/ellipse.png')}
                        style={styles.ellipseImg}
                      />
                    </View>
                    <Text style={styles.modalText1}>Select the team member below</Text>
                  </View>

                  {/* NEW DROPDOWN */}
                  <View style={styles.dropdownContainer}>
                    <Dropdown
                      style={styles.dropdown}
                      placeholderStyle={styles.placeholderStyle}
                      selectedTextStyle={styles.selectedTextStyle}
                      data={data}
                      search
                      maxHeight={250}
                      labelField="label"
                      valueField="value"
                      placeholder={!isFocus ? 'Choose member' : '...'}
                      searchPlaceholder="Search..."
                      value={selectedMembers}
                      onFocus={() => setIsFocus(true)}
                      onBlur={() => setIsFocus(false)}
                      onChange={(item) => {
                        setSelectedMembers(item.value);
                        setIsFocus(false);
                      }}
                    />
                  </View>

                  {/* Buttons */}
                  <View style={styles.actionButtons}>
                    <TouchableOpacity style={styles.cancelButton} onPress={flipToFront}>
                      <Text style={styles.cancelText}>Cancel</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.submitButton}
                      onPress={() => {
                        console.log('Selected member:', selectedMembers);
                        flipToFront();
                      }}
                    >
                      <Text style={styles.submitText}>Submit</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </Animated.View>
          </View>
        </ScrollView>

        <AppFooter />
      </ImageBackground>
    </PaperProvider>
  );
};

export default Feed;

// -------------------- Styles --------------------

const styles = StyleSheet.create({
  background: { flex: 1, width: '100%', height: '100%' },
  scrollcontainer: { flex: 1 },
  invitecard: {
    width: '92%',
    marginTop: 3,
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: { padding: 16 },
  titleInvite: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    marginBottom: 8,
    color: '#fff',
  },
  button: {
    backgroundColor: '#F25855',
    paddingVertical: 6,
    borderRadius: 30,
    alignItems: 'center',
    width: '30%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Poppins-Medium',
  },
  modalView: {
    width: '92%',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalContent: {
    backgroundColor: '#FFF8E6',
    borderRadius: 15,
    elevation: 5,
    width: '100%',
    overflow: 'hidden',
  },
  imageModalBlock: { width: '70%' },
  imgUserModa: {
    width: '100%',
    height: Dimensions.get('window').height / 9,
    resizeMode: 'contain',
    marginTop: 20,
    alignSelf: 'center',
    marginBottom: -20,
  },
  ellipseImg: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginTop: -40,
    marginBottom: -20,
  },
  modalText: {
    paddingTop: 30,
    marginBottom: Dimensions.get('window').height / 20,
    fontSize: adjust(30),
    color: '#000',
    fontFamily: 'Poppins-Bold',
  },
  modalText1: {
    paddingTop: 30,
    marginBottom: Dimensions.get('window').height / 90,
    fontSize: adjust(18),
    color: '#000',
    fontFamily: 'Poppins-SemiBold',
  },
  flipcardname: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 10,
    width: '100%',
    paddingVertical: 10,
  },
  flipiconbutton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginRight: 15,
  },
  flipText: {
    fontSize: 16,
    fontFamily: 'Poppins-Bold',
    color: '#EF5350',
    textAlign: 'center',
  },
  flipicon: { height: 30, width: 30, resizeMode: 'contain' },
  line: {
    borderBottomColor: '#EF5350',
    borderBottomWidth: 1,
    marginTop: 10,
    marginBottom: 10,
    width: '90%',
    alignSelf: 'center',
  },
  ring: { marginRight: 20, alignItems: 'flex-end' },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 12,
    marginTop: 20,
    marginBottom: 20,
  },
  cancelButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderColor: '#EF5350',
    borderWidth: 1,
    width: '48%',
  },
  cancelText: {
    color: '#EF5350',
    fontFamily: 'Poppins-Medium',
    fontSize: adjust(15),
    alignItems: 'center',
    textAlign: 'center',
    marginTop:2,
  },
  submitButton: {
    backgroundColor: '#EF5350',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    width: '48%',
    alignItems: 'center',
    textAlign: 'center',
  },
  submitText: { color:'#fff', fontFamily: 'Poppins-Medium', fontSize: adjust(15), marginTop:2},

  // NEW STYLES FOR DROPDOWN
  dropdownContainer: {
    marginVertical: 16,
    marginHorizontal: 12,
  },
  dropdown: {
    height: 50,
    borderColor: '#ffffffff',
    borderWidth: 1.5,
    elevation:2,
    borderRadius: 12,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  placeholderStyle: {
    fontSize: 14,
    color: '#9E9E9E',
    fontFamily: 'Poppins-Regular',
  },
  selectedTextStyle: {
    fontSize: 15,
    color: '#000',
    fontFamily: 'Poppins-Bold',
  },
 // card css   
  card1:
  {
    backgroundColor: '#FFF5E5',
    borderRadius: 16,
    elevation: 4,
    overflow: 'hidden',
    width: '92%',
    alignSelf: 'center',
    marginBottom:20,
   
  },
  title1: {
    fontSize: 30,
    fontFamily: 'Poppins-Bold',
    color: '#222',
    textAlign: 'left',
    marginVertical: 5,
    marginLeft: 10,
  },
  label1: {
    color: '#EF5350',
    marginTop: 30,
    fontSize: 17,
    marginLeft: 10,
    fontFamily:'Poppins-Medium',
  },
  clapper1: {
    textAlign: 'left',
    fontFamily: 'Poppins-Regular',
    fontSize: 17,
    color: '#333',
    marginVertical: 5,
    marginLeft: 10,
  },
  uploadContainer1: {
    marginTop: -100,
    marginBottom: 20,
  },
  userimage1:
  {
    position: 'relative',
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  },

  userimage2:
  {
    position: 'relative',
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  },
footer: 
  {
    backgroundColor: '#cbcee5ff',
    width: '120%',
    alignItems: 'flex-start',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  footerName: {
    color: '#fff',
    fontFamily: 'Poppins-Bold',
    fontSize: 18,
    marginLeft: 10,
  },
  footerCompany: {
    color: '#fff',
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    marginLeft: 10,
    marginBottom: 10,
  },
userImage: 
{
  height: adjust(300),
  width:adjust(300),
  borderRadius: 12,
  marginLeft:24,
  resizeMode: 'contain',
  marginTop:-20,
  marginBottom:-38,
},
reclapfooter:
{
  flexDirection: 'row',
  justifyContent: 'space-between', // pushes left and right content apart
  alignItems: 'center', // vertically centers both sides
  backgroundColor: '#323EB1',
  width: '100%',
  paddingVertical: 10,

},
footerLeft:
{
  flexDirection: 'column',
},
footername:
{
  fontFamily: 'Poppins-Bold',
  fontSize: 21,
  color: '#fff',
},

footerRight:
{
  flexDirection: 'row',
  gap: 5,
  alignItems: 'flex-end',
  backgroundColor: '#08A0FF',

  borderRadius:20,
  paddingVertical:5,
  paddingHorizontal:10,
  marginRight:10,
  marginTop:15,
  elevation:3,
},
reclapicon:
{
  height: 25,
  width: 25,
  resizeMode: 'contain',
},
reclaptext:
{
  fontSize: 13,
  color: '#fff',
  fontFamily: 'Poppins-Medium',
  marginRight:10,
},
cardfooter:
{
  flexDirection:'row',
  justifyContent:'space-between',
  width:'90%',
  marginTop:-10,
  marginBottom:30,
},
cardfootername:
{
  fontFamily: 'Poppins-Medium',
  fontSize: 12,
  color: '#000',
},
cardfooterdate:
{
  fontFamily: 'Poppins-Medium',
  fontSize: 12,
  color: '#000',
},
});
