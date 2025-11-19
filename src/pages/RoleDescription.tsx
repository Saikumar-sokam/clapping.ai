import * as  React  from 'react';
import  { useState, useEffect,useCallback  } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
  FlatList,
  
  ActivityIndicator,
  BackHandler
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import LinkedInModal from '@gcou/react-native-linkedin';
import { WebView } from 'react-native-webview';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { CommonActions } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ImageBackground } from 'react-native';
import jestConfig from '../../jest.config';
import { getRoles } from '../services/common';
import NoData from '../components/Nodata';
import { StackNavigationProp } from '@react-navigation/stack';
import { adjust } from '../utils/common';
import { useRegistration } from '../context/RegistrationContext';
import { ScrollView } from 'react-native-gesture-handler';
    type StackNavProp = NativeStackNavigationProp<RootStackParamList>;
    
const RoleDescription: React.FC = () => {
  const [selectedOption, setSelected] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<StackNavProp>();
  // type NavigationProp = StackNavigationProp<RootStackParamList, 'RoleSelection'>
//  const navigation = useNavigation<RoleSelectionNavigationProp>();
  const [roles, setRoles] =  useState<any[]>([]);
const { roleId, setRoleId } = useRegistration();
 

  useEffect(() => {
    getRolesData();
  }, []);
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

   const handleNext = () => {
    if (selectedOption !== null) {
      // Proceed to next screen
      console.log('Selected Role ID:', selectedOption);
    }
    navigation.navigate('Registration');
    };

  const handleCancel = () => {
  Alert.alert(
    'Confirm Cancel',
    'Are you sure you want to cancel?',
    [
      {
        text: 'No',
        onPress: () => console.log('Cancel dismissed'),
        style: 'cancel',
      },
      {
        text: 'Yes',
        onPress: () => {
          setSelected(null);
          navigation.navigate('Login');
        },
        style: 'destructive',
      },
    ],
    { cancelable: false }
  );
};
   useFocusEffect(
      useCallback(() => {
        const onBackPress = () => {
          
          return true;
        };
  
        const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
  
        return () => {
          subscription.remove(); 
        };
    }, [])
  );

return (
  <ScrollView>
  <ImageBackground
    source={require('../../assets/images/role1.jpg')} // ✅ replace with your image path
    style={styles.background}
    resizeMode="cover">
      
      <View style={styles.header}>
        <Image
          source={require('../../assets/images/clapping-icon.png')} // Replace with your path
          style={styles.clapIcon}
        />
        <View>
          <Text style={styles.heading}>Clapping.me</Text>
        </View>
      </View>

      <View style={styles.questions}>
          <Text style={styles.question}>What best describes your role ?</Text>
          {/* radio button starts */}
<View style={{ marginTop: 20, paddingHorizontal: 5,}}>
  {roles?.length > 0 ? (roles?.map((data:any) => (
    <TouchableOpacity
      key={data.role_id}
      style={styles.optionContainer}
      onPress={() => setRoleId(data.role_id)}
    >
      <View style={styles.radioCircle}>
        {roleId === data.role_id && <View style={styles.selectedRb} />}
      </View>
      <Text style={styles.optionText}>{data.role_name}</Text>
    </TouchableOpacity>
  ))):(
  <NoData message="No Data Found" />
)}
</View>
{/* radio buttons */}
        </View>
        
    
  <View style={styles.overlay}>
      <View style={{ marginVertical: 30 }} />
      <View style={styles.containerbutton}>

  <TouchableOpacity
          style={[styles.buttonRow, { backgroundColor: '#ffff',borderWidth:1, borderColor:'#EF5350', borderRadius: 8, marginRight: 10, marginBottom:5,}]}
          onPress={() => navigation.goBack()}>
        <Text style={{ color: '#EF5350', fontSize: adjust(18), fontFamily:'Poppins-bold', alignItems:'center'  }}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.buttonRow, { backgroundColor: '#EF5350',borderRadius: 8, opacity: roleId ? 1 : 0.5,marginBottom:5, }]}
           disabled={!roleId}
          onPress={handleNext }>
        <Text style={{ color: 'white', fontSize:adjust(18),fontFamily:'Poppins-bold',alignItems:'center'  }}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
    
  </ImageBackground>
  </ScrollView>
);
};

export default RoleDescription;
const styles = StyleSheet.create({
questions:
{
  marginLeft:12,
  fontFamily: 'Poppins-Bold',
},
container: 
  {
    flex: 1,
    padding: 30,
    justifyContent: 'center',
    
    // backgroundColor: '#fff',
  },
  buttoncancel:{
    width: '45%',
    textAlign: 'center',
},
  heading: {
    fontSize: 35,
    fontWeight: 'bold',
    color: '#222',
    marginTop:40,
  },
buttonRow:{
    width: '49%',
    padding: 15,
    alignItems: 'center',

    // flexDirection: 'row',
    // justifyContent: 'space-between',
    // gap: 10,
},

// background image styles  
background:
{
  flex:1,
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
  height: '50%',
  backgroundColor: '#FFFDF7',
  

},
overlay: {
  // backgroundColor: 'rgba(255, 255, 255, 0.85)', // Semi-transparent white
  // padding: 30,
  // borderRadius: 16,
  flex:1,
  justifyContent: 'center',
},
containerbutton:
{
  flexDirection: 'row',
  justifyContent: 'center',
  paddingHorizontal: 20,
  fontFamily: 'poppins-bold',
},
question:
{
    fontSize: adjust(20),
    marginTop: 290,
    fontFamily:'Poppins-Bold',
},
buttoncolor:
{
  backgroundColor: '#EF5350', 
  fontSize: 40,
},


clapIcon:
{
  width: 60,
  height: 60,
  marginRight: 10,
  marginTop:30,
},
header: {
    flexDirection: 'row', // Horizontal layout
    alignItems: 'center',
    padding: 16,
  },
optionContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 20,
},

radioCircle: {
  height: 24,
  width: 24,
  borderRadius: 12,
  borderWidth: 2,
  borderColor: '#EF5350',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: 12,
},

selectedRb: {
  width: 12,
  height: 12,
  borderRadius: 6,
  backgroundColor: '#EF5350',
},
optionText: 
{
  fontSize: 15,
  color: '#000',
  fontFamily: 'Poppins-Medium',
},
});
