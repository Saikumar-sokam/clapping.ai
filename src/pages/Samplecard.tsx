// Samplecard.tsx
import React, { useState, useRef, useEffect } from 'react';
import { SquircleView } from 'react-native-figma-squircle';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  Image,
  StyleSheet,
  ImageBackground,
  ScrollView,
  Dimensions,
  Platform,
} from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';
import { Canvas } from '@benjeau/react-native-draw';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ImagePicker from 'react-native-image-crop-picker';
import { adjust } from '../utils/common';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { ToastService } from '../utils/ToastService';
import { useRegistration } from '../context/RegistrationContext';
import { updateProfile } from '../services/common';
import { captureRef } from 'react-native-view-shot';
import ViewShot from 'react-native-view-shot';
import Animated, {
  useAnimatedGestureHandler,
  useSharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import {
  PanGestureHandler,
  PinchGestureHandler,
} from 'react-native-gesture-handler';

import { removeBackground, isNativeBackgroundRemovalSupported } from '@six33/react-native-bg-removal';

type StackNavProp = NativeStackNavigationProp<RootStackParamList>;

const { width } = Dimensions.get('window');
const IMAGE_SIZE = width * 0.45;

const Samplecard: React.FC = () => {
  const { roleId, firstName, lastName, companyName, designation, photo, setPhoto, reset } =
    useRegistration();

  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [userId, setUserId] = useState<number | null>(null);

  const viewShotRef = useRef<ViewShot>(null);
  const navigation = useNavigation<StackNavProp>();

  const scale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  useEffect(() => {
    const fetchUserId = async () => {
      try {
        const storedId = await AsyncStorage.getItem('clapUserId');
        if (storedId) setUserId(parseInt(storedId, 10));
      } catch (err) {
        console.error('Failed to load user details:', err);
      }
    };
    fetchUserId();
  }, []);

  const onPinchGesture = useAnimatedGestureHandler({
    onActive: (event: any) => {
      scale.value = event.scale;
    },
  });

  const onPanGesture = useAnimatedGestureHandler({
    onActive: (event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  const handlePickAndRemoveBG = async () => {
    try {
      const image = await ImagePicker.openPicker({
        width: 300,
        height: 300,
        cropping: true,
        compressImageQuality: 0.8,
      });
      const uri = image.path;
      setImageUri(uri);

      const supported = await isNativeBackgroundRemovalSupported();
      if (!supported) {
        Alert.alert('Notice', 'Native background removal not supported on this device — fallback or skip.');
      }

      const resultUri = await removeBackground(uri);
      setProcessedImage(resultUri);
    } catch (error: any) {
      console.log('BG Remove Error:', error);
      Alert.alert('Error', 'Failed to remove background');
    }
  };

  
  const handleCapture = async () => {
    if (!viewShotRef.current) return;

    try {
      const uri = await captureRef(viewShotRef, { format: 'png', quality: 1 });
      const file = {
        uri: uri.startsWith('file://') ? uri : `file://${uri}`,
        name: `profile_${Date.now()}.png`,
        type: 'image/png',
      };
      console.log('📸 Captured:', file);
      await submit(file);
    } catch (error) {
      console.error('❌ Capture Error:', error);
    }
  };

  const submit = async (capturedPhoto: { uri: string; name: string; type: string }) => {
    try {
      if (!roleId) {
        Alert.alert('Missing role');
        return;
      }
      if (!capturedPhoto?.uri) {
        Alert.alert('Invalid photo');
        return;
      }

      const form = new FormData();
      form.append('RoleID', String(roleId));
      form.append('FirstName', firstName);
      form.append('LastName', lastName);
      form.append('Company_Name', companyName);
      form.append('Designation', designation);
      form.append('Place', designation);
      form.append('User_id', String(roleId));
      form.append('ProfileImg', {
        uri: capturedPhoto.uri,
        name: capturedPhoto.name,
        type: capturedPhoto.type,
      } as any);

      const resp = await updateProfile(form);
      if (resp.statusCode === 200) {
        ToastService.showsuccess('Personal details saved successfully');
        Alert.alert('Success', 'Submitted successfully!');
        reset();
        navigation.navigate('Feed');
      } else {
        ToastService.showError('Failed to save details');
      }
    } catch (e: any) {
      Alert.alert('Error', e.message ?? 'Failed to submit');
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/images/bg-image2.jpg')}
      style={styles.background}
      resizeMode="cover">
      <View style={styles.screenheader}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={require('../../assets/images/backarrow.png')} style={styles.backicon} />
        </TouchableOpacity>
        <Text style={styles.pagename}>Sample Card</Text>
      </View>
 <ScrollView>
        <View style={styles.containerinput}>
          <View style={styles.infoCard}>
            <View style={styles.headerline}>
              <Text style={styles.headingline}>Your debugging saved the day.</Text>
              <View style={styles.editicon}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                  <Image
                    source={require('../../assets/images/edit-icon.png')}
                    style={{ width: 24, height: 24 }}
                  />
                </TouchableOpacity>
              </View>
            </View>
            <Text style={styles.clappedBy}>Clapped By</Text>
            <Text style={styles.staticText}>Rakesh s</Text>
            <Text style={styles.staticText}>Senior Manager</Text>
            <Text style={styles.staticText}>Microsoft</Text>

  image code
            <TouchableOpacity
              style={styles.imageupload}
              onPress={handlePickAndRemoveBG}
              activeOpacity={0.8}>

{/* Processed Image                 */}
{processedImage ? 
              (
                <Image source={{ uri: processedImage }} style={styles.dottedimage} />
              ) : (
                <Image
                  source={require('../../assets/images/dashedoutline1.png')}
                  style={styles.dottedimage}
                />
              )}


              <View style={styles.dashedOutline} />
            </TouchableOpacity>
          
          </View>
          <View style={styles.blueName}>
            <View style={styles.nameandcompany}>
              <Text style={styles.infoText}>{firstName}</Text>
              <Text style={styles.footerCompany}>{companyName}</Text>
            </View>
          </View>
        </View>

        <View style={styles.overlay}>
          <View style={styles.containerbutton}>
            <TouchableOpacity
              style={[
                styles.buttonRow,
                {
                  backgroundColor: '#fff',
                  borderWidth: 1,
                  borderColor: '#EF5350',
                  borderRadius: 8,
                  marginRight: 10,
                },
              ]}
              onPress={() => navigation.goBack()}
            >
              <Text style={{ color: '#EF5350', fontSize: 18, fontWeight: 'bold' }}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.buttonRow, { backgroundColor: '#EF5350', borderRadius: 8 }]}
              onPress={handleCapture}
            >
              <Text style={{ color: 'white', fontSize: 19, fontWeight: 'bold' }}>Next</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default Samplecard;

const styles = StyleSheet.create({
imageWrapper: 
{
  overflow: 'hidden',
  borderRadius: 10, // round face feel — change based on shape
  backgroundColor: 'transparent',
},
  screenheader:
  {
    backgroundColor: '#fff',
    padding: 10,
    flexDirection: 'row',
    elevation: 2,
    shadowOffset: { width: 0, height: 2 },    
    alignItems: 'center',
    height: adjust(58),
    width: '100%',
  },
  nameandcompany: {
    width: '100%',
    paddingVertical: 5,
  },
  backicon: 
  {
    height: Dimensions.get('window').height * 0.025,
    width: Dimensions.get('window').width * 0.05,
    marginRight: 10,
    marginLeft: 8,
    resizeMode: 'contain',
  },
  pagename: 
  {
    fontFamily: 'Poppins-Bold',
    fontSize: adjust(16),
  },
  editicon: {
    marginTop: -25,
  },
  headerline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  clappedBy: {
    fontSize: 17,
    fontFamily: 'Poppins-SemiBold',
    marginTop: 20,
    marginBottom: 5,
    color: '#F4263E',
    textAlign: 'left',
  },
  staticText: {
    fontSize: 16,
    color: '#333',
    fontFamily: 'Poppins-SemiBold',
    marginVertical: 0,
  },
  headingline: {
    fontFamily: 'Poppins-Bold',
    fontSize: 25,
    width: '90%',
  },
  buttonRow: {
    width: '49%',
    padding: 15,
    alignItems: 'center',
  },
  background: {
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
  containerbutton:
  {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  containerinput: 
  {
    padding: 20,
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
  },
  sample: 
  {
    fontSize: 26,
    fontWeight: 'bold',
    marginRight: 190,
    textAlign: 'left',
    alignSelf: 'flex-start',
    marginTop: 10,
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
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#222',
    textAlign: 'left',
    marginVertical: 10,
  },
  label: {
    color: '#EF5350',
    fontWeight: 'bold',
    marginTop: 30,
    fontSize: 17,
  },
  clapper: {
    textAlign: 'left',
    fontSize: 18,
    color: '#333',
    fontWeight: '700',
    marginVertical: 5,
  },
  uploadContainer: {
    marginTop: 20,
    marginBottom: 20,
  },
  uploadButton: {
    position: 'absolute',
    backgroundColor: '#EF5350',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginLeft: 30,
  },
  uploadText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 5,
    fontSize: 17,
  },
  footer: {
    backgroundColor: '#323EB1',
    width: '120%',
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: 'flex-start',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    marginTop: -70,
    margin: -20,
  },
  footerName: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 26,
  },
  infoText: {
    fontSize: 22,
    color: '#fff',
    fontFamily: 'Poppins-Bold',
    marginVertical: 2,
  },
  footerCompany: {
    color: '#e6e6ff',
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
  },
  imageupload:
  {
    width: IMAGE_SIZE * 4.2/2.2,
    height: IMAGE_SIZE * 1.9,
    alignSelf: 'flex-end',
    marginTop: -100,
    position: 'relative',
    marginBottom:-15,
    marginRight:-13,
 },
  dottedimage:
   {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  dashedOutline: 
  {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    borderWidth: 0,
    borderStyle: 'dashed',
    borderColor: '#4A4AFF',
    borderRadius: 12,
    zIndex: 2,
    justifyContent: 'center',
    alignItems: 'center',
    pointerEvents: 'none',
  },
  blueName:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#323EB1',
    width: '100%',
    paddingVertical: 9,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    elevation: 2,

  },
  infoCard:{
    backgroundColor: '#FFF8E6',
    padding: 15,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    marginTop: 20,
    width: '100%',
    alignSelf: 'center',
    elevation: 4,
    alignItems: 'flex-start',

  },
  
});
