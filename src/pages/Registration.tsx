import React, { useEffect,useState, useRef,useCallback } from 'react';
import { View,Text,TouchableOpacity,Alert,Image,StyleSheet,ImageBackground,ScrollView,} from 'react-native';
import { PaperProvider, TextInput as PaperTextInput } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { Formik, type FormikHelpers } from 'formik';
import * as Yup from 'yup';
import { RouteProp, useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ToastService } from '../utils/ToastService';
import { updateProfile,getUserDetails } from '../services/common';
import { useRegistration } from '../context/RegistrationContext';
import { adjust } from '../utils/common';
// type RegistrationRouteProp = RouteProp<RootStackParamList, 'Registration'>;
type StackNavProp = NativeStackNavigationProp<RootStackParamList>;
const Registration: React.FC = () => {
    const { firstName, lastName,companyName,designation ,setFirstName, setLastName, setCompanyName,setDesignation } = useRegistration();
 const [userId, setUserId] = useState<number | null>(null);
//  const route = useRoute<RegistrationRouteProp>();
 const [submitting, setSubmitting] = useState(false);
  console.log('Registration context:', firstName);
//  const [firstName, setFirstName] = useState<String | null>(null);
//  const [lastName, setLastName] = useState<String | null>(null);

const navigation = useNavigation<StackNavProp>();
type DetailsValues = { firstName: string; lastName: string; companyName: string; designation:string;};
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedId = await AsyncStorage.getItem('clapUserId');
        if (storedId) {
          const idNum = parseInt(storedId, 10);
          setUserId(idNum);

          const userDetails = await getUserDetails(idNum);
          if (userDetails) {
            if (userDetails.firstName) setFirstName(String(userDetails.firstName));
            if (userDetails.lastName) setLastName(String(userDetails.lastName));
            // if (userDetails.companyName) setCompanyName(String(userDetails.companyName));
            // if (userDetails.designation) setDesignation(String(userDetails.designation));
          }
        }
      } catch (err) {
        console.error('Failed to load user details:', err);
      }
    };
    fetchData();
  }, [setFirstName, setLastName]);
 const handleFormSubmit = useCallback(
    async (vals: DetailsValues, formikHelpers: FormikHelpers<DetailsValues>) => {
      if (submitting) return;         // prevent double taps
      setSubmitting(true);
      try {
        // sanitize
        const f = vals.firstName.trim();
        const l = vals.lastName.trim();
        const a = vals.companyName.trim();
        const c = vals.designation.trim();

        if (!f || !l || !a|| !c) return;   // Yup should handle, this is extra safety

        // persist to context
        setFirstName(f);
        setLastName(l);
        setCompanyName(a);
        setDesignation(c)

        // go next
        // @ts-ignore
        navigation.navigate('Samplecard');
      } finally {
        setSubmitting(false);
        formikHelpers.setSubmitting(false);
      }
    },
    [submitting, setFirstName, setLastName, setCompanyName,setDesignation, navigation]
  );
 const handleSubmit = async (values: any) => {
    const payload = {
      firstName: values.firstName,
      lastName: values.lastName,
      company_Name: values.companyName,
      designation: values.designation,
      user_id:userId
    };
    setFirstName(values.firstName);
          setLastName(values.lastName);
          setDesignation(values.designation);
          setCompanyName(values.companyName)
  try {
      const resp=await updateProfile(payload);
      if(resp.status===200){
        ToastService.showsuccess("Personal details are saved successfully")
      }else{
         ToastService.showError("Personal details are failed save ")
      }
    
    

  } catch (error) {
    
    ToastService.showError('Something went wrong');
  }
};
   const loginWithLinkedIn = async () => {
    console.log('Opening linkedin');
    navigation.navigate('Samplecard');
  };
  const validationSchema = Yup.object().shape({
    
  firstName: Yup.string().matches(/^[A-Za-z ]+$/, 'Only alphabets are allowed').required('First name is required'),
  lastName: Yup.string().matches(/^[A-Za-z ]+$/, 'Only alphabets are allowed').required('Last name is required'),
  companyName: Yup.string().required('Company name is required'),
  designation: Yup.string().required('Designation is required'),
});

  return (
    <ScrollView>
    <ImageBackground
      source={require('../../assets/images/bg-image2.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.header}>
        <Image
          source={require('../../assets/images/clapping-icon.png')}
          style={styles.clapIcon}/>
        <View>
          <Text style={styles.heading}>Clapping.me</Text>
        </View>

      </View>

      <View>
<Text style={styles.question}>Personal Details</Text>
</View>

      {/* input fields */}
      {/* <Formik  initialValues={{ phone: '', address: '' }}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}></Formik> */}

      <Formik
    initialValues={{
    firstName: firstName || '',
    lastName: lastName || '',
    companyName: companyName || '',
    designation: designation || ''
  }}
        validationSchema={validationSchema}
        validateOnMount onSubmit={handleFormSubmit}
     >{({ handleChange, handleBlur, handleSubmit, values, errors, touched, isValid  }) => (
        <View style={styles.containerinput}>

          <PaperTextInput
            label="Enter your first name"
            mode="outlined"
             value={values.firstName}
        onChangeText={handleChange('firstName')}
        onBlur={handleBlur('firstName')}
        error={touched.firstName && !!errors.firstName}
            maxLength={100}
            style={styles.input}
            outlineColor="#EF5350"
            activeOutlineColor="#EF5350"
            theme={{roundness:9, fonts: { regular: { fontFamily: 'Poppins-Regular' } }}}
            placeholder=""
          />
 {touched.firstName && errors.firstName && (
        <Text style={{ color: 'red', marginBottom:20, marginTop:-12}}>{errors.firstName}</Text>
      )}
          <PaperTextInput
            label="Enter your last name"
            mode="outlined"
             value={values.lastName}
        onChangeText={handleChange('lastName')}
        onBlur={handleBlur('lastName')}
        error={touched.lastName && !!errors.lastName}
            maxLength={100}
            style={styles.input}
            outlineColor="#EF5350"
            activeOutlineColor="#EF5350"
            
            theme={{roundness:9}}
            placeholder=""
          />
{touched.lastName && errors.lastName && (
        <Text style={{ color: 'red', marginTop:-10,marginBottom:20, }}>{errors.lastName}</Text>
      )}
            <PaperTextInput
                label="Enter your company name"
                mode="outlined"
                 value={values.companyName}
        onChangeText={handleChange('companyName')}
        onBlur={handleBlur('companyName')}
        error={touched.companyName && !!errors.companyName}
                maxLength={100}
                style={styles.input}
                outlineColor="#EF5350"
                activeOutlineColor="#EF5350"
                
                theme={{roundness:9}}
                placeholder="" /> 
 {touched.companyName && errors.companyName && (
        <Text style={{ color: 'red',marginTop:-10,marginBottom:20, }}>{errors.companyName}</Text>
      )}
            <PaperTextInput
                label="Enter your designation"
                mode="outlined"
                 value={values.designation}
        onChangeText={handleChange('designation')}
        onBlur={handleBlur('designation')}
        error={touched.designation && !!errors.designation}
                maxLength={100}
                style={styles.input}
                outlineColor="#EF5350"
                activeOutlineColor="#EF5350"
                theme={{roundness:9}}
                placeholder="" />
  {touched.designation && errors.designation && (
        <Text style={{ color: 'red', marginTop:-10,marginBottom:20, }}>{errors.designation}</Text>
      )}
      <View >
      {/* {styles.overlay} */}
        <View style={{ marginVertical: 50 }} />

        <View style={styles.containerbutton}>
          <TouchableOpacity
            style={[
              styles.buttonRow,
              {
                backgroundColor: '#ffff',
                borderWidth: 1,
                borderColor: '#EF5350',
                borderRadius: 8,
                marginRight: 10,
              },
            ]}
            onPress={() => navigation.goBack()}
          >
            <Text
              style={{
                color: '#EF5350',
                fontSize: 18,
                fontWeight: 'bold',
                alignItems: 'center',
              }}
            >
              Cancel
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.buttonRow, { backgroundColor: '#EF5350', borderRadius: 8 ,opacity: isValid ? 1 : 0.5,}]}
             onPress={() => handleSubmit()}  disabled={!isValid}
          >
            <Text
              style={{
                color: 'white',
                fontSize: 19,
                fontWeight: 'bold',
                alignItems: 'center',
              }}>
              Next
            </Text>
          </TouchableOpacity>
          </View>
        </View>
      </View>
        )}
        </Formik>
        
    </ImageBackground>
    </ScrollView>
  );
};

export default Registration;

const styles = StyleSheet.create({
  input: {
    backgroundColor: '#fff',
    marginBottom: 16,
    borderRadius:20,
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
  containerbutton: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 20,
    fontFamily: 'poppins-bold',
    marginBottom:100,
  },
  clapIcon: {
    width: 60,
    height: 60,
    marginRight: 10,
    marginTop: 30,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  containerinput:
  {
    padding: 20,
    width: '100%',
    borderRadius:20,
    overflow:'hidden',
    fontFamily: 'Poppins-Regular',
  },
question: {
  fontSize: adjust(19),
  fontFamily: 'Poppins-Bold',
  width:'100%',
  marginTop: 5,
  marginLeft:20,
  marginRight: 190,
  textAlign: 'left',        
    
},
});
