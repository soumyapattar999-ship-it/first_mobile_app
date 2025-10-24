//dependencies
import React, { useState, useEffect, useCallback } from 'react';
import { View, BackHandler, Alert,Keyboard } from 'react-native';
import { connect } from 'react-redux';
import { appStyles } from '../../styles/pgrsStyles.js';
import DeRegisterPresentational from '../presentational/DeRegisterPresentational.js';
import * as DeRegisterAction from '../../actions/DeRegisterAction.js';
import * as RegisteredCitizenInfoAction from '../../actions/RegisteredCitizenInfoAction.js';
import { HARDWARE_BACK_PRESS, STORED_REGISTER_ID } from '../../constants/Constants';

const DeRegister = (props) => {
  const [showDeRegisterDisclaimer, setShowDeRegisterDisclaimer] = useState(true);
  const [mobileNumber, setMobileNumber] = useState('');

  // on click event of back button
  const handleBackButton = useCallback(() => {
    props.navigation.toggleDrawer();
    return true;
  }, [props.navigation]);

  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      setShowDeRegisterDisclaimer(true);
      setMobileNumber(props.RegisteredcitizenInfo.MobileNumber);
    });

   const backHandler = BackHandler.addEventListener(HARDWARE_BACK_PRESS, handleBackButton);

    return () => {
      unsubscribe();
      backHandler.remove()
    };
  }, [props.navigation, props.RegisteredcitizenInfo.MobileNumber, handleBackButton]);

  useEffect(() => {
    if (props.isDeRegisterLoadSuccess) {
      if (props.deRegisterData.res === 1) {
         console.log("Deregister successful. Navigating to LoginPage...");
        Alert.alert(global.stringsToRender.message_deregister_successfully);
        setShowDeRegisterDisclaimer(false);
        props.setDeRegisterSuccess();

        props.navigation.navigate('LoginPage', {
          logoutClick: async (navigation) => {
            try {
              await AsyncStorage.clear();
            } catch (e) {
              console.log(e);
            }
            navigation.navigate('LoginPage');
          },
        });
      } else {
        Alert.alert(global.stringsToRender.something_went_wrong);
      }
    }
  }, [props.isDeRegisterLoadSuccess, props.deRegisterData, props.navigation, props.setDeRegisterSuccess]);

  const disclaimerDeRegisteredClicked = (mobileNumber) => {
    props.getDeRegisterList(mobileNumber);
  };

  const disclaimerCancelClicked = () => {
  setShowDeRegisterDisclaimer(false);
  
  // Option 1: Navigate directly to the drawer's home route
  props.navigation.navigate('Home'); // Use the exact name from drawer routeNames
  
  // Option 2: Reset to home
  props.navigation.reset({
    index: 0,
    routes: [{ name: 'Home' }], // Use the exact drawer route name
  });
};

  return (
    <View style={appStyles.container}>
      <DeRegisterPresentational
        navigation={props.navigation}
        showDeRegisterDisclaimer={showDeRegisterDisclaimer}
        setShowDeRegisterDisclaimer={() => setShowDeRegisterDisclaimer(!showDeRegisterDisclaimer)}
        disclaimerDeRegisteredClicked={() => disclaimerDeRegisteredClicked(mobileNumber)}
        disclaimerCancelClicked={disclaimerCancelClicked}
        mobileNumber={mobileNumber}
        setMobileNumber={setMobileNumber}
      />
    </View>
  );
};

//map state in reducers
const mapStateToProps = (state) => ({
  RegisteredcitizenInfo: state.registeredCitizenInfo.RegisteredcitizenInfo,
  deRegisterData: state.deRegister.deRegisterData,
  isDeRegisterLoading: state.deRegister.isDeRegisterLoading,
  isDeRegisterLoadSuccess: state.deRegister.isDeRegisterLoadSuccess,
  DeRegisterLoadError: state.deRegister.DeRegisterLoadError,
});

const mapDispatchToProps = (dispatch) => ({
  registeredCitizenInfo: (registrationId) => dispatch(RegisteredCitizenInfoAction.registeredCitizenInfo(registrationId)),
  getDeRegisterList: (mobileNumber) => dispatch(DeRegisterAction.getDeRegisterList(mobileNumber)),
  setDeRegisterSuccess: () => dispatch(DeRegisterAction.setDeRegisterSuccess()),
});

export default connect(mapStateToProps, mapDispatchToProps)(DeRegister);
