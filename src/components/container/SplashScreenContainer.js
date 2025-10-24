import React, { useEffect } from 'react';
import { Alert, LogBox, Linking, BackHandler } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import VersionCheck from 'react-native-version-check';
import Strings from '../../res/Stringindex';

// packages within the application
import SplashScreenPresentation from '../presentational/SplashScreenPresentation';
import { STORED_REGISTER_ID, STORED_USER_DATA } from '../../constants/Constants';

const SplashScreenContainer = ({ navigation }) => {
  // Set the global strings to render
  global.stringsToRender = Strings['string_kn'];

  useEffect(() => {
    const checkVersionAndConnectivity = async () => {
      LogBox.ignoreAllLogs(); // Ignore all logs for cleaner output

      // Check for the latest version for Android
    //   try {
    //     const currentVersion = await VersionCheck.getCurrentVersion();
    //     const latestVersion = await VersionCheck.getLatestVersion({ provider: 'playStore' });
    //     console.log("currentVersion",currentVersion)
    //     console.log("latestVersion",latestVersion)

    //     if (latestVersion && latestVersion !== currentVersion) {
    //       Alert.alert(
    //         "Alert",
    //         "Please update to the latest version",
    //         [
    //           {
    //             text: "Cancel",
    //             onPress: () => BackHandler.exitApp(),
    //           },
    //           {
    //             text: 'Yes',
    //             onPress: () => Linking.openURL("https://play.google.com/store/apps/details?id=com.csg.ipgrs"),
    //           },
    //         ]
    //       );
    //     }else if (!latestVersion) {
    //   console.warn("Could not fetch the latest version from Play Store. Skipping update check.");
    // }
    //   } catch (error) {
    //     console.log("Error checking version:", error);
    //   }

    //   // Check for connectivity
    //   const unsubscribe = CheckConnectivity();

      // Simulate loading delay
      const timeout = setTimeout(() => {
        getStoredUserData();
      }, 5000);

      return () => {
        clearTimeout(timeout);
        unsubscribe();
      };
    };

    checkVersionAndConnectivity();
    console.log("called to check connectivty")
  }, [navigation]); 

  const getStoredUserData = async () => {
    try {
      const userData = await AsyncStorage.getItem(STORED_REGISTER_ID);
      const deptUserData = await AsyncStorage.getItem(STORED_USER_DATA);

      if (userData || deptUserData) {
        navigation.navigate('HomeScreen');
      } else {
        navigation.navigate('LoginPage');
      }
    } catch (e) {
      console.log('Failed to retrieve user data:', e);
      navigation.navigate('LoginPage');
    }
  };

  const CheckConnectivity = () => {
    const unsubscribe = NetInfo.addEventListener(state => {
      if (!state.isConnected) {
        Alert.alert("You are offline!");
      }
    });

    return unsubscribe;
  };

  // Render SplashScreen UI
  return <SplashScreenPresentation />;
};

export default SplashScreenContainer;

