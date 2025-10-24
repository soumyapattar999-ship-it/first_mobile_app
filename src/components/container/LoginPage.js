import React, { useEffect, useState, useRef } from 'react';
import { BackHandler, Alert, PermissionsAndroid, Platform } from 'react-native';
import { connect } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { STORED_REGISTER_ID, HARDWARE_BACK_PRESS } from '../../constants/Constants';
import * as LoginActions from '../../actions/LoginActions';
import LoginPresentation from '../presentational/LoginPresentation.js';

const LoginPage = (props) => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [mobileNumberEditable, setMobileNumberEditable] = useState(true);
  const [resentOtpDisabled, setResendOtpDisabled] = useState(false);
  const [isSendOtpDisable, setIsSendOtpDisable] = useState(false);
  const [timer, setTimer] = useState(30);
  const [loginTimer, setLoginTimer] = useState(10);
  const [readFilePermission, setReadFilePermission] = useState(false);
  const [writeFilePermission, setWriteFilePermission] = useState(false);

  const interval = useRef(null);
  const loginInterval = useRef(null);
  const resendOtpTimeout = useRef(null);

  // Runs when the component is mounted and on focus of the screen
  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      setFileAccessPermission();
    });
      const backHandler = BackHandler.addEventListener(HARDWARE_BACK_PRESS, handleBackButton);

    return () => {
      unsubscribe();
      clearInterval(interval.current);
      clearInterval(loginInterval.current);
      clearTimeout(resendOtpTimeout.current);
      backHandler.remove()
    };
  }, []);


//   useEffect(() => {
//   const cleanup = () => {
//     if (interval.current) clearInterval(interval.current);
//     if (loginInterval.current) clearInterval(loginInterval.current);
//   };

//   if (props.isLoginSuccess) {
//     props.setLoginSuccess();
//     if (!props.userLoginModel) {
//       Alert.alert(global.stringsToRender.something_went_wrong);
//       return cleanup();
//     }

//     const { IsExistUser, IsOtpSuccess } = props.userLoginModel;

//     if (IsExistUser && IsOtpSuccess) {
//       setIsOtpSent(true);
//       setMobileNumberEditable(false);
//       setResendOtpDisabled(true);
//       setIsSendOtpDisable(true);
//       timerFunction(); // Start OTP timer
//     } 
//     else if (IsExistUser && !IsOtpSuccess) {
//       Alert.alert(
//         global.stringsToRender.sms_not_sent,
//         global.stringsToRender.try_again_or_contact_support
//       );
//     } 
//     else if (!IsExistUser) {
//       // New user case
//       Alert.alert(
//         global.stringsToRender.user_does_not_exist,
//         global.stringsToRender.register_first,
//         [
//           { 
//             text: 'ok',
//           }
//         ]
//       );
//     }
//   } 
//   else if (props.loginError) {
//     // Handle login error
//     props.setLoginSuccess();
//     props.setLoginError();
//     Alert.alert(
//       global.stringsToRender.error,
//       props.loginError.message || String(props.loginError),
//       [{ text: global.stringsToRender.ok }]
//     );
//   }

//   // Cleanup on unmount or when timer reaches 0
//   if (timer === 0 || loginTimer === 0) {
//     cleanup();
//   }

