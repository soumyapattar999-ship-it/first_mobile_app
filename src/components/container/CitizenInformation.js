//dependencies functional
import React, { useState, useEffect } from 'react';
import { BackHandler, Alert } from 'react-native';
import { connect } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

//packages within the application
import * as CitizenInformationAction from '../../actions/CitizenInformationAction'
import CitizenInformationPresent from '../presentational/CitizenInformationPresent.js';

const CitizenInformation = (props) => {
  const [username, setUsername] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [mobileNumberEditable, setMobileNumberEditable] = useState(true);
  const [resentOtpDisabled, setResentOtpDisabled] = useState(false);
  const [timer, setTimer] = useState(30);
  const [loginTimer, setLoginTimer] = useState(10);
  const [enteredIdNumber, setEnteredIdNumber] = useState('');
  const [others, setOthers] = useState('');
  const [noIdProof, setNoIdProof] = useState('');
  const [selectedValue, setSelectedValue] = useState('');
  const [SetSelectedValue, setSetSelectedValue] = useState('');
  const [selectedId, setSelectedId] = useState('NoIDProof');
  const [selectedIdType, setSelectedIdType] = useState('');
  const [showSendOtpView, setShowSendOtpView] = useState(false);
  const [showEnterOtpView, setShowEnterOtpView] = useState(false);
  const [showEnterIdProof, setShowEnterIdProof] = useState(false);
  const [showOtherIdProof, setShowOtherIdProof] = useState(false);
  const [showMultiRecord, setShowMultiRecord] = useState(false);
  const [showReCitizenRegister, setShowReCitizenRegister] = useState(false);
  const isSendotpIn = props.isSendotpIn || false;
  const [isSendOtpDisable, setIsSendOtpDisable] = useState(false);
  const [isGettingCitizenInfo, setIsGettingCitizenInfo] = useState(false);
  const [showDeRegisterDisclaimer, setShowDeRegisterDisclaimer] = useState(false);
  const [resendOtpDisabled, setResendOtpDisabled] = useState(false);


  useEffect(() => {
    // Subscribe to the navigation focus listener
    const unsubscribe = navigation.addListener('focus', () => {
      setUsername('');
      setMobileNumber('');
      setOtp('');
      setEnteredOtp('');
      setIsOtpSent(false);
      setShowOtpModal(false);
      setMobileNumberEditable(true);
      setResentOtpDisabled(false);
      setTimer(30);
      setLoginTimer(10);
      setEnteredIdNumber('');
      setOthers('');
      setNoIdProof('');
      setSelectedValue('');
      setSelectedId('NoIDProof');
      setSelectedIdType('');
      setShowSendOtpView(true);
      setShowEnterOtpView(false);
      setShowEnterIdProof(false);
      setShowOtherIdProof(false);
      setShowMultiRecord(false);
      setShowReCitizenRegister(false);
         setShowReCitizenRegister(false);
  setShowEnterOtpView(false);
    });

    // BackHandler event listener
    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackButton);

    return () => {
      unsubscribe();
      backHandler.remove();
    };
  }, [navigation]);

  const handleBackButton = () => {
    Alert.alert("", global.stringsToRender.are_you_sure_you_want_exit,
      [
        {
          text: global.stringsToRender.cancel,
          onPress: () => null,
        },
        {
          text: global.stringsToRender.yes,
          onPress: () => BackHandler.exitApp(),
        }
      ]
    );
    return true;
  };
  useEffect(() => {
    // Check for citizen data success
    if (props.isCitizenDataSuccess) {
      validateCitizenData();
    } else if (!props.isCitizenDataSuccess && props.citizenInfoError !== '') {
      Alert.alert(global.stringsToRender.something_went_wrong);
    }

    // Check for OTP success
    if (props.isSendotpSuccess) {
      checkIfUserModelUndefined();
    } else if (!props.isSendotpSuccess && props.SendotpError !== '') {
      props.setSendotpSuccess();
      props.setSendotpError();
      Alert.alert(global.stringsToRender.something_went_wrong);
    }

    let loginInterval; // Declare it at the top of your component.

    // Handle timer state
    if (timer === 0) {
      clearInterval(interval);
    }

    if (loginTimer === 0) {
      clearInterval(loginInterval);
    }

    // Optionally, you can add cleanup for intervals if you want to clear them
    // when the component unmounts
    return () => {
      clearInterval(interval);
      clearInterval(loginInterval);
    };
  }, [props.isCitizenDataSuccess, props.citizenInfoError, props.isSendotpSuccess, props.SendotpError, timer, loginTimer]);

  const updateHandler = () => {
    forceUpdate()
  }

  useEffect(() => {
    // Your setup logic goes here (e.g., starting interval, adding listeners)
    unsubscribe = navigation.addListener('focus', () => {
      // Your navigation listener logic
    });

    interval = setInterval(() => {
      // Your interval logic
    }, 1000);

    // Adding the BackHandler listener
   const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackButton);

    // Cleanup logic (equivalent to componentWillUnmount)
    return () => {
      if (unsubscribe) unsubscribe(); // Remove the navigation listener
      if (interval) clearInterval(interval); // Clear the interval

      // Remove the BackHandler event listener
      backHandler.remove()
    };
  }, [navigation]); // Runs once on mount and cleans up on unmount

  const userLoginButton = () => { //not used 
    if (enteredOtp === props.userLoginModel.DynamicOTP) {
      saveUserData();
      setEnteredOtp('');
      setMobileNumber('');
      handleSetIsOtpSent(false);
      setMobileNumberEditable(true);
      setIsSendOtpDisable(false);
      clearTimeout(resendOtpTimeout);

      // Navigate to HomeScreen
      props.navigation.navigate('HomeScreen');
    } else {
      // Alert.alert(global.stringsToRender.otp_did_not_match);
    }
  };

  const resendButton = () => {
    console.log("called")
    // Reset the timers
    setTimer(30);
    setLoginTimer(10);

    // Call the sendOtp function from props with mobileNumber and the second argument (0 in this case)
    props.sendOtp(mobileNumber, 0);
  };


  const onMobileNumberChanged = (mobileNumber) => {
    setMobileNumber(mobileNumber);
    setIsSendOtpDisable(false);
    setTimer(30);
    setResendOtpDisabled(true);
  };
  const handleSetIsOtpSent = (isOtpSentValue) => {
    setIsOtpSent(isOtpSentValue); // Set the value of isOtpSent
  };

  const checkIfUserModelUndefined = () => {
     console.log("API Response:", props.userSendotpModel)
    props.setSendotpSuccess();  // Call the action to set send OTP success
    let isCitizenExist;
    let otp;

    if (props.userSendotpModel && props.userSendotpModel[0] !== undefined) {
      isCitizenExist = props.userSendotpModel[0].IsCitizenExist;
      console.log("IsCitizenExist:", isCitizenExist);

      if (isCitizenExist === true) {
        otp = props.userSendotpModel[0].OTP;
        checkCitizenExixst(isCitizenExist, otp);
      } else {
        checkCitizenExixst(isCitizenExist);
      }
    } else if (props.userSendotpModel !== undefined) {
      isCitizenExist = props.userSendotpModel.IsCitizenExist;
      checkCitizenExixst(isCitizenExist);
    }
  };

  useEffect(() => {
  // Disable Resend button initially
  setResentOtpDisabled(true);

  // Start countdown if timer > 0
  if (timer > 0) {
    const interval = setInterval(() => {
      setTimer((prevTimer) => prevTimer - 1);
    }, 1000);

    return () => clearInterval(interval);
  } else {
    setResentOtpDisabled(false);

    // props.sendOtp(mobileNumber, 0);

    // setTimer(30);

    const timeout = setTimeout(() => {
      setMobileNumberEditable(true);
      setResentOtpDisabled(false);
    }, 30000);

    return () => clearTimeout(timeout);
  }
}, [timer]);


  const checkCitizenExixst = (isCitizenExist, otp = null) => {
     console.log("checkCitizenExixst called with:", {isCitizenExist, otp});
    if (isCitizenExist === true && otp !== null) {
      props.setSendotpSuccess();

      setShowSendOtpView(false);
        // Only show re-register if not already showing
    if (!showReCitizenRegister) {
      setShowReCitizenRegister(true);
    }
      setTimer(30); // Reset the timer

    } else if (isCitizenExist === true && otp === null) {
      setShowSendOtpView(false);
      Alert.alert(global.stringsToRender.already_exists);
      props.navigation.navigate('LoginPage');

    } else {
      setIsOtpSent(true);
      props.setSendotpSuccess();
      setMobileNumberEditable(false);
      setResendOtpDisabled(true);
      setShowEnterOtpView(true);
      setIsSendOtpDisable(true);
      setTimer(30); // Start the timer
    }
  };

  const onSelectMultiRecordItem = (item, position) => {
    if (item.IsExistUser) {
      Alert.alert(global.stringsToRender.existing_user);
    } else {
      setShowEnterIdProof(false);
      setShowMultiRecord(false);
      props.passDataForRegistration(mobileNumber, position);
      props.navigation.navigate('RegistrationPage');
    }
  };

  const onSelectIdProofType = (item) => {
    setSelectedId('NoIDProof'); // Set to 'NoIDProof' as default
    if (item.label === global.stringsToRender.family_member_id || item.label === global.stringsToRender.aadhaar_number) {
      // Show related ID proof options
      // setShowOtherIdProof(false);
      // setShowEnterIdProof(true);  
      // setSelectedIdType(item.label); 
    } else if (item.label === global.stringsToRender.others) {
      setShowOtherIdProof(true);
      setShowEnterIdProof(false);
    } else if (item.label === "NoIDProof") {
      setShowOtherIdProof(false);
      setShowEnterIdProof(false);
      props.passDataForRegistration(mobileNumber, 0);
      props.navigation.navigate('RegistrationPage');
    } else if (item === "PAN Card" || item === "Ration Card" || item === "Old Age Pensioner Id" ||
      item === "Fruits Id" || item === "Labour Id" || item === "MGNREGA Job Card") {
      setSelectedIdType(item);
      setShowOtherIdProof(true);
      setShowEnterIdProof(true);
    }
  };

  const proceedClicked = () => {
    props.passDataForRegistration(mobileNumber, 0);
    props.navigation.navigate('RegistrationPage');
  };

  const onPressSendOtp = () => {
  if (!mobileNumber.trim() || mobileNumber.length !== 10 || isNaN(mobileNumber)) {
    Alert.alert(global.stringsToRender.please_enter_valid_mobile_number);
    return;
  }
  props.sendOtp(mobileNumber, 0);
};
  // const onPressSendOtp = () => {
  //   if (!mobileNumber.trim()) {
  //     alert(global.stringsToRender.please_enter_mobile_number);
  //     return;
  //   }
  //   if (mobileNumber.length < 10) {
  //     alert(global.stringsToRender.please_enter_valid_mobile_number);
  //     return;
  //   }
  //   props.sendOtp(mobileNumber, 0);
  //   // Uncomment below if you need to show OTP view modal or any other logic
  //   // setShowEnterOtpView(true); 
  // };

  onSelectRadioButtonItem = (idType) => {

  }

  const verifyCitizenData = () => {
    switch (selectedIdType) {
      case global.stringsToRender.aadhaar_number:
        props.getCitizenInformation('', '', enteredIdNumber, 8, '');
        break;
      case global.stringsToRender.family_member_id:
        Alert.alert("yet to implement");
        break;
      case 'PAN Card':
        Alert.alert("yet to implement");
        break;
      case 'Ration Card':
        props.getCitizenInformation(enteredIdNumber, '', '', '', 2);
        break;
      case 'Old Age Pensioner Id':
        Alert.alert("yet to implement");
        break;
      case 'Fruits Id':
        Alert.alert("yet to implement");
        break;
      case 'Labour Id':
        Alert.alert("yet to implement");
        break;
      case 'MGNREGA Job Card':
        Alert.alert("yet to implement");
        break;
      default:
        Alert.alert("Please select a valid ID type");
    }
  };

  const verifyOtp = () => {
    if (otp == props.userSendotpModel.OTP) {
      setShowSendOtpView(!showSendOtpView)

      //  this.saveUserData();
      setEnteredOtp('');
      //  this.setMobileNumber('');
      setShowEnterOtpView(false);
      setMobileNumberEditable(true);
      setIsSendOtpDisable(false);
      //  clearTimeout(this.resendOtpTimeout);
    } else {
      Alert.alert(global.stringsToRender.otp_did_not_match);
    }
  }

  const validateCitizenData = () => {
    props.setCitizenDataSuccess();

    const { Member_model_details, IsExistUser } = props.citizenInfo;

    if (Member_model_details.length <= 0) {
      Alert.alert(global.stringsToRender.enter_valid_id_proof);
    } else if (Member_model_details.length === 1) {
      // Bypass existing user validation for now
      if (IsExistUser) {
        Alert.alert(global.stringsToRender.existing_user);
      } else {
        setShowEnterIdProof(false);
        props.passDataForRegistration(mobileNumber, 0);
        props.navigation.navigate('RegistrationPage');
      }
    } else if (Member_model_details.length > 1) {
      setShowMultiRecord(true);
    }
  };

  const otherIDSelected = (itemValue) => { //not used in class
    setSelectedValue(itemValue);
  };

  const backpressed = () => {
    props.navigation.navigate('LoginPage');
    setShowSendOtpView(false);
  };

  const SetShowDeRegisterDisclaimer = () => {
    setShowDeRegisterDisclaimer(!showDeRegisterDisclaimer);
  };

  const disclaimerCancelClicked = () => {
    setShowDeRegisterDisclaimer();

    const home = global.stringsToRender.home;
    const { navigate } = props.navigation;
    props.navigation.navigate('HomeScreen', { screen: home });
  };

  const SetShowReCitizenRegister = () => {
    setShowReCitizenRegister(!showReCitizenRegister);
  };

  const showReCitizenRegisterCancel = () => {
    SetShowReCitizenRegister(false); 

    const { navigate } = props.navigation;
    props.navigation.navigate('LoginPage');
  };

  const showReCitizenRegisterSubmit = (mobileNumber, otp) => {
    console.log("mobileNumber, otp",mobileNumber, otp)
    const enteredOtp = parseInt(otp);

    if (enteredOtp === props.userSendotpModel[0].OTP) {
      SetShowReCitizenRegister(false);
      props.getReCitizenRegistertion(mobileNumber);

      Alert.alert(global.stringsToRender.re_user);
      props.navigation.navigate('LoginPage');
    } else if (otp !== props.userSendotpModel[0].OTP) {
      Alert.alert(global.stringsToRender.otp_did_not_match);
    }
  };

  const cancelClicked = () => {
    setShowReCitizenRegister(false);
    props.navigation.navigate('LoginPage');
    // setShowSendOtpView(true); // Show the OTP view again
  };
  const navigation = useNavigation();
  const data = [
    { label: global.stringsToRender.family_member_id, value: global.stringsToRender.family_member_id },
    { label: "NoIDProof", value: global.stringsToRender.no_id_proof }
  ];
  return (
    <CitizenInformationPresent
      navigate={props.navigate}
      data={data}
      backpressed={backpressed}
      updateHnadler={updateHandler}
      isSendotpIn={isSendotpIn}
      onMobileNumberChanged={onMobileNumberChanged}
      mobileNumberEditable={mobileNumberEditable}
      isSendOtpDisable={isSendOtpDisable}
      showSendOtpView={showSendOtpView}
      setShowSendOtpView={setShowSendOtpView}
      showEnterOtpView={showEnterOtpView}
      setOtp={setOtp}
      verifyOtp={verifyOtp}
      resendButton={resendButton}
      proceedClicked={proceedClicked}
      showMultiRecord={showMultiRecord}
      setShowMultiRecord={setShowMultiRecord}
      showOtherIdProof={showOtherIdProof}
      selectedValue={selectedValue}
      showEnterIdProof={showEnterIdProof}
      isOtpSent={isOtpSent}
      setShowEnterIdProof={setShowEnterIdProof}
      selectedIdType={selectedIdType}
      selectedId={selectedId}
      isGettingCitizenInfo={isGettingCitizenInfo}
      memberModelDetails={props.citizenInfo?.Member_model_details}
      onPressSendOtp={onPressSendOtp}
      timer={timer}
      loginTimer={loginTimer}
      mobileNumber={mobileNumber}
      resentOtpDisabled={resentOtpDisabled}
      setMobileNumber={setMobileNumber}
      setEnteredIdNumber={setEnteredIdNumber}
      onSelectIdProofType={onSelectIdProofType}
      verifyCitizenData={verifyCitizenData}
      onSelectMultiRecordItem={onSelectMultiRecordItem}
      showDeRegisterDisclaimer={showDeRegisterDisclaimer}
      setShowDeRegisterDisclaimer={SetShowDeRegisterDisclaimer}
      disclaimerCancelClicked={disclaimerCancelClicked}
      showReCitizenRegister={showReCitizenRegister}
      setshowReCitizenRegister={SetShowReCitizenRegister}
      showReCitizenRegisterCancel={() => showReCitizenRegisterCancel(false)}
      showReCitizenRegisterSubmit={() => showReCitizenRegisterSubmit(mobileNumber, otp)}
      cancelClicked={cancelClicked}
    />
  )
}

