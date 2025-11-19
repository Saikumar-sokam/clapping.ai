import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  Image,
  StyleSheet,
  ImageBackground,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

const Registration: React.FC = () => {
  const [text, setText] = useState(
    "I have been using Clapping.me to celebrate great work. Thought you'd love it too!"
  );
  const [linkedInLoggedIn, setLinkedInLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [isEditing, setIsEditing] = useState(true);

  type StackNavProp = NativeStackNavigationProp<RootStackParamList>;
  const navigation = useNavigation<StackNavProp>();

  // ✅ Handle LinkedIn login
  const loginWithLinkedIn = async () => {
    console.log('Opening LinkedIn...');
    navigation.navigate('Samplecard');
  };

  // ✅ Handle Tick Button Press
  const handleTickButtonPress = () => {
    if (!linkedInLoggedIn) {
      Alert.alert('Please sign in with LinkedIn first');
      return;
    }

    if (!username.trim()) {
      Alert.alert('Please enter your app username');
      return;
    }

    Alert.alert('Authenticated!', `Welcome ${username}`);
  };

  return (
    <ImageBackground
      source={require('../../assets/images/bg-image2.jpg')}
      style={styles.background}
      resizeMode="cover">
      <View style={styles.containerCard}>
        {/* Header */}
        <View style={styles.headerRow}>
          <View style={styles.leftContainer}>
            {/* <Text style={styles.headerTitle}>Invite</Text> */}
            <Text style={styles.tagline}>
              You can edit the comment below.
            </Text>
          </View>
          {/* <TouchableOpacity style={styles.rightContainer}>
            <Image
              source={require('../../assets/images/close.png')}
              style={styles.closeIcon}
            />
          </TouchableOpacity> */}
        </View>

        {/* Invite Message */}
        <View style={styles.inviteMessageBlock}>
          <View style={styles.inviteMessageInputBlock}>
            <TextInput
              style={[
                styles.inviteMessageInput,
                !isEditing && styles.disabledInput,
              ]}
              placeholder="Enter your message"
              value={text}
              onChangeText={setText}
              multiline
              editable={isEditing}
              numberOfLines={4}
            />
          </View>

          {/* Bottom Section */}
          <View style={styles.iMBottomBlock}>
            <Text style={styles.imBottomText}>
              Clapping.me/AvinashGollapudi/invite
            </Text>

            <View style={styles.copyLinkBlock}>
              <TouchableOpacity style={styles.primaryBtn}>
                <Image
                  source={require('../../assets/images/copy-icon.png')}
                  style={styles.copyIcon}
                />
                <Text style={styles.primaryBtnText}>Copy Link</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.primaryBtn}>
                <Image
                  source={require('../../assets/images/share.png')}
                  style={styles.shareIcon}
                />
                <Text style={styles.primaryBtnText}>Share</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};

export default Registration;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },

  containerCard: 
  {
    backgroundColor: '#fff',
    borderRadius: 20,
    marginHorizontal: 15,
    padding: 20,
    marginTop:-200,
  },

  headerRow:
  {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  leftContainer: {
    flex: 1,
  },

  rightContainer: {
    marginLeft: 10,
  },

  closeIcon: {
    height:30,
    width:30,
    resizeMode: 'contain',
  },

  headerTitle: {
    fontFamily: 'Poppins-Bold',
    color: '#000',
    fontSize: 16,
  },

  tagline: {
    fontFamily: 'Poppins-Regular',
    color: '#000',
    fontSize: 13,
    marginTop: 4,
  },

  inviteMessageBlock: {
    borderWidth: 1,
    borderColor: '#B695B3',
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 20,
    backgroundColor: '#FCFCFC',
  },

  inviteMessageInputBlock: {},

  inviteMessageInput: {
    fontFamily: 'Poppins-Medium',
    color: '#000',
    fontSize: 13,
    padding: 18,
    height: 120,
    textAlignVertical: 'top',
    backgroundColor: '#FDF5FF',
  },

  disabledInput: {
    backgroundColor: '#fff',
  },

  iMBottomBlock: {
    backgroundColor: '#380148',
    padding: 18,
  },

  imBottomText: {
    fontFamily: 'Poppins-Regular',
    color: '#A8D0FF',
    fontSize: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#A8D0FF',
    marginBottom: 20,
  },

  copyLinkBlock: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  primaryBtn: {
    backgroundColor: '#EF5350',
    paddingVertical: 6,
    width: '45%',
    borderRadius: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  copyIcon: {
    width: 16,
    height: 16,
    marginRight: 4,
  },

  shareIcon: {
    width: 20,
    height: 20,
    marginRight: 4,
  },

  primaryBtnText: {
    fontFamily: 'Poppins-Medium',
    color: '#fff',
    fontSize: 13,
    textAlign: 'right',
  },
});
