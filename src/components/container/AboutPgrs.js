import React, { useState, useEffect, useCallback } from 'react';
import { BackHandler } from 'react-native';

// Packages within the application
import AboutPgrsPresentational from '../presentational/AboutPgrsPresentational.js';
import { HARDWARE_BACK_PRESS } from '../../constants/Constants';

const AboutPgrs = ({ navigation }) => {
  const [languageUpdated, setLanguageUpdated] = useState(true);

  const updateHandler = () => {
    setLanguageUpdated(!languageUpdated);
  };

  // Handle back button press
  const handleBackButton = useCallback(() => {
    navigation.toggleDrawer();
    return true;
  }, [navigation]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      // Any logic needed when the component is focused
    });

      const backHandler = BackHandler.addEventListener(HARDWARE_BACK_PRESS, handleBackButton);

    return () => {
      unsubscribe();
      backHandler.remove()
    };
  }, [handleBackButton, navigation]);

  // Render AboutPgrs
  return (
    <AboutPgrsPresentational
      navigation={navigation}
      updateHandler={updateHandler}
    />
  );
};

export default AboutPgrs;
