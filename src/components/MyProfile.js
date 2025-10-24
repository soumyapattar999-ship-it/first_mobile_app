//dependencies
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { StyleSheet, View, Text,KeyboardAvoidingView, TextInput, TouchableOpacity, Image, TouchableHighlight, Modal, ScrollView, Dimensions, Alert, BackHandler } from 'react-native';
import { connect } from 'react-redux';
import { Picker } from '@react-native-picker/picker';
import CheckBox from '@react-native-community/checkbox';
import DateTimePicker from '@react-native-community/datetimepicker';
import Icon from 'react-native-vector-icons/FontAwesome5';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

//packages within the application
import HeaderDrawerView from '../views/HeaderDrawerView';
import FooterView from '../views/FooterView';
import Strings from '../res/Stringindex';
import SendOtpView from '../views/SendOtpView';
import * as CitizenInformationAction from '../actions/CitizenInformationAction'
import * as RegistrationActions from '../actions/RegistrationActions';
import * as MyProfileAction from '../actions/MyProfileAction';
import * as RegisteredCitizenInfoAction from '../actions/RegisteredCitizenInfoAction';
import { styles } from '../styles/RegistrationStyleSheet.js';
import { appStyles } from '../styles/pgrsStyles.js';
import { HARDWARE_BACK_PRESS, PERMANENT_ADDRESS, PRESENT_ADDRESS, OTHER_ADDRESS, CREATION_MODE, PASSWORD_REX, STORED_REGISTER_ID } from '../constants/Constants';
import colors from '../res/colors';

