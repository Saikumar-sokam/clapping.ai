import React, { useState, useRef, useEffect } from 'react';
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
    ActivityIndicator
} from 'react-native';
import LinkedInModal from '@gcou/react-native-linkedin';
import { WebView } from 'react-native-webview';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CommonActions } from '@react-navigation/native';
import App, { RootStackParamList } from '../../App';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ImageBackground } from 'react-native';
import jestConfig from '../../jest.config';
import { getRoles } from '../services/common';
import NoData from '../components/Nodata';
import { FeMerge } from 'react-native-svg';
import HomeScreen from './Home';
import Roledescription from './RoleDescription';
import { ScrollView } from 'react-native';
import AppFooter from '../components/AppFooter';
// import Sendinvite from './Sendinvite';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
// import Checkbox from 'react-native-paper/lib/typescript/components/Checkbox/Checkbox';
// import CheckBox from '@react-native-community/checkbox';
// import CheckBox from 'expo-checkbox';
import { Checkbox } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dimensions } from 'react-native';

// import Filters from '../../assets/images/filters.svg';




const Drawer = createDrawerNavigator();
const Events: React.FC = () => {
    const [selectedOption, setSelected] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);
    type StackNavProp = NativeStackNavigationProp<RootStackParamList>;
    const navigation = useNavigation<StackNavProp>();
    const [roles, setRoles] = useState<any[]>([]);
    const [layoutMode, setLayoutMode] = useState<'column'| 'row'>('column');
    const [isChecked, setIsChecked] = useState(false);
    const [isChecked1, setIsChecked1] = useState(false);
    const [currentDate, setCurrentDate] = useState('');
const [currentTime, setCurrentTime] = useState('');

//     useEffect(() => {
//   const updateDateTime = () => {
//     const now = new Date();
//     const dateOptions = { day: '2-digit', month: 'short', year: 'numeric' };
//     const timeOptions = { hour: 'numeric', minute: '2-digit', hour12: true };

//     setCurrentDate(now.toLocaleDateString('en-GB', dateOptions));
//     setCurrentTime(now.toLocaleTimeString('en-US', timeOptions));
//   };

//   updateDateTime(); // set initially
//   const interval = setInterval(updateDateTime, 60000); // update every minute

//   return () => clearInterval(interval); // cleanup
// }, []);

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
 const handleCancel = () => {
        setSelected(null);
        Alert.alert('Cancelled');
    };

    const handleCardPress = () => {
  setIsChecked(prev => !prev); // toggles checkbox on card press
};


// Handler for Create Event button
const onPress = () => {
    // Navigate to the Create Event screen or show an alert
    Alert.alert('Create Event button pressed');
};

