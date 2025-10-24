//dependencies
import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Text, TextInput,KeyboardAvoidingView, TouchableOpacity, Image, TouchableHighlight, Modal, ScrollView, Dimensions, Alert } from 'react-native';
import { connect } from 'react-redux';
import { Picker } from '@react-native-picker/picker';
import CheckBox from '@react-native-community/checkbox';
import DateTimePicker from '@react-native-community/datetimepicker';
import Icon from 'react-native-vector-icons/FontAwesome5';

//packages within the application
import HeaderView from '../views/HeaderView';
import FooterView from '../views/FooterView';
import Strings from '../res/Stringindex';
import * as CitizenInformationAction from '../actions/CitizenInformationAction'
import * as RegistrationActions from '../actions/RegistrationActions';
import { styles } from '../styles/RegistrationStyleSheet.js';
import { appStyles } from '../styles/pgrsStyles.js';
import { PERMANENT_ADDRESS, PRESENT_ADDRESS, OTHER_ADDRESS, CREATION_MODE, PASSWORD_REX } from '../constants/Constants';
import colors from '../res/colors';
import { useNavigation } from '@react-navigation/native';

const RegistrationPage = (props) => {
  const scrollViewRef = useRef();
  const navigation = useNavigation()
  const [mobileNumber, setMobileNumber] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedTitle, setSelectedTitle] = useState('');
  const [userName, setUserName] = useState('');
  const [gender, setGender] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [dob, setDob] = useState(new Date());
  const [fOrSName, setFOrSName] = useState('');
  const [permanentAddress, setPermanentAddress] = useState('');
  const [permanentPinCode, setPermanentPinCode] = useState('');
  const [presentAddress, setPresentAddress] = useState('');
  const [presentPinCode, setPresentPinCode] = useState('');
  const [otherAddress, setOtherAddress] = useState('');
  const [otherPinCode, setOtherPinCode] = useState('');
  const [selectedCaste, setSelectedCaste] = useState(0);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [permanentSelectedDistrict, setPermanentSelectedDistrict] = useState(null);
  const [presentSelectedDistrict, setPresentSelectedDistrict] = useState(null);
  const [otherSelectedDistrict, setOtherSelectedDistrict] = useState(null);

  const [permanentSelectedTaluk, setPermanentSelectedTaluk] = useState(null);
  const [presentSelectedTaluk, setPresentSelectedTaluk] = useState(null);
  const [otherSelectedTaluk, setOtherSelectedTaluk] = useState(null);

  const [permanentSelectedGP, setPermanentSelectedGP] = useState(null);
  const [presentSelectedGP, setPresentSelectedGP] = useState(null);
  const [otherSelectedGP, setOtherSelectedGP] = useState(null);

  const [permanentSelectedVillage, setPermanentSelectedVillage] = useState(null);
  const [presentSelectedVillage, setPresentSelectedVillage] = useState(null);
  const [otherSelectedVillage, setOtherSelectedVillage] = useState(null);

  const [permanentSelectedDistrictId, setPermanentSelectedDistrictId] = useState(null);
  const [presentSelectedDistrictId, setPresentSelectedDistrictId] = useState(null);
  const [otherSelectedDistrictId, setOtherSelectedDistrictId] = useState(null);

  const [permanentSelectedTalukId, setPermanentSelectedTalukId] = useState(null);
  const [presentSelectedTalukId, setPresentSelectedTalukId] = useState(null);
  const [otherSelectedTalukId, setOtherSelectedTalukId] = useState(null);

  const [permanentSelectedGPId, setPermanentSelectedGPId] = useState(null);
  const [presentSelectedGPId, setPresentSelectedGPId] = useState(null);
  const [otherSelectedGPId, setOtherSelectedGPId] = useState(null);

  const [permanentSelectedVillageId, setPermanentSelectedVillageId] = useState(null);
  const [presentSelectedVillageId, setPresentSelectedVillageId] = useState(null);
  const [otherSelectedVillageId, setOtherSelectedVillageId] = useState(null);

  const [genderCBDisabled, setGenderCBDisabled] = useState(false);
  const [isMaleChecked, setIsMaleChecked] = useState(false);
  const [isFemaleChecked, setIsFemaleChecked] = useState(false);
  const [isPresentAdChecked, setIsPresentAdChecked] = useState(false);
  const [isOtherAdChecked, setIsOtherAdChecked] = useState(false);
  const [passwordModalVisible, setPasswordModalVisible] = useState(false);
  const [showOtherAddressView, setShowOtherAddressView] = useState(false);
  const [mobileNumberEditable, setMobileNumberEditable] = useState(true);
  const [languageUpdated, setLanguageUpdated] = useState(true);
  const {
    citizenInfo,
    multiRecordIndex,
    getDistrictList,
  } = props;
  // useEffect to handle lifecycle methods
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      resetState();
    });

    if (props.mobileNumber !== '') {
      setMobileNumber(props.mobileNumber);
      setMobileNumberEditable(false);
    } else {
      setMobileNumber(props.mobileNumber);
      setMobileNumberEditable(true);
    }

    if (props.citizenInfo.Member_model_details !== undefined) {
      setGenderCBDisabled(true);
      const memberDetails = props.citizenInfo.Member_model_details[props.multiRecordIndex];

      setUserName(memberDetails.MEMBER_NAME_ENG);
      setDateOfBirth(memberDetails.MBR_DOB);

      if (memberDetails.MBR_GENDER === 'F') {
        setIsMaleChecked(false);
        setIsFemaleChecked(true);
      } else if (memberDetails.MBR_GENDER === 'M') {
        setIsMaleChecked(true);
        setIsFemaleChecked(false);
      }
    }

    props.getDistrictList();

    return () => unsubscribe();
  }, [navigation, mobileNumber,
    citizenInfo,
    multiRecordIndex,
    getDistrictList,]);

  // Function to reset the state
  const resetState = () => {
    setNewPassword('');
    setConfirmPassword('');
    setSelectedTitle('');
    setUserName('');
    setGender('');
    setDateOfBirth('');
    setDob(new Date());
    setFOrSName('');
    setPermanentAddress('');
    setPermanentPinCode('');
    setPresentAddress('');
    setPresentPinCode('');
    setOtherAddress('');
    setOtherPinCode('');
    setSelectedCaste(0);
    setShowDatePicker(false);
    setPermanentSelectedDistrict(null);
    setPresentSelectedDistrict(null);
    setOtherSelectedDistrict(null);
    setPermanentSelectedTaluk(null);
    setPresentSelectedTaluk(null);
    setOtherSelectedTaluk(null);
    setPermanentSelectedGP(null);
    setPresentSelectedGP(null);
    setOtherSelectedGP(null);
    setPermanentSelectedVillage(null);
    setPresentSelectedVillage(null);
    setOtherSelectedVillage(null);
    setPermanentSelectedDistrictId(null);
    setPresentSelectedDistrictId(null);
    setOtherSelectedDistrictId(null);
    setPermanentSelectedTalukId(null);
    setPresentSelectedTalukId(null);
    setOtherSelectedTalukId(null);
    setPermanentSelectedGPId(null);
    setPresentSelectedGPId(null);
    setOtherSelectedGPId(null);
    setPermanentSelectedVillageId(null);
    setPresentSelectedVillageId(null);
    setOtherSelectedVillageId(null);
    setGenderCBDisabled(false);
    setIsMaleChecked(false);
    setIsFemaleChecked(false);
    setIsPresentAdChecked(false);
    setIsOtherAdChecked(false);
    setPasswordModalVisible(false);
    setShowOtherAddressView(false);
  };

  const updateHandler = () => {
    // This will force a re-render when the language is updated
    setLanguageUpdated(!languageUpdated);
  };

  useEffect(() => {
      console.log("Registration status effect running");
  console.log("isRegistrationSuccess:", props.isRegistrationSuccess);
  console.log("registrationError:", props.registrationError);
  console.log("userRegistrationData:", props.userRegistrationData);
    if (props.isRegistrationSuccess) {
      console.log("Registration Success!");
      props.setIsRegistrationSuccessSuccess();
      props.setRegistrationError();
      Alert.alert("Registered Successfully");
      navigation.navigate('LoginPage');
    } else if (!props.isRegistrationSuccess && props.registrationError !== '') {
       console.log("Registration Error:", props.registrationError); 
      props.setIsRegistrationSuccessSuccess();
      props.setRegistrationError();
      Alert.alert("Registration failed, please try later");
    }

    if (props.isPasswordSaveSuccess) {
      setPasswordModalVisible((prev) => !prev);
      Alert.alert("Registered Successfully");
      navigation.navigate('LoginPage');
      props.setIsPasswordSuccess();
      props.setPasswordError();
    } else if (!props.isPasswordSaveSuccess && props.passwordError !== '') {
      props.setIsPasswordSuccess();
      props.setPasswordError();
      Alert.alert("Registration failed, please try later");
    }
  }, [
    props.isRegistrationSuccess,
    props.registrationError,
    props.isPasswordSaveSuccess,
    props.passwordError,
  ]);

  useEffect(() => {
    return () => {
      if (typeof props.unsubscribe === 'function') {
        props.unsubscribe();
      }
    };
  }, [props.unsubscribe]);

  const districtList = () => {
    return (props.districtListData.map((item, key) => {
      if (global.stringsToRender === Strings['string_kn']) {
        if (item.dist_name_kannada !== null) {
          return (<Picker.Item label={item.dist_name_kannada} key={item.district_id} value={item.dist_name_kannada} />)
        } else {
          return (<Picker.Item label={item.district_name} key={item.district_id} value={item.district_name} />)
        }
      }
      else if (global.stringsToRender === Strings['strings']) {
        return (<Picker.Item label={item.district_name} key={item.district_id} value={item.district_name} />)
      }
    }));
  }

  const talukList = (flag) => {
    if (flag === PERMANENT_ADDRESS) {
      return (props.permanentTalukListData.map((item, key) => {
        return (<Picker.Item label={item.taluk_name} key={key} value={item.taluk_name} />)
      }));
    } else if (flag === PRESENT_ADDRESS) {
      return (props.presentTalukListData.map((item, key) => {
        if (global.stringsToRender === Strings['string_kn']) {
          if (item.taluk_kannada_name !== null) {
            return (<Picker.Item label={item.taluk_kannada_name} key={key} value={item.taluk_kannada_name} />)
          } else {
            return (<Picker.Item label={item.taluk_name} key={key} value={item.taluk_name} />)
          }
        }
        else if (global.stringsToRender === Strings['strings']) {
          return (<Picker.Item label={item.taluk_name} key={key} value={item.taluk_name} />)
        }
      }));
    } else if (flag === OTHER_ADDRESS) {
      return (props.otherTalukListData.map((item, key) => {
        if (global.stringsToRender === Strings['string_kn']) {
          if (item.taluk_kannada_name !== null) {
            return (<Picker.Item label={item.taluk_kannada_name} key={key} value={item.taluk_kannada_name} />)
          } else {
            return (<Picker.Item label={item.taluk_name} key={key} value={item.taluk_name} />)
          }
        }
        else if (global.stringsToRender === Strings['strings']) {
          return (<Picker.Item label={item.taluk_name} key={key} value={item.taluk_name} />)
        }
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
  const villageList = (flag) => {
    if (flag === PERMANENT_ADDRESS) {
      return (props.permanentVillageListData.map((item, key) => {
        return (
          <Picker.Item label={item.village_name} key={item.village_id} value={item.village_name} />)
      }));
    } else if (flag === PRESENT_ADDRESS) {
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
    } else if (flag === OTHER_ADDRESS) {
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

  const setSelectedDistrict = (value, index, flag) => {
    if (index != 0) {
      if (flag === PERMANENT_ADDRESS) {
        setPermanentSelectedDistrict(value)
        setPermanentSelectedDistrictId(props.districtListData[index - 1].district_id)
      } else if (flag === PRESENT_ADDRESS) {
        setPresentSelectedDistrict(value)
        setPresentSelectedDistrictId(props.districtListData[index - 1].district_id)
      } else if (flag === OTHER_ADDRESS) {
        setOtherSelectedDistrict(value)
        setOtherSelectedDistrictId(props.districtListData[index - 1].district_id)
      }

      props.getTalukList(props.districtListData[index - 1].district_id, flag);
    }
  }

  //save selected taluk and call gp list
  const setSelectedTaluk = (value, index, flag) => {
    if (index != 0) {
      if (flag === PERMANENT_ADDRESS) {
        setPermanentSelectedTaluk(value);
        setPermanentSelectedTalukId(props.permanentTalukListData[index - 1].taluk_id);
        props.getGpList(props.permanentTalukListData[index - 1].taluk_id, flag);
      } else if (flag === PRESENT_ADDRESS) {
        setPresentSelectedTaluk(value)
        setPresentSelectedTalukId(props.presentTalukListData[index - 1].taluk_id)
        props.getGpList(props.presentTalukListData[index - 1].taluk_id, flag);
      } else if (flag === OTHER_ADDRESS) {
        setOtherSelectedTaluk(value)
        setOtherSelectedTalukId(props.otherTalukListData[index - 1].taluk_id)
        props.getGpList(props.otherTalukListData[index - 1].taluk_id, flag);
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

  // on click event of Present Address Checkbox
  const handlePresentAddressCheckbox = (isPresentAdChecked) => {
    setIsPresentAdChecked(isPresentAdChecked)
    if (isPresentAdChecked) {
      if (permanentAddress === "" || permanentPinCode === ""
        || permanentSelectedDistrict === null || permanentSelectedTaluk === null
        || permanentSelectedGP === null || permanentSelectedVillage === null) {
        Alert.alert("Enter valid permanent address");
        setIsPresentAdChecked(!isPresentAdChecked);
      }
    }
  }

  // on click event of Other Address Checkbox
  const handleOtherAdCheckbox = (isOtherAdChecked) => {
    setIsOtherAdChecked(isOtherAdChecked)
    if (!isOtherAdChecked) {
      setShowOtherAddressView({ showOtherAddressView: true })
    } else {
      setShowOtherAddressView({ showOtherAddressView: false })
    }
  }

  const registerUser = () => {
    console.log("calledReg")
    // if (isMaleChecked) {
    //   setGender("MALE");
    // } else if (isFemaleChecked) {
    //   setGender("FEMALE");
    // }

    if (selectedTitle !== 0) {
      if (userName !== '') {
        if (mobileNumber !== '') {
          // if (fOrSName !== '') {
            // if (gender !== '') {
              // if (selectedCaste !== 0) {
                if (presentSelectedDistrict !== null && presentSelectedDistrictId !== 0) {
                  if (presentSelectedTaluk !== null && presentSelectedTalukId !== 0) {
                    // if (presentPinCode !== '') {
                      startRegistration();
                    // } 
                    // else {
                    //   Alert.alert('Enter Pin Code');
                    // }
                  } else {
                    Alert.alert('Select Taluk');
                  }
                } else {
                  Alert.alert('Select District');
                }
              // }
              //  else {
              //   Alert.alert('Select Caste');
              // }
            // } 
            // else {
            //   Alert.alert('Select Gender');
            // }
          // } 
          // else {
          //   Alert.alert('Enter Father or Spouse Name');
          // }
        } else {
          Alert.alert('Enter Mobile Number');
        }
      } else {
        Alert.alert('Enter user name');
      }
    } else {
      Alert.alert('Select Title');
    }
  };

  const startRegistration = () => {
     console.log("startRegistration called")
    //this.props.navigation.navigate('HomeScreen')
    if (isPresentAdChecked) {
      setPresentAddress(permanentAddress);
      setPresentPinCode(permanentPinCode);
      setPresentSelectedDistrict(permanentSelectedDistrictId);
      setPresentSelectedTaluk(permanentSelectedTalukId);
      setPresentSelectedGP(permanentSelectedGPId);
      setPresentSelectedVillage(permanentSelectedVillageId);
      setPresentSelectedDistrictId(permanentSelectedDistrictId);
      setPresentSelectedTalukId(permanentSelectedTalukId);
      setPresentSelectedGPId(permanentSelectedGPId);
      setPresentSelectedVillageId(permanentSelectedVillageId);
    }

    const registration_model = {
      mobilenumber: mobileNumber,
      otp: 0,
      isvalidotp: true,
      idprooftype: 9,
      familymemberid: "",
      aadhaarnumber: "",
      grevience_current_status: 5,
      is_adhaar_full_lastdigit: "no",
      aadhaarlastname: "",
      aadhaarlastdigit: "",
      name: userName,
      dob: dob,
      father_spouse_name: fOrSName,
      registermobilenumber: mobileNumber,
      citizenmobilenumber: mobileNumber,
      emailid: "",
      RegEmailID: "",
      Address: presentAddress,
      District: presentSelectedDistrictId,
      Panchayat: "",
      Taluk: presentSelectedTalukId,
      pincode: "",
      Village: "",
      OtherIDProof: "",
      OtherIDNumber: "",
      TitleType: selectedTitle,
      GenderType: "",
      Id_Proof_Number: "",
      Citizen_Proof_Number: "",
      IdProofNumber: " ",
      Isverified: "Y",
      Registration_Status: 0,
      Registration_Number: 0,
      Citizen_Registration_Id: 0,
      CreationMode: "",
      permanent_address: "",
      permanent_gp_id: '',
      permanent_village_id: "",
      permanent_taluk_id: "",
      permannet_dist_id: "",
      permanent_pincode: "",
      other_address: "",
      other_gp_id: "",
      other_village_id: "",
      other_taluk_id: "",
      other_dist_id: "",
      other_pincode: "",
      dist_Id: 0,
      isAddressSelected: false,
      casteType: "",
      isOtherAdressSelected: false,
      Member_DOB: "",
      Family_Member_Id: "",
      updated_by: 0,
      role_Id: 0,
      created_by: 0
    };
console.log("Registration Payload Cleaned:", JSON.stringify(registration_model, null, 2));

    props.userRegistration(registration_model);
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
            _HiddenNewPassword: ewPassword,
            _HiddenConfirmNewPassword: newPassword,
            RegisterID: props.userRegistrationData.Registration_Number,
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
    setShowDatePicker(false); // Close the date picker
    if (selectedDate !== undefined) {
      const month = selectedDate.getMonth() + 1;
      const formattedDate = `${selectedDate.getDate()}-${month}-${selectedDate.getFullYear()}`;
      setDob(selectedDate);
      setDateOfBirth(formattedDate);
    } else {
      setDob(new Date());
      setDateOfBirth('');
    }
  };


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
              contentContainerStyle={{ paddingBottom: 70 }}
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
            <Text style={styles.passwordModalText}>{global.stringsToRender.registration_data_saved}</Text>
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
              onPress={() => {
                confirmPasswordClick();
              }}>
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
      <HeaderView updateHandler={updateHandler}></HeaderView>
      <View style={appStyles.layoutSubHeader} >
        <Text style={appStyles.subTextStyle}>{global.stringsToRender.citizen_registration}</Text>
      </View>
      <ScrollView style={{ width: Dimensions.get('window').width }}>
        <View style={appStyles.containerSV}>
          <Text style={appStyles.textStyle}>{global.stringsToRender.title} <Text style={{ color: 'red' }}></Text></Text>
          <View style={appStyles.inputView} >
            <Picker
              style={{ height: 50, width: "90%" }}
              selectedValue={selectedTitle}
              onValueChange={(value, itemPosition) => (setSelectedTitle(value))}
            >
              <Picker.Item label={'Select Title'} value={0} />
              <Picker.Item label={'Mr'} value={1} />
              <Picker.Item label={'Mrs'} value={2} />
              <Picker.Item label={'Miss'} value={3} />
            </Picker>
          </View>


          <Text style={appStyles.textStyle}>{global.stringsToRender.name} <Text style={{ color: 'red' }}>*</Text></Text>
          <View style={appStyles.inputView} >
            <TextInput style={appStyles.inputText}
              value={userName}
              editable={true}
              selectTextOnFocus={false}
              placeholder={global.stringsToRender.enter_user_name}
              placeholderTextColor="#D3D3D3"
              onChangeText={setUserName} 
            //    onChangeText={(text) => {
            //   // Allow only alphabets and spaces
            //   const regex = /^[A-Za-z\s]*$/;
            //   if (regex.test(text)) {
            //     setUserName(text);
            //   }
            // }}
              />
          </View>
          <Text style={appStyles.textStyle}>{global.stringsToRender.mobile_number}<Text style={{ color: 'red' }}>*</Text></Text>
          <View style={appStyles.inputView} >
            <TextInput style={appStyles.inputText}
              value={mobileNumber}
              editable={mobileNumberEditable}
              selectTextOnFocus={false}
              placeholder={global.stringsToRender.enter_mobile_number}
              placeholderTextColor="#D3D3D3"
              onChangeText={setMobileNumber} />
          </View>
          <Text style={appStyles.textStyle}>{global.stringsToRender.dob}</Text>
          <View style={[appStyles.inputView, { flexDirection: 'row', alignItems: 'center' }]} >
            <TextInput style={[appStyles.inputText, { flex: 0.9 }]}
              value={dateOfBirth}
              editable={false}
              selectTextOnFocus={false}
              placeholderTextColor="#D3D3D3"
              onChangeText={setDateOfBirth} />
            <Icon name="calendar-plus" color="#000080" size={20} style={{ marginBottom: '-1%', }} onPress={() => setShowDatePicker(true)} />


            {/*    <TouchableOpacity style={[appStyles.viewButtonStyle,{width:'30%', alignSelf:'center'}]} onPress={()=> this.setState({showDatePicker:true})} >
                <Text style={appStyles.buttonText}>Date</Text>
              </TouchableOpacity> */}

          </View>
          {showDatePicker && (
            <DateTimePicker
              value={new Date()}
              is24Hour={true}
              display="default"
              onChange={(event, date) => onChange(event, date)}
            />
          )}
          <Text style={appStyles.textStyle}>{global.stringsToRender.father_spouse_name}</Text>
          <View style={appStyles.inputView} >
            <TextInput style={appStyles.inputText}
              placeholder={global.stringsToRender.enter_father_spouse_name}
              placeholderTextColor="#D3D3D3"


              onChangeText={setFOrSName} />
          </View>
          <Text style={appStyles.textStyle}>{global.stringsToRender.gender}</Text>
          <View style={appStyles.checkBoxStyle} >
            <CheckBox
              disabled={genderCBDisabled}
              value={isMaleChecked}
              onValueChange={() => setIsMaleChecked(!isMaleChecked)}
              style={styles.checkbox}
            />
            <Text style={styles.genderCBTextStyle}>{global.stringsToRender.male}</Text>
            <CheckBox
              disabled={genderCBDisabled}
              value={isFemaleChecked}
              onValueChange={() => setIsFemaleChecked(!isFemaleChecked)}
              style={styles.checkbox}
            />

            <Text style={styles.genderCBTextStyle}>{global.stringsToRender.female}</Text>
          </View>
          <Text style={appStyles.textStyle}>{global.stringsToRender.caste}</Text>
          <View style={appStyles.inputView} >
            <Picker
              style={{ height: 50, width: "90%" }}
              selectedValue={selectedCaste}
              onValueChange={(value, itemPosition) => (setSelectedCaste(value))}
            >
              <Picker.Item label={'Select Caste'} value={0} />
              <Picker.Item label={'General'} value={1} />
              <Picker.Item label={'SC/ST'} value={2} />
              <Picker.Item label={'OBC'} value={3} />
            </Picker>
          </View>


          <Text style={styles.addressHeader}>{global.stringsToRender.present_address}</Text>
          {!isPresentAdChecked && <React.Fragment>
            <Text style={appStyles.textStyle}>{global.stringsToRender.address} <Text style={{ color: 'red' }}></Text></Text>
            <View style={appStyles.inputView} >
              <TextInput style={appStyles.inputText}
                placeholder={global.stringsToRender.enter_present_address}
                placeholderTextColor="#D3D3D3"
                onChangeText={setPresentAddress} />
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.district} <Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.inputView} >
              <Picker
                style={{ height: 50, width: "90%" }}
                selectedValue={presentSelectedDistrict}
                onValueChange={(value, itemPosition) => (setSelectedDistrict(value, itemPosition, PRESENT_ADDRESS))}>
                <Picker.Item label={global.stringsToRender.please_select_district} value={-1} />
                {districtList()}
              </Picker>
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.taluk} <Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.inputView} >
              <Picker
                style={{ height: 50, width: "90%", }}
                selectedValue={presentSelectedTaluk}
                onValueChange={(value, itemPosition) => (setSelectedTaluk(value, itemPosition, PRESENT_ADDRESS))}>
                <Picker.Item label={global.stringsToRender.please_select_taluk} value={-1} />
                {talukList(PRESENT_ADDRESS)}
              </Picker>
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.gram_panchayat}</Text>
            <View style={appStyles.inputView} >
              <Picker
                style={{ height: 50, width: "90%", }}
                selectedValue={presentSelectedGP}
                onValueChange={(value, itemPosition) => (setSelectedGramPanchayat(value, itemPosition, PRESENT_ADDRESS))}>
                <Picker.Item label={global.stringsToRender.please_select_gram_panchayat} value={-1} />
                {gPList(PRESENT_ADDRESS)}
              </Picker>
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.village}</Text>
            <View style={appStyles.inputView} >
              <Picker
                style={{ height: 50, width: "90%", }}
                selectedValue={presentSelectedVillage}
                onValueChange={(value, itemPosition) => (setSelectedVillage(value, itemPosition, PRESENT_ADDRESS))}>
                <Picker.Item label={global.stringsToRender.please_select_village} value={-1} />
                {villageList(PRESENT_ADDRESS)}
              </Picker>
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.pin_code}</Text>
            <View style={appStyles.inputView} >
              <TextInput style={appStyles.inputText}
                keyboardType='numeric'
                maxLength={6}
                placeholder={global.stringsToRender.enter_pin_code}
                placeholderTextColor="#D3D3D3"
                onChangeText={setPresentPinCode} />
            </View>

          </React.Fragment>}
          {isPresentAdChecked && <React.Fragment>
            <Text style={appStyles.textStyle}>{global.stringsToRender.address} <Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.inputView} >
              <TextInput style={appStyles.inputText}
                editable={true}
                selectTextOnFocus={false}
                value={permanentAddress}
              />
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.district} <Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.inputView} >
              <TextInput style={appStyles.inputText}
                editable={false}
                selectTextOnFocus={false}
                value={permanentSelectedDistrict}
              />
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.taluk} <Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.inputView} >
              <TextInput style={appStyles.inputText}
                editable={false}
                selectTextOnFocus={false}
                value={permanentSelectedTaluk}
              />
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.gram_panchayat} <Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.inputView} >
              <TextInput style={appStyles.inputText}
                editable={false}
                selectTextOnFocus={false}
                value={permanentSelectedGP}
              />
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.village} <Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.inputView} >
              <TextInput style={appStyles.inputText}
                editable={false}
                selectTextOnFocus={false}
                value={permanentSelectedVillage}
              />
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.pin_code} <Text style={{color: 'red'}}>*</Text></Text>
            <View style={appStyles.inputView} >
              <TextInput style={appStyles.inputText}
                keyboardType='numeric'
                maxLength={6}
                editable={true}
                selectTextOnFocus={false}
                value={permanentPinCode}
              />
            </View>

          </React.Fragment>}

          <TouchableOpacity style={appStyles.ButtonStyle} onPress={() => registerUser()} >
            <Text style={appStyles.buttonText}>{global.stringsToRender.register}</Text>
          </TouchableOpacity>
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
    userRegistrationData: state.registration.userRegistrationData,

    isRegistering: state.registration.isRegistering,
    isRegistrationSuccess: state.registration.isRegistrationSuccess,
    registrationError: state.registration.registrationError,
    PasswordSaveData: state.registration.PasswordSaveData,
    isPasswordSaving: state.registration.isPasswordSaving,
    isPasswordSaveSuccess: state.registration.isPasswordSaveSuccess,
    passwordError: state.registration.passwordError,
  }
}

//map dispatch calls from actions
const mapDispatchToProps = (dispatch) => {
  return {
    getDistrictList: () => dispatch(RegistrationActions.getDistrictList()),
    getTalukList: (dist_id, flag) => dispatch(RegistrationActions.getTalukList(dist_id, flag)),
    getGpList: (talukId, flag) => dispatch(RegistrationActions.getGpList(talukId, flag)),
    getVillageList: (gpId, flag) => dispatch(RegistrationActions.getVillageList(gpId, flag)),
    userRegistration: (registrationValues) => dispatch(RegistrationActions.userRegistration(registrationValues)),
    savePassword: (savePasswordValues) => dispatch(RegistrationActions.savePassword(savePasswordValues)),
    setIsRegistrationSuccessSuccess: () => dispatch(RegistrationActions.setIsRegistrationSuccessSuccess()),
    setRegistrationError: () => dispatch(RegistrationActions.setRegistrationError()),
    setIsPasswordSuccess: () => dispatch(RegistrationActions.setIsPasswordSuccess()),
    setPasswordError: () => dispatch(RegistrationActions.setPasswordError()),

  }
}

export default connect(mapStateToProps, mapDispatchToProps)(RegistrationPage);