const MyProfile = (props) => {
  const scrollViewRef = useRef();
  const [isNotEditable, setIsNotEditable] = useState(true);
  const [isAddressNotEditable, setIsAddressNotEditable] = useState(true);
  const [mobileNumber, setMobileNumber] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedTitle, setSelectedTitle] = useState('');
  const [userName, setUserName] = useState('');
  const [gender, setGender] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [dob, setDob] = useState(new Date());
  const [fOrSName, setFOrSName] = useState(props.RegisteredcitizenInfo?.Father_Spouse_name || '');
  const [permanentAddress, setPermanentAddress] = useState('');
  const [permanentPinCode, setPermanentPinCode] = useState('');
  const [presentAddress, setPresentAddress] = useState('');
  const [pinCode, setPinCode] = useState(props.RegisteredcitizenInfo?.pincode || '');
  const [otherAddress, setOtherAddress] = useState('');
  const [otherPinCode, setOtherPinCode] = useState('');
  const [selectedCaste, setSelectedCaste] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);

  // District, Taluk, GP, Village states
  const [permanentSelectedDistrict, setPermanentSelectedDistrict] = useState(null);
  const [presentSelectedDistrict, setPresentSelectedDistrict] = useState(props.RegisteredcitizenInfo?.CurrentDistrict_name || null);
  const [otherSelectedDistrict, setOtherSelectedDistrict] = useState(null);

  const [permanentSelectedTaluk, setPermanentSelectedTaluk] = useState(null);
  const [presentSelectedTaluk, setPresentSelectedTaluk] = useState(props.RegisteredcitizenInfo?.CurrentTaluk_name || null);
  const [otherSelectedTaluk, setOtherSelectedTaluk] = useState(null);

  const [permanentSelectedGP, setPermanentSelectedGP] = useState(null);
  const [presentSelectedGP, setPresentSelectedGP] = useState(props.RegisteredcitizenInfo?.CurrentPanchayat_name || null);
  const [otherSelectedGP, setOtherSelectedGP] = useState(null);

  const [permanentSelectedVillage, setPermanentSelectedVillage] = useState(null);
  const [presentSelectedVillage, setPresentSelectedVillage] = useState(props.RegisteredcitizenInfo?.CurrentVillage_name || null);
  const [otherSelectedVillage, setOtherSelectedVillage] = useState(null);

  // District, Taluk, GP, Village IDs
  const [permanentSelectedDistrictId, setPermanentSelectedDistrictId] = useState(null);
  const [presentSelectedDistrictId, setPresentSelectedDistrictId] = useState(props.RegisteredcitizenInfo?.District || null);
  const [otherSelectedDistrictId, setOtherSelectedDistrictId] = useState(null);

  const [permanentSelectedTalukId, setPermanentSelectedTalukId] = useState(null);
  const [presentSelectedTalukId, setPresentSelectedTalukId] = useState(props.RegisteredcitizenInfo?.Taluk || null);
  const [otherSelectedTalukId, setOtherSelectedTalukId] = useState(null);

  const [permanentSelectedGPId, setPermanentSelectedGPId] = useState(null);
  const [presentSelectedGPId, setPresentSelectedGPId] = useState(props.RegisteredcitizenInfo?.Panchayat || null);
  const [otherSelectedGPId, setOtherSelectedGPId] = useState(null);

  const [permanentSelectedVillageId, setPermanentSelectedVillageId] = useState(null);
  const [presentSelectedVillageId, setPresentSelectedVillageId] = useState(props.RegisteredcitizenInfo?.Village || null);
  const [otherSelectedVillageId, setOtherSelectedVillageId] = useState(null);

  // Other states
  const [genderCBDisabled, setGenderCBDisabled] = useState(false);
  const [isMaleChecked, setIsMaleChecked] = useState(false);
  const [isFemaleChecked, setIsFemaleChecked] = useState(false);
  const [isPresentAdChecked, setIsPresentAdChecked] = useState(true);
  const [isOtherAdChecked, setIsOtherAdChecked] = useState(false);
  const [passwordModalVisible, setPasswordModalVisible] = useState(false);
  const [showOtherAddressView, setShowOtherAddressView] = useState(false);
  const [showSendOtpView, setShowSendOtpView] = useState(false);

  const [otp, setOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [mobileNumberEditable, setMobileNumberEditable] = useState(true);
  const [resentOtpDisabled, setResentOtpDisabled] = useState(false);
  const [timer, setTimer] = useState(30);
  const [loginTimer, setLoginTimer] = useState(10);
  const [showEnterOtpView, setShowEnterOtpView] = useState(false);
  const [languageUpdated, setLanguageUpdated] = useState(true);

  const [registerID, setRegisterID] = useState(null);
  const [isSendOtpDisable, setIsSendOtpDisable] = useState(false);
  const [pinCOde, setPinCOde] = useState('');

  // Ref hooks for intervals
  const intervalRef = useRef(null);
  const loginIntervalRef = useRef(null);
  const timeoutRef = useRef(null);
  // Lifecycle replacements
  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      resetState();
      getRegisterID();
      props.getDistrictList();
    });

    const backHandler = BackHandler.addEventListener(HARDWARE_BACK_PRESS, handleBackButton);

    return () => {
      unsubscribe();
      backHandler.remove()
    };
  }, [props.navigation]);

  // Reset state function
  const resetState = () => {
    setIsNotEditable(true);
    setIsAddressNotEditable(true);
    setMobileNumber('');
    setNewPassword('');
    setConfirmPassword('');
    setSelectedTitle('');
    setUserName('');
    setGender('');
    setDateOfBirth('');
    setDob(new Date());
    setFOrSName(props.RegisteredcitizenInfo?.Father_Spouse_name || '');
    setPermanentAddress('');
    setPermanentPinCode('');
    setPresentAddress('');
    setPinCode(props.RegisteredcitizenInfo?.pincode || '');
    setOtherAddress('');
    setOtherPinCode('');
    setSelectedCaste('');
    setShowDatePicker(false);
    setPresentSelectedDistrict(props.RegisteredcitizenInfo?.CurrentDistrict_name || null);
    setPresentSelectedTaluk(props.RegisteredcitizenInfo?.CurrentTaluk_name || null);
    setPresentSelectedGP(props.RegisteredcitizenInfo?.CurrentPanchayat_name || null);
    setPresentSelectedVillage(props.RegisteredcitizenInfo?.CurrentVillage_name || null);
  };

  // Back button handler
  const handleBackButton = () => {
    props.navigation.toggleDrawer();
    return true;
  };

  // Effect to handle prop changes (similar to componentDidUpdate)
  useEffect(() => {
    if (props.isRegistrationSuccess) {
      console.log("word display", Strings['string_kn'])
      console.log("word display in eng", Strings['strings'])
      Alert.alert("Saved Successfully");
      setIsNotEditable(true);
      setIsAddressNotEditable(true);
      getRegisterID().then(() => {
        // props.registeredCitizenInfo(registerID); 
        props.setIsRegistrationSuccessSuccess();
        props.setMyprofileSaveError();
      });
      props.setIsRegistrationSuccessSuccess();
      props.setMyprofileSaveError();
    } else if (!props.isRegistrationSuccess && props.myprofileSaveError !== '') {
      setIsNotEditable(true);
      setIsAddressNotEditable(true);
      props.setIsRegistrationSuccessSuccess();
      props.setMyprofileSaveError();
      Alert.alert("Profile update failed please try later");
    }

    if (props.isSendotpSuccess) {
      checkCitizenExist(props.userSendotpModel.IsCitizenExist);
    } else if (!props.isSendotpSuccess && props.SendotpError !== '') {
      props.setSendotpSuccess();
      props.setSendotpError();
      Alert.alert(global.stringsToRender.something_went_wrong);
    }

    if (timer === 0) {
      clearInterval(intervalRef.current);
    }

    if (loginTimer === 0) {
      clearInterval(loginIntervalRef.current);
    }

    if (props.isPasswordSaveSuccess) {
      setPasswordModalVisible(false);
      Alert.alert("Password Saved Successfully");
      props.setIsPasswordSuccess();
      props.setPasswordError();
    } else if (!props.isPasswordSaveSuccess && props.passwordError !== '') {
      props.setIsPasswordSuccess();
      props.setPasswordError();
      Alert.alert("Registration failed please try later");
    }
  }, [
    props.isRegistrationSuccess,
    props.myprofileSaveError,
    props.isSendotpSuccess,
    props.SendotpError,
    props.isPasswordSaveSuccess,
    props.passwordError,
    timer,
    loginTimer,
  ]);

  const updateHandler = () => {
    setLanguageUpdated(!languageUpdated);
  };
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackButton);

    return () => {
      backHandler.remove()
    };
  }, []);

  // Fetch registration ID from AsyncStorage
  const getRegisterID = async () => {
    try {
      const storedRegisterID = await AsyncStorage.getItem(STORED_REGISTER_ID);
      
    console.log("Clicked storedRegisterID:-", storedRegisterID);
      if (storedRegisterID) {
        setRegisterID(storedRegisterID);
        props.registeredCitizenInfo(storedRegisterID);
        console.log("Updated RegisteredcitizenInfo:", props.RegisteredcitizenInfo);
      } else if (props.userLoginModel?.RegisterID) {
        props.registeredCitizenInfo(props.userLoginModel.RegisterID);
      } else {
        props.navigation.navigate('LoginPage');
      }
    } catch (error) {
      props.navigation.navigate('LoginPage');
    }
  };

  // Check if the citizen exists
  // const checkCitizenExist = (isCitizenExist) => {
  //   if (!isCitizenExist) {
  //     Alert.alert("You have not registered \n Please register");
  //     props.setSendotpSuccess();
  //     props.navigation.navigate('LoginPage');
  //   } else {
  //     props.setSendotpSuccess();
  //     setMobileNumberEditable(false);
  //     setResentOtpDisabled(true);
  //     setShowEnterOtpView(true);
  //     setIsSendOtpDisable(true);
  //     startTimer();
  //   }
  // };
  const checkCitizenExist = (isCitizenExist, otp = null) => {
  console.log("checkCitizenExist called with:", { isCitizenExist, otp });
  
  if (isCitizenExist) {
    // Citizen exists - handle based on whether we have OTP
    if (otp !== null) {
      // Existing user with OTP - show re-register flow
      props.setSendotpSuccess();
      setShowSendOtpView(false);
      setShowReCitizenRegister(true);
      setTimer(30);
    } else {
      // Existing user without OTP - show message
      props.setSendotpSuccess();
      Alert.alert(global.stringsToRender.already_exists);
      props.navigation.navigate('LoginPage');
    }
  } else {
    // New user - proceed with OTP verification
    props.setSendotpSuccess();
    setIsOtpSent(true);
    setMobileNumberEditable(false);
    setResentOtpDisabled(true);
    setShowEnterOtpView(true);
    setIsSendOtpDisable(true);
    startTimer();
  }
};

  // Timer logic
  const startTimer = () => {
    setTimer(30);
    intervalRef.current = setInterval(() => {
      setTimer((prevTimer) => {
        if (prevTimer <= 1) {
          clearInterval(intervalRef.current);
          return 0;
        }
        return prevTimer - 1;
      });
    }, 1000);

    timeoutRef.current = setTimeout(() => {
      setResentOtpDisabled(false);
    }, 30000);
  };


  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  //update picker with district list

  const districtPickerList = () => {
    return props.districtListData.map((item) => {
      // Determine the village name based on the language set
      const districtName =
        global.stringsToRender === Strings['string_kn'] && item.dist_name_kannada !== null
          ? item.dist_name_kannada
          : item.district_name;

      return (
        <Picker.Item key={item.district_id} label={districtName} value={districtName} />
      );
    });
  };
  //update picker with taluk list
  useEffect(() => {
    console.log("props.presentTalukListData", props.presentTalukListData);
  }, [props.presentTalukListData])

  const talukPickerList = (flag) => {
    if (flag === PERMANENT_ADDRESS) {
      return props.permanentTalukListData.map((item, key) => {
        return (
          <Picker.Item label={item.taluk_name} key={key} value={item.taluk_name} />
        );
      });
    } else if (flag === PRESENT_ADDRESS) {
      return props.presentTalukListData.map((item, key) => {
        const label = global.stringsToRender === Strings['string_kn'] && item.taluk_kannada_name
          ? item.taluk_kannada_name
          : item.taluk_name;
        return (
          <Picker.Item label={label} key={key} value={label} />
        );
      });
    } else if (flag === OTHER_ADDRESS) {
      return props.otherTalukListData.map((item, key) => {
        const label = global.stringsToRender === Strings['string_kn'] && item.taluk_kannada_name
          ? item.taluk_kannada_name
          : item.taluk_name;
        return (
          <Picker.Item label={label} key={key} value={label} />
        );
      });
    }
  };

  //update picker with gp list list
  const gPPickerList = (flag) => {
    if (flag === PERMANENT_ADDRESS) {
      return (props.permanentgPListData.map((item, key) => {
        return (
          <Picker.Item label={item.gram_panchayat_name} key={item.gp_id} value={item.gram_panchayat_name} />)
      }));
    } else if (flag === PRESENT_ADDRESS) {
      return (props.presentgPListData.map((item, key) => {
        if (global.stringsToRender === Strings['string_kn']) {
          if (item.gram_panchayat_kannada_name !== null) {
            return (<Picker.Item label={item.gram_panchayat_kannada_name} key={item.gp_id} value={item.gram_panchayat_kannada_name} />)
          } else {
            return (<Picker.Item label={item.gram_panchayat_name} key={item.gp_id} value={item.gram_panchayat_name} />)
          }
        }
        else if (global.stringsToRender === Strings['strings']) {
          return (<Picker.Item label={item.gram_panchayat_name} key={item.gp_id} value={item.gram_panchayat_name} />)
        }
      }));
    } else if (flag === OTHER_ADDRESS) {
      return (props.othergPListData.map((item, key) => {
        if (global.stringsToRender === Strings['string_kn']) {
          if (item.gram_panchayat_kannada_name !== null) {
            return (<Picker.Item label={item.gram_panchayat_kannada_name} key={item.gp_id} value={item.gram_panchayat_kannada_name} />)
          } else {
            return (<Picker.Item label={item.gram_panchayat_name} key={item.gp_id} value={item.gram_panchayat_name} />)
          }
        }
        else if (global.stringsToRender === Strings['strings']) {
          return (<Picker.Item label={item.gram_panchayat_name} key={item.gp_id} value={item.gram_panchayat_name} />)
        }
      }));
    }
  }

  //update picker with village list
  const villagePickerList = (flag) => {
    if (flag == PERMANENT_ADDRESS) {
      return (props.permanentVillageListData.map((item, key) => {
        return (
          <Picker.Item label={item.village_name} key={item.village_id} value={item.village_name} />)
      }));
    } else if (flag == PRESENT_ADDRESS) {
      return (props.presentVillageListData.map((item, key) => {
        if (global.stringsToRender === Strings['string_kn']) {
          if (item.village_kannada_name !== null) {
            return (<Picker.Item label={item.village_kannada_name} key={item.village_id} value={item.village_kannada_name} />)
          } else {
            return (<Picker.Item label={item.village_name} key={item.village_id} value={item.village_name} />)
          }
        }
        else if (global.stringsToRender === Strings['strings']) {
          return (<Picker.Item label={item.village_name} key={item.village_id} value={item.village_name} />)
        }
      }));
    } else if (flag == OTHER_ADDRESS) {
      return (props.otherVillageListData.map((item, key) => {
        if (global.stringsToRender === Strings['string_kn']) {
          if (item.village_kannada_name !== null) {
            return (<Picker.Item label={item.village_kannada_name} key={item.village_id} value={item.village_kannada_name} />)
          } else {
            return (<Picker.Item label={item.village_name} key={item.village_id} value={item.village_name} />)
          }

        }
        else if (global.stringsToRender === Strings['strings']) {
          return (<Picker.Item label={item.village_name} key={item.village_id} value={item.village_name} />)
        }
      }));
    }
  }

  // const villagePickerList = (flag) =>{
  //   if (flag === PERMANENT_ADDRESS){
  //     return( props.permanentVillageListData.map( (item, key) => {
  //       return(
  //         <Picker.Item label={item.village_name} key={item.village_id} value={item.village_name}  />)} ));
  //   }else if (flag===PRESENT_ADDRESS) {
  //     return( props.presentVillageListData.map( (item, key) => {
  //       if(global.stringsToRender === Strings['string_kn']){
  //         if (item.village_kannada_name !== null) {
  //            return(<Picker.Item label={item.village_kannada_name} key={item.village_id} value={item.village_kannada_name}  />)
  //         }else {
  //           return( <Picker.Item label={item.village_name} key={item.village_id} value={item.village_name}  />)
  //         }
  //      }
  //       else if (global.stringsToRender === Strings['strings']) {
  //         return( <Picker.Item label={item.village_name} key={item.village_id} value={item.village_name}  />)}
  //     } ));
  //   }else if (flag===OTHER_ADDRESS) {
  //     return( props.otherVillageListData.map( (item, key) => {
  //       if(global.stringsToRender === Strings['string_kn']){
  //         if (item.village_kannada_name !== null) {
  //            return(<Picker.Item label={item.village_kannada_name} key={item.village_id} value={item.village_kannada_name}  />)
  //         }else {
  //             return( <Picker.Item label={item.village_name} key={item.village_id} value={item.village_name}  />)
  //         }
  //      }
  //       else if (global.stringsToRender === Strings['strings']) {
  //         return( <Picker.Item label={item.village_name} key={item.village_id} value={item.village_name}  />)}
  //       } ));
  //   }
  // }


  //update picker with district list
  const districtList = () => {
    return (props.districtListData.map((item, key) => {
      return (
        <Picker.Item label={item.district_name} key={item.district_id} value={item.district_name} />)
    }));
  }

  //update picker with taluk list
  const talukList = (flag) => {
    if (flag === PERMANENT_ADDRESS) {
      return (props.permanentTalukListData.map((item, key) => {
        return (<Picker.Item label={item.taluk_name} key={key} value={item.taluk_name} />)
      }));
    } else if (flag === PRESENT_ADDRESS) {
      return (props.presentTalukListData.map((item, key) => {
        return (<Picker.Item label={item.taluk_name} key={key} value={item.taluk_name} />)
      }));
    } else if (flag === OTHER_ADDRESS) {
      return (props.otherTalukListData.map((item, key) => {
        return (<Picker.Item label={item.taluk_name} key={key} value={item.taluk_name} />)
      }));
    }
  }

  //update picker with gp list list
  const gPList = (flag) => {
    if (flag === PERMANENT_ADDRESS) {
      return (props.permanentgPListData.map((item, key) => {
        return (
          <Picker.Item label={item.gram_panchayat_name} key={item.gp_id} value={item.gram_panchayat_name} />)
      }));
    } else if (flag === PRESENT_ADDRESS) {
      return (props.presentgPListData.map((item, key) => {
        return (
          <Picker.Item label={item.gram_panchayat_name} key={item.gp_id} value={item.gram_panchayat_name} />)
      }));
    } else if (flag === OTHER_ADDRESS) {
      return (props.othergPListData.map((item, key) => {
        return (
          <Picker.Item label={item.gram_panchayat_name} key={item.gp_id} value={item.gram_panchayat_name} />)
      }));
    }
  }

  //update picker with village list
  const villageList = (flag) => {
    if (flag === PERMANENT_ADDRESS) {
      return (props.permanentVillageListData.map((item, key) => {
        return (
          <Picker.Item label={item.village_name} key={item.village_id} value={item.village_name} />)
      }));
    } else if (flag === PRESENT_ADDRESS) {
      return (props.presentVillageListData.map((item, key) => {
        return (
          <Picker.Item label={item.village_name} key={item.village_id} value={item.village_name} />)
      }));
    } else if (flag === OTHER_ADDRESS) {
      return (props.otherVillageListData.map((item, key) => {
        return (
          <Picker.Item label={item.village_name} key={item.village_id} value={item.village_name} />)
      }));
    }
  }

  //save selected district and call taluk list
  const setSelectedDistrict = (value, index, flag) => {
    if (index != 0) {
      if (flag === PERMANENT_ADDRESS) {
        setPermanentSelectedDistrict(value)
        setPermanentSelectedDistrictId(props.districtListData[index - 1]?.district_id)
      } else if (flag === PRESENT_ADDRESS) {
        setPresentSelectedDistrict(value)
        setPresentSelectedDistrictId(props.districtListData[index - 1]?.district_id)
      } else if (flag === OTHER_ADDRESS) {
        setOtherSelectedDistrict(value)
        setOtherSelectedDistrictId(props.districtListData[index - 1]?.district_id)
      }
      props.getTalukList(props.districtListData[index - 1]?.district_id, flag);
    }
  }

  //save selected taluk and call gp list
  const setSelectedTaluk = (value, index, flag) => {
    if (index != 0) {
      if (flag === PERMANENT_ADDRESS) {
        setPermanentSelectedTaluk(value);
        setPermanentSelectedTalukId(props.permanentTalukListData[index - 1]?.taluk_id);
        props.getGpList(props.permanentTalukListData[index - 1]?.taluk_id, flag);
      } else if (flag === PRESENT_ADDRESS) {
        setPresentSelectedTaluk(value)
        setPresentSelectedTalukId(props.presentTalukListData[index - 1].taluk_id)
        props.getGpList(props.presentTalukListData[index - 1]?.taluk_id, flag);
      } else if (flag === OTHER_ADDRESS) {
        setOtherSelectedTaluk(value)
        setOtherSelectedTalukId(props.otherTalukListData[index - 1].taluk_id)
        props.getGpList(props.otherTalukListData[index - 1]?.taluk_id, flag);

      }
    }
  }

  //save selected gram panchayat and call village list
  const setSelectedGramPanchayat = (value, index, flag) => {
    if (index != 0) {
      if (flag === PERMANENT_ADDRESS) {
        setPermanentSelectedGP(value);
        setPermanentSelectedGPId(props.permanentgPListData[index - 1].gp_id);
        props.getVillageList(props.permanentgPListData[index - 1].gp_id, flag);
      } else if (flag === PRESENT_ADDRESS) {
        setPresentSelectedGP(value);
        setPresentSelectedGPId(props.presentgPListData[index - 1].gp_id);
        props.getVillageList(props.presentgPListData[index - 1].gp_id, flag);
      } else if (flag === OTHER_ADDRESS) {
        setOtherSelectedGP(value);
        setOtherSelectedGPId(props.othergPListData[index - 1].gp_id);
        props.getVillageList(props.othergPListData[index - 1].gp_id, flag);
      }
    }
  }

  //save selected village
  const setSelectedVillage = (value, index, flag) => {
    if (index != 0) {
      if (flag === PERMANENT_ADDRESS) {
        setPermanentSelectedVillage(value);
        setPermanentSelectedVillageId(props.permanentVillageListData[index - 1].village_id);
      } else if (flag === PRESENT_ADDRESS) {
        setPresentSelectedVillage(value);
        setPresentSelectedVillageId(props.presentVillageListData[index - 1].village_id);
      } else if (flag === OTHER_ADDRESS) {
        setOtherSelectedVillage(value);
        setOtherSelectedVillageId(props.otherVillageListData[index - 1].village_id);
      }
    }
  }

  const startRegistration = async () => {
    console.log("startRegistration called");
    try {
      console.log("save start");
      let registration_model = {
        MobileNumber: props.RegisteredcitizenInfo.MobileNumber,
        otp: 0,
        isvalidotp: true,
        idprooftype: 9,
        familymemberid: "",
        aadhaarnumber: "",
        is_adhaar_full_lastdigit: "no",
        aadhaarlastname: "",
        aadhaarlastdigit: "",
        name: props.RegisteredcitizenInfo.Name,
        dob: props.RegisteredcitizenInfo.DOB,
        father_spouse_name: fOrSName,
        emailid: "",
        RegEmailID: "",
        Address: props.RegisteredcitizenInfo.Address,
        District: props.RegisteredcitizenInfo.District,
        Panchayat: props.RegisteredcitizenInfo.Panchayat,
        Taluk: props.RegisteredcitizenInfo.Taluk,
        pincode: props.RegisteredcitizenInfo.pincode,
        Village: props.RegisteredcitizenInfo.Village,
        OtherIDProof: "",
        OtherIDNumber: "",
        TitleType: props.RegisteredcitizenInfo.TitleType,
        GenderType: props.RegisteredcitizenInfo.GenderType,
        Id_Proof_Number: "",
        Citizen_Proof_Number: "",
        IdProofNumber: " ",
        Isverified: "Y",
        Registration_Status: 0,
        Registration_Number: 0,
        Citizen_Registration_Id: props.RegisteredcitizenInfo.Citizen_Registration_Id,
        permanent_address: props.RegisteredcitizenInfo.permanent_address,
        permanent_gp_id: props.RegisteredcitizenInfo.permanent_gp_id,
        permanent_village_id: props.RegisteredcitizenInfo.permanent_village_id,
        permanent_taluk_id: props.RegisteredcitizenInfo.permanent_taluk_id,
        permannet_dist_id: props.RegisteredcitizenInfo.permannet_dist_id,
        permanent_pincode: props.RegisteredcitizenInfo.permanent_pincode,
        other_address: props.RegisteredcitizenInfo.other_address,
        other_gp_id: props.RegisteredcitizenInfo.other_gp_id,
        other_village_id: props.RegisteredcitizenInfo.other_village_id,
        other_taluk_id: props.RegisteredcitizenInfo.other_taluk_id,
        other_dist_id: props.RegisteredcitizenInfo.other_dist_id,
        other_pincode: props.RegisteredcitizenInfo.other_pincode,
        dist_Id: 0,
        casteType: 1,
        isAddressSelected: false,
        isOtherAdressSelected: false,
        Member_DOB: "",
        Family_Member_Id: "",
        updated_by: 0,
        role_Id: 0,
        created_by: 0
      }
      props.saveMyProfile(registration_model);
      console.log("saveMyProfile", registration_model)
    } catch (error) {
      console.log("Error in startRegistration", error);
    }
  }

