import React, { useState, useEffect } from 'react';
import { adjust } from '../utils/common';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  Image,
  StyleSheet,
  ScrollView,
  ImageBackground,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppFooter from '../components/AppFooter';
import { getRoles } from '../services/common';
import { RootStackParamList } from '../../App';


const { width, height } = Dimensions.get('window');
const Mystory: React.FC = () => {
  const [selectedCardId, setSelectedCardId] = useState<number | null>(null);
  const [layoutMode, setLayoutMode] = useState<'column' | 'row' | 'columnwithbutton'>('column');
  const [isChecked, setIsChecked] = useState(false);
  const [isChecked1, setIsChecked1] = useState(false);
  const [roles, setRoles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  type StackNavProp = NativeStackNavigationProp<RootStackParamList>;
  const navigation = useNavigation<StackNavProp>();
  const { width, height } = Dimensions.get('window');

  useEffect(() => {
    
    // Update every minute
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 60000);

    return () => clearInterval(timer); // cleanup on unmount
  }, []);
  // Format Date (e.g., 29 Jul 2025)
  const formattedDate = currentDateTime.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  // Format Time (e.g., 3:45 PM)
  const formattedTime = currentDateTime.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });


  useEffect(() => { getRolesData(); }, []);

  const getRolesData = async () => {
    try {
      const response = await getRoles();
      if (response.result?.roles) {
        setRoles(response.result.roles);
      } else {
        setRoles([]);
      }
    } catch (error) {
      console.error('API error:', error);
    } finally {
      setLoading(false);
    }
  };
  const handleCardPress = () => {
    setIsChecked((prev) => !prev); // toggle card select
  };
  return (

    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground
        source={require('../../assets/images/bg-image2.jpg')}
        style={styles.background}
        resizeMode="cover"
      >
        {/* Toggle buttons */}
        <View style={styles.toggle}>

          <TouchableOpacity onPress={() => setLayoutMode('columnwithbutton')}>
            <Image
              source={require('../../assets/images/verticalcardview.png')}
              style={{ opacity: layoutMode === 'columnwithbutton' ? 1 : 0.5 }}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setLayoutMode('row')}>
            <Image
              source={require('../../assets/images/rowviewbutton.png')}
              style={{ opacity: layoutMode === 'row' ? 1 : 0.5 }}
            />
          </TouchableOpacity>

          {/* <TouchableOpacity onPress={() => setLayoutMode('column')}>
            <Image
              source={require('../../assets/images/columnviewbutton.png')}
              style={{ opacity: layoutMode === 'column' ? 1 : 0.5 }}
            />
          </TouchableOpacity> */}
        
        </View>

        {/* Card area */}
        
        <ScrollView style={styles.scrollcontainer}>
          {/* ---------- Column View ---------- */}
          {layoutMode === 'column' && (
            <View style={styles.columnstyle}>

              <View style={styles.bannerimage1}>
                <Image source={require('../../assets/images/bannerforprinting.png')} style={styles.bannerimage} />
              </View>

              <View style={styles.rowContainer}>
                <View style={styles.checkboxContainer}>
                  {/* <Text style={styles.checkboxLabel}>
                    {isChecked1 ? 'DeSelect All' : 'Select All'}
                  </Text> */}  
                  {/* above code is for selecting the cards */}
                </View>
                <View style={styles.dateTimeRow}>
                  <Text style={styles.dateLabel}>{formattedDate}</Text>
                  <Text style={styles.timeLabel}>{formattedTime}</Text>
                </View>
              </View>

              {/* Card 1 */}

              <TouchableOpacity onPress={handleCardPress} activeOpacity={0.9}>
                <View style={styles.card1}>
                  <View style={styles.checkboxContainer}>
                    <Text style={styles.checkboxLabel}>
                      {isChecked ? 'Selected' : 'Tap card to select'}
                    </Text>
                  </View>
                  <Text style={styles.title1}>Your debugging{'\n'}saved the day.</Text>
                  <Text style={{ color: '#EF5350', fontFamily: 'Poppins-Bold', marginTop: 30, fontSize: 16, marginLeft: 10, }}>
                    Clapped By :
                  </Text>
                  <Text style={{ textAlign: 'left', fontSize: 14, color: '#333', fontFamily: 'Poppins-Medium', marginVertical: 5, marginLeft: 10 }}>
                    Rakesh,{"\n"}Sr. Manager,{"\n"}Microsoft
                  </Text>
                  <View style={styles.uploadContainer1}>
                    <Image
                      source={require('../../assets/images/userimage1.png')}
                      style={{ width: 300, height: 270, marginBottom: 50, marginLeft: 40 }}/>
                  </View>
<View style={styles.footer}>
                    <Text style={styles.footerName}>Tanya Kapoor Singh</Text>
                    <Text style={styles.footerCompany}>Clapping.me</Text>
                  </View>
                </View>
              </TouchableOpacity>

              {/* Card 1 */}
              <TouchableOpacity onPress={handleCardPress} activeOpacity={0.9}>
                <View style={styles.card1}>
                  <View style={styles.checkboxContainer}>
                    <Text style={styles.checkboxLabel}>
                      {isChecked ? 'Selected' : 'Tap card to select'}
                    </Text>
                  </View>

                  <Text style={styles.title1}>Your debugging{'\n'}saved the day.</Text>
                  <Text style={{ color: '#EF5350', fontFamily: 'Poppins-Bold', marginTop: 30, fontSize: 20, marginLeft: 10 }}>
                    Clapped By :
                  </Text>
                  <Text style={{ textAlign: 'left', fontSize: 20, color: '#333', fontFamily: 'Poppins-Medium', marginVertical: 5, marginLeft: 10 }}>
                    Rakesh,{"\n"}Sr. Manager,{"\n"}Microsoft
                  </Text>

                  <View style={styles.uploadContainer1}>
                    <Image
                      source={require('../../assets/images/userimage1.png')}
                      style={{ width: 300, height: 270, marginBottom: 50, marginLeft: 40 }}
                    />
                  </View>

                  <View style={styles.footer}>
                    <Text style={styles.footerName}>Tanya Kapoor Singh</Text>
                    <Text style={styles.footerCompany}>Clapping.me</Text>
                  </View>
                </View>
              </TouchableOpacity>

            </View>
          )}

          {/* ---------- Row View ---------- */}
          {layoutMode === 'row' && (
            <>
              <View style={styles.dateTimeRow}>
                <Text style={styles.dateLabel}>{formattedDate}</Text>
                <Text style={styles.timeLabel}>{formattedTime}</Text>
              </View>

              <View style={styles.rowstyle}>
                <View style={styles.card2}>
                  <Text style={styles.title2}>Your debugging{'\n'}saved the day.</Text>
                  <Text style={styles.label2}>Clapped By :</Text>
                  <Text style={styles.clapper2}>
                    Rakesh,{"\n"}Sr. Manager,{"\n"}Microsoft
                  </Text>
                  <View style={styles.uploadContainer2}>
                    <Image
                      source={require('../../assets/images/userimage1.png')}
                      style={{ width: 100, height: 90, marginBottom: 190, marginLeft: 40 }}
                    />
                  </View>
                  <View style={styles.footer2}>
                    <Text style={styles.footerName2}>Tanya Kapoor Singh</Text>
                    <Text style={styles.footerCompany2}>Clapping.me</Text>
                  </View>
                </View>
                <View style={styles.card2}>
                  <Text style={styles.title2}>Your debugging{'\n'}saved the day.</Text>
                  <Text style={styles.label2}>Clapped By :</Text>
                  <Text style={styles.clapper2}>
                    Rakesh,{"\n"}Sr. Manager,{"\n"}Microsoft
                  </Text>
                  <View style={styles.uploadContainer2}>
                    <Image
                      source={require('../../assets/images/userimage1.png')}
                      style={{ width: 100, height: 90, marginBottom: 190, marginLeft: 40 }}
                    />
                  </View>
                  <View style={styles.footer2}>
                    <Text style={styles.footerName2}>Tanya Kapoor Singh</Text>
                    <Text style={styles.footerCompany2}>Clapping.me</Text>
                  </View>
                </View>
</View>
            </>
          )}
          {/* ---------- Column with Button ---------- */}
          {layoutMode === 'columnwithbutton' && (
            <View style={styles.columnstyle}>
              <View style={styles.dateTimeRow}>
                <Text style={styles.dateLabel}>{formattedDate}</Text>
                <Text style={styles.timeLabel}>{formattedTime}</Text>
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
                    style={styles.userImage}
                  />
                </View>

                <View style={styles.footer}>
                  <Text style={styles.footerName}>Tanya Kapoor Singh</Text>
                  <Text style={styles.footerCompany}>Clapping.me</Text>
                </View>
              </View>

              <View style={styles.cardbutton}>
                <TouchableOpacity
                  style={styles.clapbackbutton}
                  onPress={() => Alert.alert('Take Action pressed')}>
                  <Text style={styles.clapbackButtonText}>Give a clap back to a colleague</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Footer nav */}
        {/* <AppFooter /> */}
        {!(layoutMode === 'column' && isChecked) && <AppFooter/>}

        {/* Bottom action bar */}
        {isChecked && (
          <View style={styles.footercard}>

            <TouchableOpacity
              style={styles.downloadButton}
              onPress={() => navigation.navigate('Cardslist')}>
              <Text style={styles.downloadButtonText}>Print My Praise (1)</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.downloadButton}>
              <Image
                source={require('../../assets/images/download.png')}
                style={{ width: 22, height: 22 }}
              />
            </TouchableOpacity>

            <TouchableOpacity style={styles.downloadButton}>
              <Image
                source={require('../../assets/images/print.png')}
                style={{ width: 22, height: 22 }}
              />
            </TouchableOpacity>

            <TouchableOpacity style={styles.downloadButton}>
              <Image
                source={require('../../assets/images/share.png')}
                style={{ width: 22, height: 22 }}
              />
            </TouchableOpacity>
          </View>
        )}
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Mystory;

