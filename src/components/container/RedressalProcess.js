import React, { useEffect } from 'react';
import { BackHandler } from 'react-native';
import RedressalProcessPresentational from '../presentational/RedressalProcessPresentational';
import { HARDWARE_BACK_PRESS } from '../../constants/Constants';

const RedressalProcess = ({ navigation }) => {
  // Equivalent of componentDidMount and componentWillUnmount
  useEffect(() => {
    const handleBackButton = () => {
      navigation.toggleDrawer();
      return true;
    };

      const backHandler = BackHandler.addEventListener(HARDWARE_BACK_PRESS, handleBackButton);

    // Cleanup on unmount
    return () => {
      backHandler.remove()
    };
  }, [navigation]);

  // Handler to force re-render
  const updateHandler = () => {
    // Triggers re-render by updating the state (if necessary)
    forceUpdate();
  };

  return (
    <RedressalProcessPresentational
      navigation={navigation}
      updateHandler={updateHandler}
    />
  );
};

export default RedressalProcess;
