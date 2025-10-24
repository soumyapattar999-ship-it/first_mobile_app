import React, { useState, useEffect } from 'react';
import { BackHandler, Alert } from 'react-native';
import { connect } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as UserLoginActions from '../../actions/UserLoginActions';
import UserLoginPresentation from '../presentational/UserLoginPresentation.js';
import { STORED_USER_DATA, HARDWARE_BACK_PRESS } from '../../constants/Constants';

const UserLoginContainer = (props) => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [mobileNumberEditable, setMobileNumberEditable] = useState(true);
  const [resentOtpDisabled, setResendOtpDisabled] = useState(false);
  const [isSendOtpDisable, setIsSendOtpDisable] = useState(false);
  const [timer, setTimer] = useState(30);
  const [loginTimer, setLoginTimer] = useState(10);

  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      // Logic when screen is focused
    });

     const backHandler = BackHandler.addEventListener(HARDWARE_BACK_PRESS, handleBackButton);

    return () => {
      unsubscribe();
      backHandler.remove()
    };
  }, [props.navigation]);

  useEffect(() => {
    if (props.isDeptLoginSuccess) {
      props.setLoginSuccess();
      if (props.deptUserLoginModel.is_Dept_User && props.deptUserLoginModel.IsOtpSuccess) {
        setIsOtpSent(true);
        setMobileNumberEditable(false);
        setResendOtpDisabled(true);
        setIsSendOtpDisable(true);
        startTimer();
      } else if (props.deptUserLoginModel.is_Dept_User && !props.deptUserLoginModel.IsOtpSuccess) {
        Alert.alert(global.stringsToRender.sms_not_sent);
      } else if (!props.deptUserLoginModel.is_Dept_User) {
        Alert.alert(global.stringsToRender.officer_does_not_exist);
      }
    } else if (!props.isDeptLoginSuccess && props.deptLoginError !== '') {
      props.setLoginSuccess();
      props.setLoginError();
      Alert.alert(global.stringsToRender.something_went_wrong);
    }
  }, [props.isDeptLoginSuccess, props.deptUserLoginModel, props.deptLoginError]);

  const startTimer = () => {
    setTimer(30);
    setResendOtpDisabled(true); 
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 0) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  
    const resendOtpTimeout = setTimeout(() => {
      setMobileNumberEditable(true);
      setResendOtpDisabled(false);
    }, 30000);
  
    return () => {
      clearInterval(interval);
      clearTimeout(resendOtpTimeout);
    };
  };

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

  // In your login component
const saveUserData = async () => {
  try {
    const userDataToStore = {
      ...props.deptUserLoginModel,
      mobile_number: props.deptUserLoginModel.mobile_number // Ensure this exists
    };
    console.log("userDataToStore",userDataToStore)
    await AsyncStorage.setItem(STORED_USER_DATA, JSON.stringify(userDataToStore));
  } catch (e) {
    Alert.alert(global.stringsToRender.something_went_wrong);
  }
};

  // const saveUserData = async () => {
  //   try {
  //     await AsyncStorage.setItem(STORED_USER_DATA, JSON.stringify(props.deptUserLoginModel));
  //   } catch (e) {
  //     Alert.alert(global.stringsToRender.something_went_wrong);
  //   }
  // };

  const userLoginButton = () => {
    if (!enteredOtp) {
      Alert.alert(global.stringsToRender.please_enter_otp);
    } else if (enteredOtp === props.deptUserLoginModel.DynamicOTP.toString()) {
      saveUserData();
      setEnteredOtp('');
      setMobileNumber('');
      setIsOtpSent(false);
      setMobileNumberEditable(true);
      setIsSendOtpDisable(false);
      props.navigation.navigate('DeptHomeScreen');
    } else {
      Alert.alert(global.stringsToRender.otp_did_not_match);
    }
  };

  const sendOtpButton = () => {
    if (mobileNumber.length === 0) {
      Alert.alert(global.stringsToRender.please_enter_mobile_number);
    } else if (mobileNumber.length !== 10) {
      Alert.alert(global.stringsToRender.please_enter_valid_mobile_number);
    } else {
      const loginValues = { mobile_number: mobileNumber };
      props.sendOtp(loginValues);
    }
  };

  const resendButton = () => {
    setTimer(30);
    setLoginTimer(10);
    setResendOtpDisabled(true); 
    const loginValues = { mobile_number: mobileNumber };
    props.sendOtp(loginValues);
  };

  return (
    <UserLoginPresentation
      navigate={props.navigation.navigate}
      isDeptLogingIn={props.isDeptLogingIn}
      mobileNumber={mobileNumber}
      setMobileNumber={setMobileNumber}
      onMobileNumberChanged={(number) => {
        setMobileNumber(number);
        setIsSendOtpDisable(false);
        setTimer(30);
        setResendOtpDisabled(true);
      }}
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
      citizenLoginClicked={() => props.navigation.navigate('LoginPage')}
    />
  );
};

// Map state and dispatch
const mapStateToProps = (state) => ({
  deptUserLoginModel: state.deptLogin.deptUserLoginModel,
  isDeptLogingIn: state.deptLogin.isDeptLogingIn,
  isDeptLoginSuccess: state.deptLogin.isDeptLoginSuccess,
  deptLoginError: state.deptLogin.deptLoginError,
});

const mapDispatchToProps = (dispatch) => ({
  sendOtp: (userLogin) => dispatch(UserLoginActions.sendOtp(userLogin)),
  setLoginSuccess: () => dispatch(UserLoginActions.setLoginSuccess()),
  setLoginError: () => dispatch(UserLoginActions.setLoginError()),
});

export default connect(mapStateToProps, mapDispatchToProps)(UserLoginContainer);