//map state in reducers
const mapStateToProps = (state) => {
  return {
    isSendotpIn: state.citizenInformation.isSendotpIn,
    userSendotpModel: state.citizenInformation.userSendotpModel,
    isSendotpSuccess: state.citizenInformation.isSendotpSuccess,
    SendotpError: state.citizenInformation.SendotpError,
    isGettingCitizenInfo: state.citizenInformation.isGettingCitizenInfo,
    isCitizenDataSuccess: state.citizenInformation.isCitizenDataSuccess,
    citizenInfoError: state.citizenInformation.citizenInfoError,
    citizenInfo: state.citizenInformation.citizenInfo,
    username: state.citizenInformation.username,
    otp: state.citizenInformation.otp,
    others: state.citizenInformation.others,
    noIdProof: state.citizenInformation.noIdProof,
    selectedValue: state.citizenInformation.selectedValue,
    setSelectedValue: state.citizenInformation.setSelectedValue,
    selectedId: state.citizenInformation.selectedId,

    ReCitizenRegistertionModal: state.citizenInformation.ReCitizenRegistertionModal,
    isReCitizenRegistertionIn: state.citizenInformation.isReCitizenRegistertionIn,
    isReCitizenRegistertionSuccess: state.citizenInformation.isReCitizenRegistertionSuccess,
    ReCitizenRegistertionError: state.citizenInformation.ReCitizenRegistertionError,
  }
}