const styles = StyleSheet.create({
userImage: 
{
    width: width * 0.7,       // 80% of screen width
    height: width * 0.71,     // proportional height (maintains aspect ratio)
    marginBottom: 31,
    borderRadius: 12,
    marginLeft:24,
    resizeMode: 'contain',
},

  bannerimage1:
  {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    height: adjust(100),
    width: '100%',
    paddingHorizontal: 10,
    borderRadius: 12,
    overflow: 'hidden',
  },
  bannerimage:
  {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
    paddingHorizontal: 10,
  },
  downloadButtonText:
  {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    textAlign: 'center',
  },

  clapbackbutton:
  {
    backgroundColor: '#EF5350',
    marginTop: 5,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    height:'auto',
    alignSelf: 'center',
    marginBottom: 1,
    width: '100%',
  },
  cardbutton:
  {
    height: Math.round(height * 0.65),
    marginBottom: 100,
    width: '100%',
    alignSelf: 'center',
  },

  container: {
    flex: 1,
    padding: 30,
    justifyContent: 'center',

    // backgroundColor: '#fff',
  },
  buttoncancel: {
    width: '45%',
    textAlign: 'center',
  },
  rowContainer:
  {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    marginVertical: 5,
  },

  downloadButton: {
    backgroundColor: '#EF5350',
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    height: 40,
    alignSelf: 'center',
    marginBottom: 10,
  },
  clapbackButtonText:
  {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    textAlign: 'center',
    height: 25,
    margin:5,
  },

  // background image styles  
  background:
  {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',

  },
  cardContent: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    color: '#fff'
  },
  description: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#F25855',
    paddingVertical: 10,
    borderRadius: 30,
    alignItems: 'center',
    width: '30%',


  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },

  scrollcontainer:
  {
    paddingBottom: 60,
    marginRight: 0,
    width:'90%',
  },

  // card css   
  card1:
  {
    backgroundColor: '#FFF5E5',
    borderRadius: 16,
    padding: 8,
    margin: 8,
    elevation: 4,
    overflow: 'hidden',
    width: '100%',
    alignSelf: 'center',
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
    fontWeight: 'bold',
    marginTop: 30,
    fontSize: 17,
    marginLeft: 10,
  },
  clapper1: {
    textAlign: 'left',
    fontSize: 18,
    color: '#333',
    fontWeight: '700',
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
    fontFamily: 'Poppins-Bold',
    fontSize: 21,
    marginLeft: 10,
  },
  footerCompany: {
    color: '#fff',
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    marginLeft: 10,
    marginBottom: 10,
  },
  rowstyle:
  {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 10,
  },

  // card css for row style  

  uploadContainer2: {
    marginTop: -60,
    marginBottom: 0,
  },
  card2:
  {
    backgroundColor: '#FFF5E5',
    borderRadius: 16,
    padding: 6,
    margin: 6,
    elevation: 4,
    overflow: 'hidden',

  },
  title2: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
    textAlign: 'left',
    marginVertical: 10,
    marginLeft: 10,
  },
  label2: {
    color: '#EF5350',
    fontWeight: 'bold',
    marginTop: 10,
    fontSize: 10,
    marginLeft: 10,
  },
  clapper2: {
    textAlign: 'left',
    fontSize: 10,
    color: '#333',
    fontWeight: '700',
    marginVertical: 5,
    marginLeft: 10,
  },

  //  userimage2:
  // {
  //     position: 'relative',
  //     height: 220,
  //     justifyContent: 'center',
  //     alignItems: 'center',
  //   }, 



  footer2: {
    backgroundColor: '#323EB1',
    width: '120%',
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: 'flex-start',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    marginTop: -190,
    margin: -20,
  },
  footerName2: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
    marginLeft: 10,
  },
  footerCompany2: {
    color: '#fff',
    fontSize: 10,
    marginLeft: 10,
    marginBottom: 10,
  },
  rowstyle2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 10,
  },
  dateTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 1,
    paddingHorizontal: 10,
    gap: 9,

  },

  dateLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#EF5350',
    marginRight: 10,
  },

  timeLabel: {
    fontSize: 16,
    color: '#555',
  },
  toggle:
  {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginLeft: adjust(200),
    marginTop: 10,
    marginBottom: 10,
    gap: 5,
  },
  columnstyle:
  {
    flexDirection: 'column',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginLeft: 6,
    marginBottom: 12,
  },
  checkboxLabel:
  {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  footercard:
  {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    width: '100%',
    paddingBottom: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#333',
    shadowOffset: { width: 2, height: 1 },
    elevation: 6,
  }
});