return (
        // <View style={styles.header}>
<SafeAreaView style={{flex:1}}>
        <ImageBackground
            source={require('../../assets/images/bg-image2.jpg')} 
            style={styles.background}
            resizeMode='cover'>


{/* Checkbox on top */}
<View style={styles.topmenu}>

<View style={styles.toggle}>
<TouchableOpacity onPress={()=>setLayoutMode('row')}>
   <Text style={{fontFamily:'Poppins-Medium', fontSize:14, marginRight:10}} >Overall</Text>
</TouchableOpacity>

<TouchableOpacity onPress={()=>setLayoutMode('column')}>
            <Text style={{fontFamily:'Poppins-Medium', fontSize:14, marginRight:10, // active vs inactive color
      opacity: layoutMode === 'column' ? 1 : 0.5, }}>Monthly</Text>
</TouchableOpacity>

        <TouchableOpacity onPress={()=>setLayoutMode('column')}>
            <Text style={{fontFamily:'Poppins-Medium', fontSize:14, marginRight:10, // active vs inactive color
      opacity: layoutMode === 'column' ? 1 : 0.5, }}>Yearly</Text>
        </TouchableOpacity>
        </View>

<TouchableOpacity style={styles.filterrow}>
<Text style={styles.filtername}>Filter</Text>
<Image source={require('../../assets/images/filters.png')} style={{height: 42, width: 51}} />
{/* <Filters width={50} height={50}/> */}
</TouchableOpacity>

</View>

{/* card view */}

                
                

<ScrollView style={styles.scrollcontainer}>

  

{/*----------- code starts for columnview here -----------*/}

{/* rendering column or row layout */}

{layoutMode === 'column' ? (
<View style={styles.columnstyle}>

    {/* Render your column cards here */}

{/* Checkbox on top */}

<View style={styles.rowContainer}>
<View style={styles.checkboxContainer}>
          <Text style={styles.checkboxLabel}>
            {isChecked1 ? 'Overall' : 'Monthly'}
          </Text>
        </View>

{/* Date and time */}
    <View style={styles.eventsHeader}>
      <Text style={styles.eventname}>Events List</Text>
      <Text style={styles.eventbuttontxt}>Create Event</Text>
    </View>  
</View>


 {}
  </View>

) : (
  <>

    {/* Date and time */}

    <View style={styles.eventsHeader}>
      <Text style={styles.eventname}>Events List</Text>
      <TouchableOpacity style={styles.button} onPress={ onPress }>
        <Text style={styles.buttonText}>Create Event</Text>
      </TouchableOpacity>
    </View>  
<View style={styles.rowstyle}>
      {
<View style={styles.card2}>
{/* Title */}
<View style={styles.eventdetails}>
<Image source={require('../../assets/images/scanner1.png')} style={{ width: 50, height: 50,}} />
      <Text style={styles.title2}>Event Name</Text>
      </View>
      <View style={styles.lables}>
      <Image source={require('../../assets/images/qrcodelable.png')} style={{ width: 70, height: 32,}} />
      <Image source={require('../../assets/images/claplable.png')} style={{ width: 70, height: 32,}} />
      </View>
{/* Date and time */}
    <View style={styles.dateTimeRow}>
      <Text style={styles.dateLabel}>{currentDate}</Text>
      <Text style={styles.timeLabel}>{currentTime}</Text>
    </View>  
</View>

}

  {
    }
     
    </View>
  </>
)}

{/* rendering column or row layout */}

{/* starts code here */}

</ScrollView>

<AppFooter/>
{/* Show Download Button only if selected */}
        {isChecked && (
          <View style={styles.footercard}>
          <TouchableOpacity style={styles.downloadButton} onPress={() => navigation.navigate('Cardslist')}>
            <Text style={styles.downloadButtonText}>Print My Praise (1)</Text>
          </TouchableOpacity>

           <TouchableOpacity style={styles.downloadButton} >
            <Image source={require('../../assets/images/download.png')}style={{width:22,height:22}}></Image>
          </TouchableOpacity>

<TouchableOpacity style={styles.downloadButton}>
<Image source={require('../../assets/images/print.png')}style={{width:22,height:22}}></Image>
</TouchableOpacity>

<TouchableOpacity style={styles.downloadButton}>
<Image source={require('../../assets/images/share.png')}style={{width:22,height:22}}></Image>
</TouchableOpacity>

          </View>
        )}

</ImageBackground>
</SafeAreaView>

);
};

export default Events;