//map dispatch calls from actions
const mapDispatchToProps = (dispatch) => {
  return {
    sendOtp: (mobileNumber, flag) => dispatch(CitizenInformationAction.sendOtp(mobileNumber, flag)),
    setSendotpSuccess: () => dispatch(CitizenInformationAction.setSendotpSuccess()),
    setSendotpError: () => dispatch(CitizenInformationAction.setSendotpError()),
    getCitizenInformation: (otherIdNumber, idProofNumber, aadhaarNumber, iDProofType, otherIDProof) => dispatch(CitizenInformationAction.getCitizenInformation(otherIdNumber, idProofNumber, aadhaarNumber, iDProofType, otherIDProof)),
    setCitizenDataSuccess: () => dispatch(CitizenInformationAction.setCitizenDataSuccess()),
    passDataForRegistration: (mobileNumber, multiRecordIndex) => dispatch(CitizenInformationAction.passDataForRegistration(mobileNumber, multiRecordIndex)),
    //  passDataForRegistration: (mobileNumber, multiRecordIndex) => dispatch(CitizenInformationAction.passDataForRegistration(mobileNumber)),
    getReCitizenRegistertion: (mobileNumber) => dispatch(CitizenInformationAction.getReCitizenRegistertion(mobileNumber)),
    setReCitizenRegistertionSuccess: () => dispatch(CitizenInformationAction.setReCitizenRegistertionSuccess())
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(CitizenInformation);
