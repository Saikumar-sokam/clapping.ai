import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import {
  View,
  Text,
  Dimensions,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';

import Swiper from 'react-native-swiper';
import { RootStackParamList } from '../../App';
import { useNavigation } from '@react-navigation/native';


const { width, height } = Dimensions.get('window');

const AppTourScreen: React.FC<any> = () => {
type StackNavProp = NativeStackNavigationProp<RootStackParamList>;
  const navigation = useNavigation<StackNavProp>();
  const handleNext = () => {
    // navigation.navigate('Home');
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
    <Swiper style={styles.swiperWrapper} loop={false} showsPagination={true}>
      {/* Slide 1 */}
      <View style={styles.slide}>
        <Text style={styles.clapTitle}>Clap in just 3 Seconds</Text>
        <View style={styles.imageBlock}>
        <ImageBackground
          source={require('../../assets/images/first-slide.png')}
          style={styles.image}
        
        />
        </View>
        <Text style={styles.tagLine}>Recognize your coworker's strengths</Text>
      </View>

      {/* Slide 2 */}
      <View style={styles.slide}>
        <Text style={styles.clapTitle}>Add more meaning to the Clap</Text>
        <View style={styles.imageBlock}>
        <ImageBackground
          source={require('../../assets/images/second-slide.png')}
          style={styles.image}         
        />
        </View>
        <Text style={styles.tagLine}>Recognize your coworker's strengths</Text>
      </View>

      {/* Slide 3 */}
      <View style={styles.slide}>
        <Text style={styles.clapTitle}>Receive clap cards from your colleagues</Text>
        <View style={styles.imageBlock}>
        <ImageBackground
          source={require('../../assets/images/third-slide.png')}
          style={styles.image}         
        />
        </View>
        <Text style={styles.tagLine}>Recognize your coworker's strengths</Text>
      </View>

      {/* Slide 4 */}
      <View style={styles.slide}>
        <Text style={styles.clapTitle}>Receive clap cards from your colleagues</Text>
        <View style={styles.imageBlock}>
        <ImageBackground
          source={require('../../assets/images/fourth-slide.png')}
          style={styles.image}/>
          </View>
            <Text style={styles.tagLine}>Recognize your coworker's strengths</Text>

         <TouchableOpacity style={styles.nexButton} onPress={handleNext}>
          <View style={styles.buttonContent}>
            <Text style={styles.buttonText}>Next</Text>
            <Image source={require('../../assets/images/right-arrow.png')} style={styles.rightarrow}/>
        </View>
        </TouchableOpacity>

      </View>
      {/* Final Slide (optional) */}
    </Swiper>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  swiperWrapper: {},
  slide: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    // backgroundColor: '#FFFDF7',
    paddingHorizontal:10,
    paddingTop:'12%',
    position:'relative',
  },
  clapTitle: {
    fontSize:14, 
    color: '#333',
    textAlign: 'left',
    width: '100%',
    fontFamily: 'Poppins-SemiBold',
    marginBottom: 15,
    paddingLeft:10,
    // marginBottom: 20,
  },

  imageBlock:{
    width: '100%',   
  },

  image: {
    width: '100%',
    height: Dimensions.get('window').height * 0.65,
    resizeMode:'contain',
    
    // marginBottom: 20,
  },
  tagLine: {
    color: '#333',
    fontSize:13,
    marginTop: 10,
    textAlign: 'center',
    fontFamily:'Poppins-Regular',
    // marginTop: 10,
  },
  nexButton: {

    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    position:'absolute',
    right:0,
    bottom:0,
    // marginTop: 30,
  },
  buttonText: 
  {
    color: '#EF5350',
    fontSize:18,
    fontFamily:'Poppins-Bold',
    
  },
  subText: {
    fontSize: 18,
    fontFamily:'Poppins-SemiBold',
    color: '#fff',
  },
  rightarrow:
  {
   width: 10, 
   height: 15,
   marginLeft:10,
   marginTop:-5,
  },
buttonContent:
{
flexDirection:'row',
alignItems:'center',
justifyContent:'center',

},
  
});

export default AppTourScreen;