const startAddressRegistration = async () => {
  console.log("Current pincode before save:", pinCOde);
  console.log('Saving district ID:', presentSelectedDistrictId, 'Display:', presentSelectedDistrict);
  console.log('Current language:', global.stringsToRender);

  if (!presentSelectedDistrict || !presentSelectedDistrictId) {
    Alert.alert('Select District');
    return;
  }

  if (!presentSelectedTaluk || !presentSelectedTalukId) {
    Alert.alert('Select Taluk');
    return;
  }

  // if (!pinCOde || pinCOde.length !== 6) {
  //   Alert.alert('Enter a valid 6-digit Pincode');
  //   return;
  // }

  let registration_model = {
    MobileNumber: props.RegisteredcitizenInfo.MobileNumber,
    otp: 0,
    isvalidotp: true,
    idprooftype: 9,
    familymemberid: "",
    aadhaarnumber: "",
    is_adhaar_full_lastdigit: "no",
    aadhaarlastname: "",
    aadhaarlastdigit: "",
    name: props.RegisteredcitizenInfo.Name,
    dob: props.RegisteredcitizenInfo.DOB,
    father_spouse_name: props.RegisteredcitizenInfo.Father_Spouse_name,
    emailid: "",
    RegEmailID: "",
    Address: props.RegisteredcitizenInfo.Address,
    District: presentSelectedDistrictId,
    Panchayat: presentSelectedGPId,
    Taluk: presentSelectedTalukId,
    Village: presentSelectedVillageId,
    pincode: pinCOde ? pinCOde : "",
    // pincode:"",
    OtherIDProof: "",
    OtherIDNumber: "",
    TitleType: props.RegisteredcitizenInfo.TitleType,
    GenderType: props.RegisteredcitizenInfo.GenderType,
    Id_Proof_Number: "",
    Citizen_Proof_Number: "",
    IdProofNumber: " ",
    Isverified: "Y",
    Registration_Status: 0,
    Registration_Number: 0,
    Citizen_Registration_Id: props.RegisteredcitizenInfo.Citizen_Registration_Id,
    permanent_address: props.RegisteredcitizenInfo.permanent_address,
    permanent_gp_id: props.RegisteredcitizenInfo.permanent_gp_id,
    permanent_village_id: props.RegisteredcitizenInfo.permanent_village_id,
    permanent_taluk_id: props.RegisteredcitizenInfo.permanent_taluk_id,
    permannet_dist_id: props.RegisteredcitizenInfo.permannet_dist_id,
    permanent_pincode: props.RegisteredcitizenInfo.permanent_pincode,
    other_address: props.RegisteredcitizenInfo.other_address,
    other_gp_id: props.RegisteredcitizenInfo.other_gp_id,
    other_village_id: props.RegisteredcitizenInfo.other_village_id,
    other_taluk_id: props.RegisteredcitizenInfo.other_taluk_id,
    other_dist_id: props.RegisteredcitizenInfo.other_dist_id,
    other_pincode: props.RegisteredcitizenInfo.other_pincode,
    dist_Id: 0,
    casteType: 1,
    isAddressSelected: false,
    isOtherAdressSelected: false,
    Member_DOB: "",
    Family_Member_Id: "",
    updated_by: 0,
    role_Id: 0,
    created_by: 0
  };
 console.log("Sending pincode:", registration_model.pincode);
  console.log('Saving with:', {
    registration_model
  });

  await props.saveMyProfile(registration_model);

  setIsAddressNotEditable(true);
};
  // const startAddressRegistration = async () => {
  //   console.log('Saving district ID:', presentSelectedDistrictId, 'Display:', presentSelectedDistrict);
  //   console.log('Current language:', global.stringsToRender);
  //   if (presentSelectedDistrict !== null && presentSelectedDistrictId !== 0) {
  //     if (presentSelectedTaluk !== null && presentSelectedTalukId !== 0) {
  //       if (pinCOde !== '') {
  //         let registration_model = {
  //           MobileNumber: props.RegisteredcitizenInfo.MobileNumber,
  //           otp: 0,
  //           isvalidotp: true,
  //           idprooftype: 9,
  //           familymemberid: "",
  //           aadhaarnumber: "",
  //           is_adhaar_full_lastdigit: "no",
  //           aadhaarlastname: "",
  //           aadhaarlastdigit: "",
  //           name: props.RegisteredcitizenInfo.Name,
  //           dob: props.RegisteredcitizenInfo.DOB,
  //           father_spouse_name: props.RegisteredcitizenInfo.Father_Spouse_name,
  //           emailid: "",
  //           RegEmailID: "",
  //           Address: props.RegisteredcitizenInfo.Address,
  //           District: presentSelectedDistrictId,
  //           Panchayat: presentSelectedGPId,
  //           Taluk: presentSelectedTalukId,
  //           pincode: pinCOde,
  //           Village: presentSelectedVillageId,
  //           OtherIDProof: "",
  //           OtherIDNumber: "",
  //           TitleType: props.RegisteredcitizenInfo.TitleType,
  //           GenderType: props.RegisteredcitizenInfo.GenderType,
  //           Id_Proof_Number: "",
  //           Citizen_Proof_Number: "",
  //           IdProofNumber: " ",
  //           Isverified: "Y",
  //           Registration_Status: 0,
  //           Registration_Number: 0,
  //           Citizen_Registration_Id: props.RegisteredcitizenInfo.Citizen_Registration_Id,
  //           permanent_address: props.RegisteredcitizenInfo.permanent_address,
  //           permanent_gp_id: props.RegisteredcitizenInfo.permanent_gp_id,
  //           permanent_village_id: props.RegisteredcitizenInfo.permanent_village_id,
  //           permanent_taluk_id: props.RegisteredcitizenInfo.permanent_taluk_id,
  //           permannet_dist_id: props.RegisteredcitizenInfo.permannet_dist_id,
  //           permanent_pincode: props.RegisteredcitizenInfo.permanent_pincode,
  //           other_address: props.RegisteredcitizenInfo.other_address,
  //           other_gp_id: props.RegisteredcitizenInfo.other_gp_id,
  //           other_village_id: props.RegisteredcitizenInfo.other_village_id,
  //           other_taluk_id: props.RegisteredcitizenInfo.other_taluk_id,
  //           other_dist_id: props.RegisteredcitizenInfo.other_dist_id,
  //           other_pincode: props.RegisteredcitizenInfo.other_pincode,
  //           dist_Id: 0,
  //           casteType: 1,
  //           isAddressSelected: false,
  //           isOtherAdressSelected: false,
  //           Member_DOB: "",
  //           Family_Member_Id: "",
  //           updated_by: 0,
  //           role_Id: 0,
  //           created_by: 0
  //         }
  //         console.log('Saving with:', {
  //           districtId: presentSelectedDistrictId,
  //           districtDisplay: presentSelectedDistrict,
  //           language: global.stringsToRender
  //         });
  //         props.saveMyProfile(registration_model);
  //         console.log('props.save', registration_model)
  //       } 
  //       // else {
  //       //   Alert.alert('Enter Pincode');
  //       // }

  //     } else {
  //       Alert.alert('Select Taluk');
  //     }
  //   } else {
  //     Alert.alert('Select District');
  //   }
  // }

  useEffect(() => {
    console.log('Language changed to:', global.stringsToRender);
    console.log('Current district display:', presentSelectedDistrict);
  }, [global.stringsToRender]);

  const changePasswordClicked = () => {
    setTimer({ timer: 30, loginTimer: 10, })
    setMobileNumberEditable(false)
    setShowSendOtpView(!showSendOtpView)
  }

  const resendButton = () => {
    setTimer(prevState => ({
      ...prevState,
      timer: 30,
      loginTimer: 10
    }));

    props.sendOtp(props.RegisteredcitizenInfo.MobileNumber, 1);
  };

  const verifyOtp = () => {
  }

  // on click event of confirm password button
  const confirmPasswordClick = () => {
    if (newPassword !== '') {
      const pattern = new RegExp(PASSWORD_REX);
      if (!pattern.test(newPassword)) {
        Alert.alert(global.stringsToRender.please_enter_valid_password);
      } else if (confirmPassword !== '') {
        if (confirmPassword !== newPassword) {
          Alert.alert("Password did not match");
        } else {
          let confirmPasswordModel = {
            _HiddenNewPassword: newPassword,
            _HiddenConfirmNewPassword: newPassword,
            RegisterID: props.RegisteredcitizenInfo.Citizen_Registration_Id,
          }
          props.savePassword(confirmPasswordModel);
        }

      } else {
        Alert.alert('Please re enter password');
      }
    } else {
      Alert.alert('Please enter new password');
    }
  }

  const onChange = (event, selectedDate) => {
    if (showDatePicker) {
      setShowDatePicker({ showDatePicker: false })
      if (selectedDate !== undefined) {
        var month = selectedDate.getMonth() + 1;
        var date = selectedDate.getDate() + '-' + month + '-' + selectedDate.getFullYear();
        setDob({ dob: selectedDate })
        setDateOfBirth({ dateOfBirth: date })
      } else {
        setDob({ dob: new Date() })
        setDateOfBirth({ dateOfBirth: '' })
      }
    }
  };

  const onPressSendOtp = () => {
    props.sendOtp(props.RegisteredcitizenInfo.MobileNumber, 1);
  };

  // Function for editing (makes the fields editable)
  const editClicked = () => {
    setIsNotEditable(false);
  };

  // Function to cancel edit (makes the fields non-editable)
  const editCancelClicked = () => {
    setIsNotEditable(true);
    setFOrSName(props.RegisteredcitizenInfo.fOrSName)
  };

  // Function to save edited data (for the main registration)
  const editSaveClicked = async () => {
    await startRegistration();
    await getRegisterID();
  };

  // Function to save address changes (for address registration)
  const editAddressSaveClicked = async () => {
    await startAddressRegistration();
    await getRegisterID();
  };

  const editAddressClicked = () => {
    setIsAddressNotEditable(false);
    setPresentSelectedDistrict(null);
    setPresentSelectedDistrictId(null);
    setPresentSelectedTaluk(null);
    setPresentSelectedGP(null);
    setPresentSelectedVillage(null);
    setPresentSelectedTalukId(null);
    setPresentSelectedGPId(null);
    setPresentSelectedVillageId(null);
    setPinCOde(null);
    //  getRegisterID();
  };


  const editAddressCancelClicked = () => {
    setIsAddressNotEditable(true);
    setPresentSelectedDistrict(global.stringsToRender === Strings['strings'] ? props.RegisteredcitizenInfo.CurrentDistrict_name : props.RegisteredcitizenInfo.CurrentDistrictKannada_name);
    setPresentSelectedDistrictId(props.RegisteredcitizenInfo.District);
    setPresentSelectedTaluk(global.stringsToRender === Strings['strings'] ? props.RegisteredcitizenInfo.CurrentTaluk_name : props.RegisteredcitizenInfo.CurrentTalukKannada_name);
    setPresentSelectedTalukId(props.RegisteredcitizenInfo.Taluk);
    setPresentSelectedGP(global.stringsToRender === Strings['strings'] ? props.RegisteredcitizenInfo.CurrentPanchayat_name :  props.RegisteredcitizenInfo.CurrentPanchayatKannada_name);
    setPresentSelectedGPId(props.RegisteredcitizenInfo.Panchayat);
    setPresentSelectedVillage(global.stringsToRender === Strings['strings'] ? props.RegisteredcitizenInfo.CurrentVillage_name : props.RegisteredcitizenInfo.CurrentVillage_name);
    setPresentSelectedVillageId(props.RegisteredcitizenInfo.Village);
    setPinCOde(props.RegisteredcitizenInfo.pincode);
    // setPinCOde( global.stringsToRender === Strings['strings'] ? props.RegisteredcitizenInfo.pincode : "");
    getRegisterID();
  };

  //for selecteddata update in this page only
  useEffect(() => {
    if (props.RegisteredcitizenInfo) {
      setPresentSelectedDistrict(global.stringsToRender === Strings['strings'] ? props.RegisteredcitizenInfo.CurrentDistrict_name : props.RegisteredcitizenInfo.CurrentDistrictKannada_name);
      setPresentSelectedDistrictId(props.RegisteredcitizenInfo.District);
      setPresentSelectedTaluk(global.stringsToRender === Strings['strings'] ? props.RegisteredcitizenInfo.CurrentTaluk_name : props.RegisteredcitizenInfo.CurrentTalukKannada_name);
      setPresentSelectedTalukId(props.RegisteredcitizenInfo.Taluk);
      setPresentSelectedGP(global.stringsToRender === Strings['strings'] ? props.RegisteredcitizenInfo.CurrentPanchayat_name :  props.RegisteredcitizenInfo.CurrentPanchayatKannada_name);
      setPresentSelectedGPId(props.RegisteredcitizenInfo.Panchayat);
      setPresentSelectedVillage(global.stringsToRender === Strings['strings'] ? props.RegisteredcitizenInfo.CurrentVillage_name : props.RegisteredcitizenInfo.CurrentVillage_name);
      setPresentSelectedVillageId(props.RegisteredcitizenInfo.Village);
      // setPinCOde("");
       setPinCOde(props.RegisteredcitizenInfo.pincode);
      // setPinCOde( global.stringsToRender === Strings['strings'] ? props.RegisteredcitizenInfo.pincode : "");
    }
  }, [props.RegisteredcitizenInfo]);

  useEffect(() => {
    if (props.RegisteredcitizenInfo) {
      setFOrSName(props.RegisteredcitizenInfo.Father_Spouse_name);
    }

  }, [props.RegisteredcitizenInfo])

  useFocusEffect(
    React.useCallback(() => {
      getRegisterID();
    }, [])
  );

  const { navigate } = props.navigation;
  const screenWidth = Dimensions.get('window').width;
  var modalBackgroundStyle = {
    backgroundColor: 'rgba(0, 0, 0, 0.5)'
  };
  var innerContainerTransparentStyle = { backgroundColor: '#fff', padding: 20 };
  return (
    <View style={appStyles.container}>
       <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <ScrollView 
        ref={scrollViewRef}
        style={{ width: Dimensions.get('window').width }}
        contentContainerStyle={{ paddingBottom: 60 }}
      >
      <Modal
        animationType="slide"
        transparent={true}
        visible={passwordModalVisible}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
        }}>
        <View style={[appStyles.centeredViewOtp, modalBackgroundStyle]}>
          <View style={[appStyles.modalViewOtp, innerContainerTransparentStyle]}>
            <Text style={styles.passwordModalText}></Text>
            <Text style={styles.passwordModalText}>{global.stringsToRender.enter_new_password}<Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.modalInputView} >
              <TextInput
                secureTextEntry={true}
                placeholder={global.stringsToRender.enter_password}
                placeholderTextColor={colors.placeholder_text}
                onChangeText={setNewPassword} />
            </View>
            <Text style={styles.passwordModalText}>{global.stringsToRender.re_enter_new_password}<Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.modalInputView} >
              <TextInput
                secureTextEntry={true}
                placeholder={'Re enter password'}
                placeholderTextColor={colors.placeholder_text}
                onChangeText={setConfirmPassword} />
            </View>
            <TouchableHighlight
              style={appStyles.ButtonStyle}
              onPress={confirmPasswordClick}>
              <Text style={appStyles.buttonText}>{global.stringsToRender.confirm}</Text>
            </TouchableHighlight>
            <Text style={styles.passwordModalText}>Password Rules<Text style={{ color: 'red' }}>*</Text></Text>
            <Text style={{ alignSelf: 'flex-start' }}>* At least 8 characters</Text>
            <Text style={{ alignSelf: 'flex-start' }}>* At least one uppercase letter</Text>
            <Text style={{ alignSelf: 'flex-start' }}>* At least one numbers</Text>
            <Text style={{ alignSelf: 'flex-start' }}>* At least one special character</Text>
          </View>
        </View>
      </Modal>
      <SendOtpView
        isSendotpIn={props.isSendotpIn}
        onMobileNumberChanged={mobileNumber => onMobileNumberChanged(mobileNumber)}
        mobileNumberEditable={mobileNumberEditable}
        isSendOtpDisable={isSendOtpDisable}
        showSendOtpView={showSendOtpView}
        setShowSendOtpView={showSendOtpView => setShowSendOtpView(showSendOtpView)}
        mobileNumber={props.RegisteredcitizenInfo.MobileNumber}
        onPressSendOtp={onPressSendOtp}
        resentOtpDisabled={resentOtpDisabled}
        showEnterOtpView={showEnterOtpView}
        setOtp={(otp) => setOtp(otp)}
        timer={timer}
        resendButton={resendButton}
        verifyOtp={verifyOtp}></SendOtpView>
      <HeaderDrawerView
        navigation={props.navigation}
        updateHandler={updateHandler}></HeaderDrawerView>
      <View style={appStyles.layoutSubHeader} >
        <Text style={appStyles.subTextStyle}>{global.stringsToRender.my_profile}</Text>
      </View>
      <ScrollView style={{ width: Dimensions.get('window').width }}>
        <View style={appStyles.containerSV}>
          <View style={[styles.addressHeader, appStyles.ArrangeRowProfile]}>
            <Text style={styles.addressHeaderTitle}>{global.stringsToRender.personal_information}</Text>
            {isNotEditable ?
              <Icon name="edit" color="#000000" size={20} onPress={editClicked} />
              : <Text></Text>}
          </View>
          <Text style={appStyles.textStyle}>{global.stringsToRender.name} <Text style={{ color: 'red' }}>*</Text></Text>
          <View style={appStyles.inputView} >
            <TextInput style={[appStyles.inputText, { color: colors.placeholder_text }]}
              value={props.RegisteredcitizenInfo.Name}
              editable={false}
              selectTextOnFocus={false}
              placeholder={global.stringsToRender.enter_user_name}
              placeholderTextColor={colors.placeholder_text}
              onChangeText={setUserName} />
          </View>
          <Text style={appStyles.textStyle}>{global.stringsToRender.mobile_number}<Text style={{ color: 'red' }}>*</Text></Text>
          <View style={appStyles.inputView} >
            <TextInput style={[appStyles.inputText, { color: colors.placeholder_text }]}
              value={props.RegisteredcitizenInfo.MobileNumber}
              editable={false}
              selectTextOnFocus={false}
              placeholder={global.stringsToRender.enter_mobile_number}
              placeholderTextColor={colors.placeholder_text}
              onChangeText={setMobileNumber} />
          </View>
          <Text style={appStyles.textStyle}>{global.stringsToRender.father_spouse_name}</Text>
          <View style={appStyles.inputView} >
            <TextInput style={appStyles.inputText}
              defaultValue={props.RegisteredcitizenInfo.Father_Spouse_name}
              editable={!isNotEditable}
              placeholder={global.stringsToRender.enter_father_spouse_name}
              placeholderTextColor="#D3D3D3"
              value={fOrSName}
              onChangeText={setFOrSName} 
            //       onChangeText={(text) => {
            //   const regex = /^[A-Za-z\s]*$/;
            //   if (regex.test(text)) {
            //     setFOrSName(text);
            //   }
            // }}
              />
          </View>
          {isNotEditable ? <Text></Text> : <React.Fragment>
            <View style={appStyles.ArrangeRow}>


              <TouchableOpacity style={[appStyles.ButtonStyle, { width: '30%', alignItems: 'center', justifyContent: 'center' }]} onPress={editCancelClicked} >
                <Text style={appStyles.buttonText}>{global.stringsToRender.cancel}</Text>
              </TouchableOpacity>
              <Text style={{ flex: 0.4 }}></Text>
              <TouchableOpacity style={[appStyles.ButtonStyle, { width: '30%' }]} onPress={editSaveClicked} >
                <Text style={appStyles.buttonText}>{global.stringsToRender.save}</Text>
              </TouchableOpacity>
              {/*   </React.Fragment>  } */}
            </View>
          </React.Fragment>}
          <View style={[styles.addressHeader, appStyles.ArrangeRow]}>
            <Text style={styles.addressHeaderTitle}>{global.stringsToRender.present_address}</Text>
            {isAddressNotEditable ?
              <Icon name="edit" color="#000000" size={20} onPress={editAddressClicked} />
              : <Text></Text>}
          </View>
          {isAddressNotEditable ? <React.Fragment>
            <Text style={appStyles.textStyle}>{global.stringsToRender.district} <Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.inputView} >
              <TextInput style={appStyles.inputText}
                editable={!isAddressNotEditable}
                selectTextOnFocus={false}
                value={presentSelectedDistrict}
              />
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.taluk} <Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.inputView} >
              <TextInput style={appStyles.inputText}
                editable={!isAddressNotEditable}
                selectTextOnFocus={false}
                value={presentSelectedTaluk}
              />
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.gram_panchayat}</Text>
            <View style={appStyles.inputView} >
              <TextInput style={appStyles.inputText}
                editable={!isAddressNotEditable}
                selectTextOnFocus={false}
                value={presentSelectedGP}
              />
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.village} </Text>
            <View style={appStyles.inputView} >
              <TextInput style={appStyles.inputText}
                editable={!isAddressNotEditable}
                selectTextOnFocus={false}
                value={presentSelectedVillage}
              />
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.pin_code}</Text>
            <View style={appStyles.inputView} >
              <TextInput style={appStyles.inputText}
                keyboardType='numeric'
                maxLength={6}
                editable={!isAddressNotEditable}
                selectTextOnFocus={false}
                value={pinCOde}
              />
            </View>
          </React.Fragment> : <React.Fragment>
            <Text style={appStyles.textStyle}>{global.stringsToRender.district} <Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.inputView} >
              {console.log("presentSelectedDistrict", presentSelectedDistrict)}
              <Picker
                multiline={true}
                numberOfLines={3}
                style={{ height: 50, width: "90%" }}
                selectedValue={presentSelectedDistrict}
                onValueChange={(value, itemPosition) => (setSelectedDistrict(value, itemPosition, PRESENT_ADDRESS))}>
                <Picker.Item label={global.stringsToRender.please_select_district} value={-1} />
                {districtPickerList()}
              </Picker>
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.taluk} <Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.inputView} >
              <Picker
                multiline={true}
                numberOfLines={3}
                style={{ height: 50, width: "90%", }}
                selectedValue={presentSelectedTaluk}
                onValueChange={(value, itemPosition) => (setSelectedTaluk(value, itemPosition, PRESENT_ADDRESS))}>
                <Picker.Item label={global.stringsToRender.please_select_taluk} value={-1} />
                {talukPickerList(PRESENT_ADDRESS)}
              </Picker>
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.gram_panchayat}</Text>
            <View style={appStyles.inputView} >
              <Picker
                multiline={true}
                numberOfLines={3}
                style={{ height: 50, width: "90%", }}
                selectedValue={presentSelectedGP}
                onValueChange={(value, itemPosition) => (setSelectedGramPanchayat(value, itemPosition, PRESENT_ADDRESS))}>
                <Picker.Item label={global.stringsToRender.please_select_gram_panchayat} value={-1} />
                {gPPickerList(PRESENT_ADDRESS, props)}
              </Picker>
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.village}</Text>
            <View style={appStyles.inputView} >
              <Picker
                multiline={true}
                numberOfLines={3}
                style={{ height: 50, width: "90%", }}
                selectedValue={presentSelectedVillage}
                onValueChange={(value, itemPosition) => (setSelectedVillage(value, itemPosition, PRESENT_ADDRESS))}>
                <Picker.Item label={global.stringsToRender.please_select_village} value={-1} />
                {villagePickerList(PRESENT_ADDRESS)}
              </Picker>
            </View>

            <Text style={appStyles.textStyle}>{global.stringsToRender.pin_code}</Text>
            <View style={appStyles.inputView} >
              <TextInput style={appStyles.inputText}
                keyboardType='numeric'
                maxLength={6}
                value={pinCOde}
                placeholderTextColor="#D3D3D3"
                onChangeText={pinCOde => setPinCOde(pinCOde)}
              />

            </View>

            <View style={appStyles.ArrangeRow}>
              <TouchableOpacity style={[appStyles.ButtonStyle, { width: '30%', alignItems: 'center', justifyContent: 'center' }]} onPress={editAddressCancelClicked} >
                <Text style={appStyles.buttonText}>{global.stringsToRender.cancel}</Text>
              </TouchableOpacity>
              <Text style={{ flex: 0.4 }}></Text>
              <TouchableOpacity style={[appStyles.ButtonStyle, { width: '30%' }]} onPress={editAddressSaveClicked} >
                <Text style={appStyles.buttonText}>{global.stringsToRender.save}</Text>
              </TouchableOpacity>
              {/*   </React.Fragment>  } */}
            </View>
          </React.Fragment>}
        </View>
      </ScrollView>
      <FooterView></FooterView>
      </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}