const styles = StyleSheet.create({
eventbuttontxt:
{
fontFamily:'Poppins-Medium',
},

eventname:
{
    fontSize: 16,
    fontFamily: 'Poppins-Bold',
    marginLeft: 10,
},

dateTimeRow:
{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 5,
    paddingHorizontal: 10,
    marginLeft:120,
},

lables:
{
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginLeft:140,
    gap:5,
    marginBottom:20,
  },


eventdetails:
{
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginVertical: 5,
    marginRight:140,
    marginBottom:0,
  },
topmenu:
{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
toggleText:
{
    fontFamily:'Poppins-Medium',
    backgroundColor:'red',
},
activeButton:{
    backgroundColor:'red',
},

filterrow:
{
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'flex-end',
    gap:1,
},
  filtername:
    {
        fontFamily:'Poppins-Medium',
        fontSize:14,
        color:'#333',
       marginRight:9,
        marginLeft:50,
        marginBottom:7,
        alignItems:'center',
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
    flexDirection:'row',
    alignItems: 'center',
    justifyContent:'space-between',
    paddingHorizontal: 15,
    marginVertical: 5,
  },

downloadButton: {
    backgroundColor: '#EF5350',
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    height:40,
    alignSelf: 'center',
  },
  downloadButtonText: {
    color: '#fff',
    
    fontSize: 14,
    fontFamily:'Poppins-Medium'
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
    color:'#fff'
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
    width:'40%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 13,
    width:'auto',
    fontFamily:'Poppins-Medium',
  },
scrollcontainer: {
    paddingHorizontal: 10,
    
  },
 
// card css   
card1:
{
    backgroundColor: '#FFF5E5',
    borderRadius: 16,
    padding: 8,
    margin:8,
    elevation:4,
    overflow: 'hidden',
    width:'90%',
}, 
title1: {
    fontSize: 30,
    fontFamily:'Poppins-Bold',
    color: '#222',
    textAlign: 'left',
    marginVertical: 5,
    marginLeft:10,
  },
  label1: {
    color: '#EF5350',
    fontWeight: 'bold',
    marginTop: 30,
    fontSize:17,
    marginLeft:10,
  },
clapper1: {
    textAlign: 'left',
    fontSize: 18,
    color: '#333',
    fontWeight: '700',
    marginVertical: 5,
    marginLeft:10,
  },
uploadContainer1: {
    marginTop: 20,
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
    margin:-20,
  },
  footerName: {
    color: '#fff',
    fontFamily:'Poppins-Bold',
    fontSize: 21,
    marginLeft:10,
  },
  footerCompany: {
    color: '#fff',
    fontFamily:'Poppins-Regular',
    fontSize: 16,
    marginLeft:10,
    marginBottom:10,
  },
  rowstyle: {
  flexDirection: 'row',
  
  justifyContent: 'space-between',
  padding: 10,
},

// card css for row style  

uploadContainer2: {
    marginTop: 0,
    marginBottom: 0,
  },
card2:
{
    backgroundColor: '#FFF5E5',
    borderRadius: 16,
    padding: 6,
    margin:6,
    elevation:4,
    overflow: 'hidden',
    width:'97%',
    alignItems:'center',
    // height:100,
}, 
title2:
{
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    textAlign: 'left',
    marginVertical: 10,
    marginLeft:10,
  },
  label2: {
    color: '#EF5350',
    fontWeight: 'bold',
    marginTop: 10,
    fontSize:10,
    marginLeft:10,
  },
clapper2: {
    textAlign: 'left',
    fontSize: 10,
    color: '#333',
    fontWeight: '700',
    marginVertical: 5,
    marginLeft:10,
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
    margin:-20,
  },
  footerName2: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
    marginLeft:10,
  },
  footerCompany2: {
    color: '#fff',
    fontSize: 10,
    marginLeft:10,
    marginBottom:10,
  },
  rowstyle2: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  padding: 10,
},
eventsHeader:
{
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginVertical: 0,
  paddingHorizontal: 1,
},

dateLabel: {
  fontSize: 12,
  fontFamily: 'Poppins-Medium',
  color: '#333',
  marginRight: 5,
},

timeLabel: 
{
  fontSize:12,
  color: '#333',
  fontFamily:'Poppins-Medium',
},
toggle:
{
  flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop:10,
    marginBottom:10,
    backgroundColor:'#FBD3CD',
    padding:8,
    borderRadius: 50,
},
columnstyle:
{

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
    flexDirection:'row',
    justifyContent:'space-between',
    backgroundColor:'#fff',
    width:'100%',
    paddingBottom:10,
   paddingHorizontal:20,
    alignItems:'center',
    shadowColor:'#333',
    shadowOffset:{width:2, height:1},
    elevation:6,
  }
});

