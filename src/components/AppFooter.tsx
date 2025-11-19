import React from 'react';
import { View, TouchableOpacity, Text, Image, StyleSheet } from 'react-native';
import { useNavigation, useRoute, NavigationProp } from '@react-navigation/native';

type RootStackParamList = {
  Feed: undefined;
  Mystory: undefined;
  Clap: undefined;
  // Company: undefined;
  // Liftus: undefined;
};

const AppFooter = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const route = useRoute();

  const tabs = [
    { name: 'Feed', label: 'Feed', activeIcon: require('../../assets/images/feediconfinal-active.png'), inactiveIcon: require('../../assets/images/feediconfinal.png') },
    { name: 'Mystory', label: 'MyStory', activeIcon: require('../../assets/images/mystorybook-active.png'), inactiveIcon: require('../../assets/images/mystorybook.png') },
    { name: 'Clap', label: 'Clap', activeIcon: require('../../assets/images/clap-active.png'), inactiveIcon: require('../../assets/images/clap.png') },
    // { name: 'Company', label: 'Company', activeIcon: require('../../assets/images/company-active.png'), inactiveIcon: require('../../assets/images/company.png') },
    // { name: 'Liftus', label: 'LiftUs', activeIcon: require('../../assets/images/support-active.png'), inactiveIcon: require('../../assets/images/support.png') },
  ];

  const handlePress = (tabName: string) => 
  {
    if (route.name !== tabName) {
      console.log('Navigating to:', tabName , "route.name:", route.name);
      navigation.navigate(tabName as keyof RootStackParamList);
    }
  };

  return (
    <View style={styles.footerContainer}>
      {tabs.map((tab) => {
        const isActive = route.name === tab.name;
        return (
          <TouchableOpacity
            key={tab.name}
            style={styles.footerButton}
            activeOpacity={0.7}
            delayPressIn={0}
            onPress={() => handlePress(tab.name)}>
            <Image
              source={isActive ? tab.activeIcon : tab.inactiveIcon}
              style={styles.footerIcon}
            />
            <Text style={[styles.footerLabel, isActive && styles.activeLabel]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default AppFooter;

const styles = StyleSheet.create({
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    backgroundColor: '#fff',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    zIndex: 100,
    elevation: 10,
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
    marginTop: 2,
  },
  footerLabel: {
    fontSize: 11,
    color: '#333',
    fontFamily: 'Poppins-Regular',
  },
  activeLabel: {
    color: '#EF5350',
    fontFamily: 'Poppins-SemiBold',
  },
});