//map state in reducers
const mapStateToProps = (state) => {
  return {
    RegisteredcitizenInfo: state.registeredCitizenInfo.RegisteredcitizenInfo,
    isSendotpIn: state.citizenInformation.isSendotpIn,
    userSendotpModel: state.citizenInformation.userSendotpModel,
    isSendotpSuccess: state.citizenInformation.isSendotpSuccess,
    SendotpError: state.citizenInformation.SendotpError,
    citizenInfo: state.citizenInformation.citizenInfo,
    mobileNumber: state.citizenInformation.mobileNumber,
    multiRecordIndex: state.citizenInformation.multiRecordIndex,
    isGettingDistrictList: state.registration.isGettingDistrictList,
    isGettingTalukList: state.registration.isGettingTalukList,
    isGettingGPList: state.registration.isGettingGPList,
    isGettingVillageList: state.registration.isGettingVillageList,
    districtListData: state.registration.districtListData,
    permanentTalukListData: state.registration.permanentTalukListData,
    presentTalukListData: state.registration.presentTalukListData,
    otherTalukListData: state.registration.otherTalukListData,
    permanentgPListData: state.registration.permanentgPListData,
    presentgPListData: state.registration.presentgPListData,
    othergPListData: state.registration.othergPListData,
    permanentVillageListData: state.registration.permanentVillageListData,
    presentVillageListData: state.registration.presentVillageListData,
    otherVillageListData: state.registration.otherVillageListData,
    saveMyProfileData: state.myProfile.saveMyProfileData,

    isMyprofileSaving: state.myProfile.isMyprofileSaving,
    isRegistrationSuccess: state.myProfile.isRegistrationSuccess,
    myprofileSaveError: state.myProfile.myprofileSaveError,
    PasswordSaveData: state.registration.PasswordSaveData,
    isPasswordSaving: state.registration.isPasswordSaving,
    isPasswordSaveSuccess: state.registration.isPasswordSaveSuccess,
    passwordError: state.registration.passwordError,
  }
}

