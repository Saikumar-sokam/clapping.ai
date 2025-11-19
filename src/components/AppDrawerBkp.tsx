import React from 'react';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem
} from '@react-navigation/drawer';
// import { Ionicons } from '@expo/vector-icons';
import { View, Image, Text, StyleSheet,TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
// Screens
import Feed from '../pages/Feed';
import Sendinvite from '../pages/Sendinvite';
import Mystory from '../pages/Mystory';

const Drawer = createDrawerNavigator();


const CustomDrawerContent = (props : any) => {
  return (


    
    <DrawerContentScrollView {...props} contentContainerStyle={styles.scrollContainer}>

      {/* Section 1: General */}
<DrawerItem
        label="Mystory"
        onPress={() => props.navigation.navigate('Mystory')}
        icon={() => <Image source={require('../../assets/images/Feeddrawer.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />

      <DrawerItem
        label="Feed"
        onPress={() => props.navigation.navigate('Feed')}
        icon={() => <Image source={require('../../assets/images/Feeddrawer.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />
      {/* <DrawerItem
        label="Sendinvite"
        onPress={() => props.navigation.navigate('Sendinvite')}
        icon={() => <Image source={require('../../assets/images/Sendinvite.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      /> */}
      <DrawerItem
        label="Market"
        onPress={() => props.navigation.navigate('Market')}
        icon={() => <Image source={require('../../assets/images/Market.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />
      <DrawerItem
        label="Settings"
        onPress={() => props.navigation.navigate('Settings')}
        icon={() => <Image source={require('../../assets/images/Settings.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />

      <View style={styles.divider} />

      {/* Section 2: Profile & Account */}
      <Text style={styles.sectionHeading}>Profile & Account</Text>
      <DrawerItem
        label="Name & Avatar"
        onPress={() => props.navigation.navigate('Profile')}
        icon={() => <Image source={require('../../assets/images/Nameandavatar.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />
      <DrawerItem
        label="Verification"
        onPress={() => props.navigation.navigate('Verification')}
        icon={() => <Image source={require('../../assets/images/Verification.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />

      <View style={styles.divider} />

      {/* Section 3: Notifications */}
      <Text style={styles.sectionHeading}>Notifications</Text>
      <DrawerItem
        label="In-App"
        onPress={() => props.navigation.navigate('InAppNotifications')}
        icon={() => <Image source={require('../../assets/images/Inappnotification.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />
      <DrawerItem
        label="Email Digest"
        onPress={() => props.navigation.navigate('EmailDigest')}
        icon={() => <Image source={require('../../assets/images/Emaildigest.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />
      <DrawerItem
        label="Calendar Nudge"
        onPress={() => props.navigation.navigate('CalendarNudge')}
        icon={() => <Image source={require('../../assets/images/Calendar.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />
      <DrawerItem
        label="Privacy & Visibility"
        onPress={() => props.navigation.navigate('PrivacyVisibility')}
        icon={() => <Image source={require('../../assets/images/Privacy.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />

      <View style={styles.divider} />

      {/* Section 4: Others */}
      <Text style={styles.sectionHeading}>Invite & Network</Text>
      <DrawerItem
        label="Invite Message"
        onPress={() => props.navigation.navigate('InviteMessage')}
        icon={() => <Image source={require('../../assets/images/Invitemessage.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />
      <DrawerItem
        label="Follow Button"
        onPress={() => props.navigation.navigate('FollowButton')}
        icon={() => <Image source={require('../../assets/images/Followbutton.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />
      <DrawerItem
        label="Submit An Idea"
        onPress={() => props.navigation.navigate('SubmitAnIdea')}
        icon={() => <Image source={require('../../assets/images/Idea.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />
      <DrawerItem
        label="Feed Display"
        onPress={() => props.navigation.navigate('Feed Display')}
        icon={() => <Image source={require('../../assets/images/Feeddisplay.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />
      <DrawerItem
        label="Terms & Privacy Policy"
        onPress={() => props.navigation.navigate('Terms & Privacy Policy')}
        icon={() => <Image source={require('../../assets/images/Terms.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />
      <DrawerItem
        label="About Clapping.me"
        onPress={() => props.navigation.navigate('About Clapping.me')}
        icon={() => <Image source={require('../../assets/images/About.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />
</DrawerContentScrollView>



  );
};

const AppDrawer = () => {
  const navigation = useNavigation();
  return (
    // <Drawer.Navigator
    //   initialRouteName="Feed"
    //   drawerContent={(props) => <CustomDrawerContent {...props} />
    // }
    // >
    <Drawer.Navigator
  initialRouteName="Feed"
  drawerContent={(props) => <CustomDrawerContent {...props} />}
  screenOptions={({ navigation }) => ({
    // headerTitle: 'My Account',
    headerStyle: {
      backgroundColor: '#ffffffff',
    },
    headerTintColor: '#000',
    headerTitleStyle: {
      fontWeight: 'bold',
    },
    headerRight: () => (
      <TouchableOpacity
        onPress={() => navigation.navigate('Notifications')} // Change this as needed
        style={{ marginRight: 16 }}
      >
        <View>
          {/* <Ionicons name="notifications-outline" size={24} color="#fff" /> */}
          {/* Optional Badge */}
          <Image
      source={require('../../assets/images/Notification.png')}
      style={{ width: 36, height: 36, }} // optional tint for white icon
    />
          <View style={{
            position: 'absolute',
            top: -4,
            right: -6,
            backgroundColor: 'red',
            borderRadius: 10,
            width: 16,
            height: 16,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <Text style={{ color: '#fff', fontSize: 10, fontWeight: 'bold' }}>3</Text>
          </View>
        </View>
      </TouchableOpacity>
),
  })}
>
      <Drawer.Screen name="Feed" component={Feed} />
      <Drawer.Screen name="Mystory" component={Mystory}/>
      <Drawer.Screen name="Sendinvite" component={Sendinvite} />
      <Drawer.Screen name="Market" component={Sendinvite} />
      <Drawer.Screen name="Settings" component={Sendinvite} />
      <Drawer.Screen name="Name & Avatar" component={Sendinvite} />
      <Drawer.Screen name="Verification" component={Sendinvite} />
      <Drawer.Screen name="In-App" component={Sendinvite} />
      <Drawer.Screen name="Email Digest" component={Sendinvite} />
      <Drawer.Screen name="Calendar Nudge" component={Sendinvite} />
      <Drawer.Screen name="Invite Message" component={Sendinvite} />
      <Drawer.Screen name="Follow Button" component={Sendinvite} />
      <Drawer.Screen name="Submit An Idea" component={Sendinvite} />
      <Drawer.Screen name="Feed Display" component={Sendinvite} />
      <Drawer.Screen name="Terms & Privacy Policy" component={Sendinvite} />
      <Drawer.Screen name="About Clapping.me" component={Sendinvite} />
    </Drawer.Navigator>
  );
};
// Footer Buttons
// const FeedWithFooter = () => {

// return (
//     <View style={styles.footercontainer1}>
//       <View style={styles.footercontent}>
//         <Feed />
//       </View>

//       <View style={styles.footerContainer2}>
//         <TouchableOpacity
//           style={styles.footerButton}
//           onPress={() => navigation.navigate('Feed')}
//         >
//           <Image source={require('../../assets/images/Feed.png')} style={styles.footerIcon} />
//           <Text style={styles.footerLabel}>Feed</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.footerButton}
//           onPress={() => navigation.navigate('Mystory')}
//         >
//           <Image source={require('../../assets/images/Mystory.png')} style={styles.footerIcon} />
//           <Text style={styles.footerLabel}>MyStory</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.footerButton}
//           onPress={() => navigation.navigate('Settings')}
//         >
//           <Image source={require('../../assets/images/Clap.png')} style={styles.footerIcon} />
//           <Text style={styles.footerLabel}>Clap</Text>
//         </TouchableOpacity>

// <TouchableOpacity
//           style={styles.footerButton}
//           onPress={() => navigation.navigate('Profile')}
//         >
//           <Image source={require('../../assets/images/Profile.png')} style={styles.footerIcon} />
//           <Text style={styles.footerLabel}>Profile</Text>
//         </TouchableOpacity>

//       </View>
//     </View>
//   );
// };



// Footer Buttons
export default CustomDrawerContent;

const styles = StyleSheet.create({
  scrollContainer: {
    paddingTop: 0,
  },
  drawerLabelStyle: {
    fontSize: 16,
    color: '#000',
  },
  drawerIconStyle: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
  },
  divider: {
    height: 1,
    backgroundColor: '#ccc',
    marginVertical: 8,
    marginHorizontal: 16,
  },
  sectionHeading: {
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
    paddingHorizontal: 16,
    color: '#444',
  },



// css for footer
footercontainer1: {
    flex: 1,
  },
  footercontent: {
    flex: 1,
    paddingBottom: 60, // Give space to avoid being hidden by footer
  },
  footerContainer2: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    // borderTopWidth: 1,
    // borderTopColor: '#ccc',
    backgroundColor: '#fff',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
  },
  footerButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerIcon: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
    marginBottom: 2,
  },
  footerLabel: {
    fontSize: 12,
    color: '#333',
  },

// css for footer

});