//   return cleanup;
// }, [props.isLoginSuccess, props.userLoginModel, props.loginError, timer, loginTimer]);
  useEffect(() => {
    if (props.isLoginSuccess) {
      props.setLoginSuccess();
      if (props.userLoginModel.IsExistUser && props.userLoginModel.IsOtpSuccess) {
        setIsOtpSent(true);
        setMobileNumberEditable(false);
        setResendOtpDisabled(true);
        setIsSendOtpDisable(true);
        timerFunction();
      } else if (props.userLoginModel.IsExistUser && !props.userLoginModel.IsOtpSuccess) {
        Alert.alert(global.stringsToRender.sms_not_sent);
      } else if (!props.userLoginModel.IsExistUser) {
        Alert.alert(global.stringsToRender.user_does_not_exist);
      }
    } else if (!props.isLoginSuccess && props.loginError !== '') {
      props.setLoginSuccess();
      props.setLoginError();
    //   Alert.alert(global.stringsToRender.something_went_wrong);
    Alert.alert('Error', String(props.loginError));
    }

    if (timer === 0) {
      clearInterval(interval.current);
    }

    if (loginTimer === 0) {
      clearInterval(loginInterval.current);
    }
  }, [props.isLoginSuccess, props.userLoginModel, props.loginError, timer, loginTimer]);

  // Request for file access permissions (Android)

  const setFileAccessPermission = async () => {
    try {
      if (Platform.OS === 'android' && Platform.Version > 23) {
        const result = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        ]);

        setReadFilePermission(
          result['android.permission.READ_EXTERNAL_STORAGE'] === PermissionsAndroid.RESULTS.GRANTED
        );

        setWriteFilePermission(
          result['android.permission.WRITE_EXTERNAL_STORAGE'] === PermissionsAndroid.RESULTS.GRANTED
        );
      }
    } catch (err) {
      console.warn(err);
    }
  };

  // Countdown timer for OTP resend
  const timerFunction = () => {
    setTimer(30);
    setResendOtpDisabled(true);
    interval.current = setInterval(() => setTimer((prev) => prev - 1), 1000);
    resendOtpTimeout.current = setTimeout(() => {
      setMobileNumberEditable(true);
      setResendOtpDisabled(false);
    }, 30000);
  };

  //save registration id in local for keeping logged in
  const saveUserData = async () => {
    try {
      const userData = props.userLoginModel;
      await AsyncStorage.setItem(STORED_REGISTER_ID, JSON.stringify(userData.RegisterID));
    } catch (e) {
      Alert.alert( global.stringsToRender.something_went_wrong);
      console.error('Error saving user data:', e);
    }
  };

  // Handle Android hardware back button press
  const handleBackButton = () => {
    Alert.alert("", global.stringsToRender.are_you_sure_you_want_exit, [
      {
        text: global.stringsToRender.cancel,
        onPress: () => null,
      },
      { text: global.stringsToRender.yes, onPress: () => BackHandler.exitApp() }
    ]);
    return true;
  };

  // on click event of login button

  const userLoginButton = () => {
    if (!enteredOtp) {
      Alert.alert(global.stringsToRender.please_enter_otp);
    } else if (enteredOtp == props.userLoginModel.CitizenDynamicLoginOtp) {
      saveUserData();
      setEnteredOtp('');
      setMobileNumber('');
      setIsOtpSent(false);
      setMobileNumberEditable(true);
      setIsSendOtpDisable(false);
      clearTimeout(resendOtpTimeout);
      props.navigation.navigate('HomeScreen');
    } else {
      Alert.alert(global.stringsToRender.otp_did_not_match);
    }
  };

  // Send OTP button handler
  const sendOtpButton = () => {
    if (mobileNumber.length === 0) {
      Alert.alert(global.stringsToRender.please_enter_mobile_number);
    } else if (mobileNumber.length !== 10) {
      Alert.alert(global.stringsToRender.please_enter_valid_mobile_number);
    } else {
      const loginValues = {
        "MobileNumber": mobileNumber,
      };
      props.sendOtp(loginValues);
    }
  };

  // Resend OTP button handler
  const resendButton = () => {
    setTimer(30);
    setLoginTimer(10);
    setResendOtpDisabled(true);
    const loginValues = {
      "MobileNumber": mobileNumber,
    };
    props.sendOtp(loginValues);
    // timerFunction();
  };

  // Mobile number change handler
  const onMobileNumberChanged = (newMobileNumber) => {
    setMobileNumber(newMobileNumber);
    setIsSendOtpDisable(false);
    setTimer(30);
    setResendOtpDisabled(true);
  };

  // Handler to force re-render
  const updateHandler = () => {
    forceUpdate();
  };

  const departmentLoginClicked = () => {
    props.navigation.navigate('UserLoginContainer')
  }

  return (
    <LoginPresentation
      navigate={props.navigation.navigate}
      updateHandler={updateHandler}
      isLogingIn={props.isLogingIn}
      mobileNumber={mobileNumber}
      setMobileNumber={onMobileNumberChanged}
      onMobileNumberChanged={mobileNumber => onMobileNumberChanged(mobileNumber)}
      setEnteredOtp={setEnteredOtp}
      resendButton={resendButton}
      sendOtpButton={sendOtpButton}
      isSendOtpDisable={isSendOtpDisable}
      mobileNumberEditable={mobileNumberEditable}
      resentOtpDisabled={resentOtpDisabled}
      isOtpSent={isOtpSent}
      enteredOtp={enteredOtp}
      timer={timer}
      loginTimer={loginTimer}
      userLoginButton={userLoginButton}
      departmentLoginClicked={departmentLoginClicked}
    />
  );
};

// mapStateToProps to get state from redux store
const mapStateToProps = (state) => ({
  userLoginModel: state.login.userLoginModel,
  isLogingIn: state.login.isLogingIn,
  isLoginSuccess: state.login.isLoginSuccess,
  loginError: state.login.loginError,
});

// mapDispatchToProps to dispatch actions
const mapDispatchToProps = (dispatch) => ({
  sendOtp: (userLogin) => dispatch(LoginActions.sendOtp(userLogin)),
  setLoginSuccess: () => dispatch(LoginActions.setLoginSuccess()),
  setLoginError: () => dispatch(LoginActions.setLoginError()),
});

export default connect(mapStateToProps, mapDispatchToProps)(LoginPage);