//map dispatch calls from actions
const mapDispatchToProps = (dispatch) => {
  return {
    sendOtp: (mobileNumber, flag) => dispatch(CitizenInformationAction.sendOtp(mobileNumber, flag)),
    setSendotpSuccess: () => dispatch(CitizenInformationAction.setSendotpSuccess()),
    setSendotpError: () => dispatch(CitizenInformationAction.setSendotpError()),
    registeredCitizenInfo: (registrationId) => dispatch(RegisteredCitizenInfoAction.registeredCitizenInfo(registrationId)),
    getDistrictList: () => dispatch(RegistrationActions.getDistrictList()),
    getTalukList: (dist_id, flag) => dispatch(RegistrationActions.getTalukList(dist_id, flag)),
    getGpList: (talukId, flag) => dispatch(RegistrationActions.getGpList(talukId, flag)),
    getVillageList: (gpId, flag) => dispatch(RegistrationActions.getVillageList(gpId, flag)),
    saveMyProfile: (registrationValues) => dispatch(MyProfileAction.saveMyProfile(registrationValues)),
    savePassword: (savePasswordValues) => dispatch(RegistrationActions.savePassword(savePasswordValues)),
    setIsRegistrationSuccessSuccess: () => dispatch(MyProfileAction.setIsRegistrationSuccessSuccess()),
    setMyprofileSaveError: () => dispatch(MyProfileAction.setMyprofileSaveError()),
    setIsPasswordSuccess: () => dispatch(RegistrationActions.setIsPasswordSuccess()),
    setPasswordError: () => dispatch(RegistrationActions.setPasswordError()),

  }
}

export default connect(mapStateToProps, mapDispatchToProps)(MyProfile);
