import React from 'react';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { Image, Text, View, StyleSheet } from 'react-native';
import { adjust } from '../utils/common';
export default function CustomDrawerContent(props: any) 
{
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.scrollContainer}>
      {/* <DrawerItem
        label="Mystory"
        onPress={() => props.navigation.navigate('Mystory')}
        icon={() => <Image source={require('../../assets/images/Feeddrawer.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      /> */}
      <DrawerItem
        label="Feed"
        onPress={() => props.navigation.navigate('Feed')}
        icon={() => <Image source={require('../../assets/images/Feeddrawer.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />
<View style={styles.divider} />

      <DrawerItem
        label="Sendinvite"
        onPress={() => props.navigation.navigate('Sendinvite')}
        icon={() => <Image source={require('../../assets/images/Sendinvite.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />
      <DrawerItem
        label="Market Yourself"
        onPress={() => props.navigation.navigate('Market')}
        icon={() => <Image source={require('../../assets/images/Market.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />

 <DrawerItem
        label="Submit An Idea"
        onPress={() => props.navigation.navigate('SubmitAnIdea')}
        icon={() => <Image source={require('../../assets/images/Idea.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />

      <DrawerItem
        label="Settings"
        onPress={() => props.navigation.navigate('Settings')}
        icon={() => <Image source={require('../../assets/images/Settings.png')} style={styles.drawerIconStyle} />}
        labelStyle={styles.drawerLabelStyle}
      />

      <View style={styles.divider}/>

      {/* <Text style={styles.sectionHeading}>Profile & Account</Text>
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
      /> */}
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { paddingTop: 0 },
  drawerLabelStyle: { fontSize: adjust(15), color: '#000', fontFamily: 'Poppins-Medium' },
  drawerIconStyle: { width: 18, height: 18, resizeMode: 'contain' },
  divider: { height: 1, backgroundColor: '#ccc', marginVertical: 8, marginHorizontal: 16 },
  sectionHeading: { fontSize: 17, fontWeight: 'bold', marginTop: 16, marginBottom: 8, paddingHorizontal: 16, color: '#444' },
});
