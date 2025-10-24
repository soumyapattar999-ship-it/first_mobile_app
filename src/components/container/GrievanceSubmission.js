//dependencies
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { View, Text, TextInput, Button, Modal, FlatList, ScrollView, Dimensions, TouchableOpacity, Alert, BackHandler } from 'react-native';
import { connect } from 'react-redux';
import { Picker } from '@react-native-picker/picker';
import CheckBox from '@react-native-community/checkbox';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
//packages within the application
import TitleView from '../../views/TitleView';
import FooterView from '../../views/FooterView';
import Strings from '../../res/Stringindex';

import { appStyles } from '../../styles/pgrsStyles.js';
import * as GrievanceSubmitAction from '../../actions/GrievanceSubmitAction';
import * as RegistrationActions from '../../actions/RegistrationActions';
import * as RegisteredCitizenInfoAction from '../../actions/RegisteredCitizenInfoAction';
import GrievanceSubmitPresentation from '../presentational/GrievanceSubmitPresentation.js';
import { HARDWARE_BACK_PRESS, PRESENT_ADDRESS, OTHER_ADDRESS, CREATION_MODE, STORED_REGISTER_ID } from '../../constants/Constants';
import { useNavigation } from '@react-navigation/native';

const GrievanceSubmission = (props) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [subCategory3ListVisible, setSubCategory3ListVisible] = useState(false);
  const [setSelectedFileUri, setFileUri] = useState('');
  const [subCategory4ListVisible, setSubCategory4ListVisible] = useState(true);
  const [userName, setUserName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [currentPosition, setCurrentPosition] = useState(0);
  const [initialPage, setInitialPage] = useState(0);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCategory1, setSelectedSubCategory1] = useState(null);
  // Split the state into individual hooks
  const [successMessageModal, setSuccessMessageModal] = useState(false);
  const flag=useRef(false)
  const [registerID, setRegisterID] = useState(null); // Register ID
  const [selectedPriority, setSelectedPriority] = useState(global.stringsToRender.low);
  const [selectedPriorityId, setSelectedPriorityId] = useState(3);

  const [isIndividual, setIsIndividual] = useState(1);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [selectedDepartmentId, setSelectedDepartmentId] = useState(0);
  const [selectedCategoryId, setSelectedCategoryId] = useState(0);
  const [selectedSubCategory1Id, setSelectedSubCategory1Id] = useState(0);
  const [selectedSubCategory2Id, setSelectedSubCategory2Id] = useState(0);
  const [selectedSubCategory3Id, setSelectedSubCategory3Id] = useState(0);
  const [selectedSubCategory4Id, setSelectedSubCategory4Id] = useState(0);
  const [selectedOfficerId, setSelectedOfficerId] = useState(0);
  // Selected Sub Category 2
  const [selectedSubCategory3, setSelectedSubCategory3] = useState(null);
  const [selectedSubCategory4, setSelectedSubCategory4] = useState(null);

  const [selectedSubCategory2, setSelectedSubCategory2] = useState(null);
  // Initialize other states similarly...

  const [selectedFile, setSelectedFile] = useState('');
  const [selectedFileName, setSelectedFileName] = useState('');
  const [selectedFileInfo, setSelectedFileInfo] = useState([]);
  const [fileType, setFileType] = useState('one');
  const [fileTypeCheck, setFileTypeCheck] = useState('');

  const [isPermanentAddress, setIsPermanentAddress] = useState(false);
  const [isPresentAddress, setIsPresentAddress] = useState(false);
  const [isOtherAddress, setIsOtherAddress] = useState(false);

  const [isCommunityChecked, setIsCommunityChecked] = useState(false);
  // const [isIndividualChecked, setIsIndividualChecked] = useState(true);

  const [isAnonymousChecked, setIsAnonymousChecked] = useState(false);
  const [isNotAnonymousChecked, setIsNotAnonymousChecked] = useState(true);

  const [isOtherChecked, setIsOtherChecked] = useState(false);
  const [isCurrentChecked, setIsCurrentChecked] = useState(true);

  const [citizenDist, setCitizenDist] = useState(null);
  const [citizenTaluk, setCitizenTaluk] = useState(null);
  const [citizenGP, setCitizenGP] = useState(null);
  const [citizenVillage, setCitizenVillage] = useState(null);
  const [citizenPincode, setCitizenPincode] = useState(null);
  const [citizenAddress, setCitizenAddress] = useState(null);

  const [presentSelectedDistrict, setPresentSelectedDistrict] = useState(null);
  const [otherSelectedDistrict, setOtherSelectedDistrict] = useState(null);
  const [presentSelectedTaluk, setPresentSelectedTaluk] = useState(null);
  const [otherSelectedTaluk, setOtherSelectedTaluk] = useState(null);
  const [presentSelectedGP, setPresentSelectedGP] = useState(null);
  const [otherSelectedGP, setOtherSelectedGP] = useState(null);
  const [SelectedVillage, setSelectedVillage] = useState(null);
  const [otherSelectedVillage, setOtherSelectedVillage] = useState(null);
  const [locationChecker, setLocationChecker] = useState(2);

  const [presentSelectedDistrictKn, setPresentSelectedDistrictKn] = useState(null);
  const [otherSelectedDistrictKn, setOtherSelectedDistrictKn] = useState(null);
  const [presentSelectedTalukKn, setPresentSelectedTalukKn] = useState(null);
  const [otherSelectedTalukKn, setOtherSelectedTalukKn] = useState(null);
  const [presentSelectedGPKn, setPresentSelectedGPKn] = useState(null);
  const [otherSelectedGPKn, setOtherSelectedGPKn] = useState(null);
  const [presentSelectedVillageKn, setPresentSelectedVillageKn] = useState(null);
  const [presentSelectedVillage, setpresentSelectedVillage] = useState(null)
  const [otherSelectedVillageKn, setOtherSelectedVillageKn] = useState(null);

  const [chooseOfficerVisible, setChooseOfficerVisible] = useState(1);
  const [houseNumber, setHouseNumber] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [landmark, setLandmark] = useState('');
  const [locality, setLocality] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [otherHouseNumber, setOtherHouseNumber] = useState('');
  const [otherLandmark, setOtherLandmark] = useState('');
  const [otherLocality, setOtherLocality] = useState('');
  const [otherStreetAddress, setOtherStreetAddress] = useState('');

  const [presentSelectedDistrictId, setPresentSelectedDistrictId] = useState(null);
  const [otherSelectedDistrictId, setOtherSelectedDistrictId] = useState(null);
  const [presentSelectedTalukId, setPresentSelectedTalukId] = useState(null);
  const [otherSelectedTalukId, setOtherSelectedTalukId] = useState(null);
  const [presentSelectedGPId, setPresentSelectedGPId] = useState(null);
  const [otherSelectedGPId, setOtherSelectedGPId] = useState(null);
  const [presentSelectedVillageId, setPresentSelectedVillageId] = useState(null);
  const [otherSelectedVillageId, setOtherSelectedVillageId] = useState(null);
  const [selectedOfficer, setSelectedOfficer] = useState(null); // Selected officer

  const [grievanceDescription, setGrievanceDescription] = useState('');

  const [fatherSpouseName, setFatherSpouseName] = useState('');
  const [searchKeyword, setSearchKeyword] = useState('');

  const [isNoOtherAddress, setIsNoOtherAddress] = useState(true);

  const [keywordModalVisible, setKeywordModalVisible] = useState(false);
  const [showAdditionalFields, setShowAdditionalFields] = useState(false);
  const [isCurrentAddress, setIsCurrentAddress] = useState(true);
  const [otherPinCode, setOtherPinCode] = useState('');
  // const [subCategory3List , setsubCategory3List] = useState(null)

  const [showDisclaimer, setShowDisclaimer] = useState(true);
  const [isDisclaimerAgreed, setIsDisclaimerAgreed] = useState(false);
  // const [grievanceValue, setGrievanceValue] = useState(false); //popup2times
 
  useEffect(() => {
    // Handle navigation focus listener
    const unsubscribe = props.navigation.addListener('focus', () => {
      refreshCitizenData();
      getRegisterID(); // Call the function to get the Register ID
      onPageChange(0, 0); // Reset the page
      props.getDepartmentList(); // Fetch department list
      props.getDistrictList(); // Fetch district list

      // Reset states
      setShowDisclaimer(true);
      setIsDisclaimerAgreed(false);
      setCurrentPosition(0);
      setInitialPage(0);
      setGrievanceDescription('');

      setUserName(props.RegisteredcitizenInfo.Name);
      setMobileNumber(props.RegisteredcitizenInfo.MobileNumber);
      setFatherSpouseName(props.RegisteredcitizenInfo.Father_Spouse_name);
      setPresentSelectedDistrict(props.RegisteredcitizenInfo.CurrentDistrict_name);
      setPresentSelectedTaluk(props.RegisteredcitizenInfo.CurrentTaluk_name);
      setPresentSelectedGP(props.RegisteredcitizenInfo.CurrentPanchayat_name);
      setpresentSelectedVillage(props.RegisteredcitizenInfo.CurrentVillage_name);
      setPresentSelectedDistrictKn(props.RegisteredcitizenInfo.CurrentDistrictKannada_name);
      setPresentSelectedTalukKn(props.RegisteredcitizenInfo.CurrentTalukKannada_name);
      setPresentSelectedGPKn(props.RegisteredcitizenInfo.CurrentPanchayatKannada_name);
      setPresentSelectedVillageKn(props.RegisteredcitizenInfo.CurrentVillageKannada_name);
      setCitizenPincode(props.RegisteredcitizenInfo.pincode);
      setPresentSelectedDistrictId(props.RegisteredcitizenInfo.District);
      setPresentSelectedTalukId(props.RegisteredcitizenInfo.Taluk);
      setPresentSelectedGPId(props.RegisteredcitizenInfo.Panchayat);
      setPresentSelectedVillageId(props.RegisteredcitizenInfo.Village);

      // Reset more fields
      setSelectedDepartment(null);
      setSelectedCategory(null);
      setSelectedSubCategory1(null);
      setSelectedSubCategory2(null);
      setSelectedSubCategory3(null);
      setSelectedSubCategory4(null);
      setSelectedOfficer(null);
      setSelectedPriority(global.stringsToRender.low);
      setSelectedPriorityId(3);

      setIsIndividual(1);
      setIsAnonymous(false);
      setIsCommunityChecked(false);
      // setIsIndividualChecked(true);
      setIsAnonymousChecked(false);
      setIsNotAnonymousChecked(true);
      setIsOtherChecked(false);
      setIsCurrentChecked(true);
      setSelectedFileInfo([]);

      // Clear categories and lists
      props.clearCategoryList();
      props.clearSubCategory1List();
      props.clearChooseOfficerList();
      props.clearSubCategory2List();
      props.clearSubCategory3List();
      props.clearSubCategory4List();
    });

    // Add back button listener
    const backHandler = BackHandler.addEventListener(HARDWARE_BACK_PRESS, handleBackButton);

    // Cleanup function for the effect
    return () => {
      unsubscribe();
      backHandler.remove();
    };
  }, [props.navigation, props.RegisteredcitizenInfo]);

  useEffect(() => {
    // props.setisGrievanceSubmitSuccess();
    //   props.setResetGrievanceSubmit()
    getRegisterID();  // Call the function when the component mounts
  }, []);

  const getRegisterID = async () => {
    try {
      const registerID = await AsyncStorage.getItem(STORED_REGISTER_ID);

      if (registerID !== null) {
        setRegisterID(registerID);
        props.registeredCitizenInfo(registerID);
        // props.getGrievanceList(registerID);  // Uncomment if necessary
      } else if (props.userLoginModel?.RegisterID !== undefined) {
        props.registeredCitizenInfo(props.userLoginModel.RegisterID);
        // props.getGrievanceList(props.userLoginModel.RegisterID);  // Uncomment if necessary
      } else {
        props.navigation.navigate('LoginPage');
      }
    } catch (e) {
      props.navigation.navigate('LoginPage');
    }
  };
  const handleBackButton = () => {
    props.navigation.toggleDrawer()
    return true; // Return true to prevent default back action
  }; const [isFileUploading, setIsFileUploading] = useState(false);


  const refreshCitizenData = async () => {
    try {
      const registerID = await AsyncStorage.getItem(STORED_REGISTER_ID);

      if (registerID) {
        props.registeredCitizenInfo(registerID, Date.now());

        setTimeout(() => {
          const info = props.RegisteredcitizenInfo;

          setUserName(info?.Name || '');
          setMobileNumber(info?.MobileNumber || '');
          setFatherSpouseName(info?.Father_Spouse_name || '');
          setPresentSelectedDistrict(info?.CurrentDistrict_name || '');
          setPresentSelectedTaluk(info?.CurrentTaluk_name || '');
          setPresentSelectedGP(info?.CurrentPanchayat_name || '');
          setpresentSelectedVillage(info?.CurrentVillage_name || '');
          setPresentSelectedDistrictKn(info?.CurrentDistrictKannada_name || '');
          setPresentSelectedTalukKn(info?.CurrentTalukKannada_name || '');
          setPresentSelectedGPKn(info?.CurrentPanchayatKannada_name || '');
          setPresentSelectedVillageKn(info?.CurrentVillageKannada_name || '');
          setCitizenPincode(info?.pincode || '');
          setPresentSelectedDistrictId(info?.District || null);
          setPresentSelectedTalukId(info?.Taluk || null);
          setPresentSelectedGPId(info?.Panchayat || null);
          setPresentSelectedVillageId(info?.Village || null);
        }, 500);
      }
    } catch (e) {
      console.log("Error refreshing citizen data:", e);
    }
  };

  // Handle grievance submission success
  useEffect(() => {
    // console.log("grievanceValue",grievanceValue) //popup 2 times
    if (props.isGrievanceSubmitSuccess) { //&& grievanceValue===true popup 2 times
     console.log("svafnvdkvndfjkndjk",props.saveGrievanceData)
      setGrievanceDescription("");
      onPageChange(0, 0);
      setSuccessMessageModal(true);
      props.setisGrievanceSubmitSuccess();
      // setGrievanceValue(false) //twotimes popup
      if (selectedFileInfo.length) {
        // Start file upload process
        setIsFileUploading(true);
        const uploadFilesValues = {
          grievance_id: props.saveGrievanceData.grievance_id,
          citizen_registration_id: props.registerID,
          fileDeatils: selectedFileInfo,
        };
        props.uploadFileToGrievance(uploadFilesValues);
      }
    } else if (!props.isGrievanceSubmitSuccess && props.grievanceSubmitError !== '') {
      // Handle grievance submission failure
      const error = props.grievanceSubmitError;
      onPageChange(0, 0);
      props.setResetGrievanceSubmit()
      props.setGrievanceSubmitError();

      let message
      if (error?.response?.status === 403) {
        message = "Reached maximum grievance limit for this month, Try again later.";
      } else if (typeof error?.response?.data?.message === 'string') {
        message = error.response.data.message;
      } else if (typeof error?.response?.data?.message === 'object') {
        message = Object.values(error.response.data.message)[0];
      }else {
        global.stringsToRender.something_went_wrong
      }
      props.navigation.navigate('HomeScreen', { screen: "Home" });

      setTimeout(() => {
        Alert.alert("Alert", message, [{ text: "OK" }]);
      }, 500);
    }

    if (props.isFileUploadSuccess) {
      // File upload success
      setIsFileUploading(false);
      props.setisFileUploadSuccess();
      Alert.alert(global.stringsToRender.fileUploadSuccess);
      // setSuccessMessageModal(false); //two times
      // Clear the selected file info after upload success
      setSelectedFileInfo([]);
    } else if (!props.isFileUploadSuccess && props.fileUploadError !== '') {
      // File upload failure
      setIsFileUploading(false);
      Alert.alert(global.stringsToRender.fileUploadFailed);
      setSelectedFileInfo([]);
      props.setisFileUploadSuccess();
      props.setfileUploadError();
      //  setSuccessMessageModal(false); //two times
    }

  }, [
    props.isGrievanceSubmitSuccess,
    // grievanceValue,
    props.grievanceSubmitError,
    selectedFileInfo,
    props.isFileUploadSuccess,
    props.fileUploadError,
    // grievanceDescription,
  ]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('HARDWARE_BACK_PRESS', handleBackButton);

    return () => {
      backHandler.remove()
    };
  }, []);

  //update picker with department list
  const departmentPickerList = () => {
    return (props.departmentList.map((item, key) => {
      if (global.stringsToRender === Strings['string_kn']) {
        if (item.department_kannada_name !== null) {
          return (<Picker.Item label={item.department_kannada_name} key={item.dept_id} value={item.department_kannada_name} />)
        } else {
          return (<Picker.Item label={item.department_name} key={item.dept_id} value={item.department_name} />)
        }
      }
      else if (global.stringsToRender === Strings['strings']) {
        return (<Picker.Item label={item.department_name} key={item.dept_id} value={item.department_name} />)
      }
    }));
  }

  //update picker with category list
  const categoryPickerList = () => {
    return (props.categoryList.map((item, key) => {
      if (global.stringsToRender === Strings['string_kn']) {
        if (item.category_kannada_description !== null) {
          return (<Picker.Item label={item.category_kannada_description} key={item.category_id} value={item.category_kannada_description} />)
        } else {
          return (<Picker.Item label={item.category_description} key={item.category_id} value={item.category_description} />)
        }
      }
      else if (global.stringsToRender === Strings['strings']) {
        return (<Picker.Item label={item.category_description} key={item.category_id} value={item.category_description} />)
      }
    }));
  }

  //update picker with sub category 1 list
  const chooseOfficerPickerList = () => {
    return (props.chooseOfficerList.map((item, key) => {
      if (global.stringsToRender === Strings['string_kn']) {
        if (item.post_desc !== null) {
          return (<Picker.Item label={item.post_desc} key={item.post_id} value={item.post_desc} />)
        } else {
          return (<Picker.Item label={item.post_desc} key={item.post_id} value={item.post_desc} />)
        }
      }
      else if (global.stringsToRender === Strings['strings']) {
        return (<Picker.Item label={item.post_desc} key={item.post_id} value={item.post_desc} />)
      }
    }));
  }

  //update picker with sub category 1 list
  const subCategory1PickerList = () => {
    return (props.subCategory1List.map((item, key) => {
      if (global.stringsToRender === Strings['string_kn']) {
        if (item.sub_categ1_kannada_desc !== null) {
          return (<Picker.Item label={item.sub_categ1_kannada_desc} key={item.sub_categ1_id} value={item.sub_categ1_kannada_desc} />)
        } else {
          return (<Picker.Item label={item.sub_categ1_english_desc} key={item.sub_categ1_id} value={item.sub_categ1_english_desc} />)
        }
      }
      else if (global.stringsToRender === Strings['strings']) {
        return (<Picker.Item label={item.sub_categ1_english_desc} key={item.sub_categ1_id} value={item.sub_categ1_english_desc} />)
      }
    }));
  }

  //update picker with sub category 2 list
  const subCategory2PickerList = () => {
    return (props.subCategory2List.map((item, key) => {
      if (global.stringsToRender === Strings['string_kn']) {
        if (item.sub_categ2_kannada_desc !== null) {
          return (<Picker.Item label={item.sub_categ2_kannada_desc} key={item.sub_categ2_id} value={item.sub_categ2_kannada_desc} />)
        } else {
          return (<Picker.Item label={item.sub_categ2_english_desc} key={item.sub_categ2_id} value={item.sub_categ2_english_desc} />)
        }
      }
      else if (global.stringsToRender === Strings['strings']) {
        return (<Picker.Item label={item.sub_categ2_english_desc} key={item.sub_categ2_id} value={item.sub_categ2_english_desc} />)
      }

    }));
  }

  //update picker with sub category 3 list
  const SubCategory3PickerList = () => {
    return (props.subCategory3List.map((item, key) => {
      if (global.stringsToRender === Strings['string_kn']) {
        if (item.sub_categ3_kannada_desc !== null) {
          return (<Picker.Item label={item.sub_categ3_kannada_desc} key={item.sub_categ3_id} value={item.sub_categ3_kannada_desc} />)
        } else {
          return (<Picker.Item label={item.sub_categ3_english_desc} key={item.sub_categ3_id} value={item.sub_categ3_english_desc} />)
        }
      }
      else if (global.stringsToRender === Strings['strings']) {
        return (<Picker.Item label={item.sub_categ3_english_desc} key={item.sub_categ3_id} value={item.sub_categ3_english_desc} />)
      }
    }));

  }

  //update picker with sub category 4 list
  const SubCategory4PickerList = () => {
    return (props.subCategory4List.map((item, key) => {
      if (global.stringsToRender === Strings['string_kn']) {
        if (item.sub_categ4_kannada_desc !== null) {
          return (<Picker.Item label={item.sub_categ4_kannada_desc} key={item.sub_categ4_id} value={item.sub_categ4_kannada_desc} />)
        } else {
          return (<Picker.Item label={item.sub_categ4_english_desc} key={item.sub_categ4_id} value={item.sub_categ4_english_desc} />)
        }

      }
      else if (global.stringsToRender === Strings['strings']) {
        return (<Picker.Item label={item.sub_categ4_english_desc} key={item.sub_categ4_id} value={item.sub_categ4_english_desc} />)
      }
    }));
  }

  const SetSelectedDepartment = (value, index) => {
    if (index !== 0) {
      setSelectedDepartment(value);
      setSelectedDepartmentId(props.departmentList[index - 1].dept_id);
      setSelectedCategory(null);
      setSelectedSubCategory1(null);
      setSelectedSubCategory2(null);
      setSelectedSubCategory3(null);
      setSelectedSubCategory4(null);
      setSelectedOfficer(null);
      setSelectedCategoryId(0);
      setSelectedSubCategory1Id(0);
      setSelectedSubCategory2Id(0);
      setSelectedSubCategory3Id(0);
      setSelectedSubCategory4Id(0);
      setSelectedOfficerId(0);
      setSubCategory3ListVisible(true);
      setSubCategory4ListVisible(true);

      props.clearCategoryList();
      props.clearSubCategory1List();
      props.clearChooseOfficerList();
      props.clearSubCategory2List();
      props.clearSubCategory3List();
      props.clearSubCategory4List();
      props.getCategoryList(props.departmentList[index - 1].dept_id);
    } else {
      setSelectedDepartment(null);
      setSelectedCategory(null);
      setSelectedSubCategory1(null);
      setSelectedSubCategory2(null);
      setSelectedSubCategory3(null);
      setSelectedSubCategory4(null);
      setSelectedDepartmentId(null);
      setSelectedCategoryId(null);
      setSelectedSubCategory1Id(null);
      setSelectedSubCategory2Id(null);
      setSelectedSubCategory3Id(null);
      setSelectedSubCategory4Id(null);
      setSelectedOfficer(null);
      setSelectedOfficerId(0);
      setSubCategory3ListVisible(true);
      setSubCategory4ListVisible(true);

      props.clearCategoryList();
      props.clearSubCategory1List();
      props.clearChooseOfficerList();
      props.clearSubCategory2List();
      props.clearSubCategory3List();
      props.clearSubCategory4List();
    }
  };

  const SetSelectedPriority = (selectedPriority, id) => {
    setSelectedPriority(selectedPriority);
    setSelectedPriorityId(id);
  };

  //save selected category and call sub category 1 list
  const SetSelectedCategory = (value, index) => {
    if (index !== 0) {
      setSelectedCategory(value);
      setSelectedCategoryId(props.categoryList[index - 1].category_id);
      props.clearChooseOfficerList();
      props.clearSubCategory2List();
      props.clearSubCategory3List();
      props.clearSubCategory4List();

      setSubCategory3ListVisible(true);
      setSubCategory4ListVisible(true);
      setSelectedSubCategory2(null);
      setSelectedSubCategory3(null);
      setSelectedSubCategory4(null);
      setSelectedOfficer(null);
      setSelectedSubCategory2Id(0);
      setSelectedSubCategory3Id(0);
      setSelectedSubCategory4Id(0);
      setSelectedOfficerId(0);

      props.getSubCategory1List(props.categoryList[index - 1].category_id);

      if (locationChecker === 2) {
        props.getOfficerList(
          selectedDepartmentId,
          props.categoryList[index - 1].category_id,
          selectedSubCategory1Id,
          selectedSubCategory2Id,
          selectedSubCategory3Id,
          selectedSubCategory4Id,
          presentSelectedDistrictId
        );
      } else if (locationChecker === 3) {
        props.getOfficerList(
          selectedDepartmentId,
          props.categoryList[index - 1].category_id,
          selectedSubCategory1Id,
          selectedSubCategory2Id,
          selectedSubCategory3Id,
          selectedSubCategory4Id,
          otherSelectedDistrictId
        );
      }
    } else {
      setSubCategory3ListVisible(true);
      setSubCategory4ListVisible(true);
      setSelectedCategory(null);
      setSelectedSubCategory1(null);
      setSelectedSubCategory2(null);
      setSelectedSubCategory3(null);
      setSelectedSubCategory4(null);
      setSelectedCategoryId(null);
      setSelectedOfficer(null);
      setSelectedSubCategory1Id(0);
      setSelectedSubCategory2Id(0);
      setSelectedSubCategory3Id(0);
      setSelectedSubCategory4Id(0);
      setSelectedOfficerId(0);

      props.clearSubCategory1List();
      props.clearChooseOfficerList();
      props.clearSubCategory2List();
      props.clearSubCategory3List();
      props.clearSubCategory4List();
    }
  };

  const SetSelectedSubCategory1 = (value, index) => {
    if (index !== 0) {
      setSelectedSubCategory1(value);
      setSelectedSubCategory1Id(props.subCategory1List[index - 1].sub_categ1_id);
      setSubCategory3ListVisible(true);
      setSubCategory4ListVisible(true);
      setSelectedSubCategory3(null);
      setSelectedSubCategory4(null);
      setSelectedSubCategory3Id(0);
      setSelectedSubCategory4Id(0);
      setSelectedOfficer(null);
      setSelectedOfficerId(0);

      props.clearSubCategory3List();
      props.clearSubCategory4List();
      props.getSubCategory2List(props.subCategory1List[index - 1].sub_categ1_id);

      if (locationChecker === 2) {
        props.getOfficerList(
          selectedDepartmentId,
          selectedCategoryId,
          props.subCategory1List[index - 1].sub_categ1_id,
          selectedSubCategory2Id,
          selectedSubCategory3Id,
          selectedSubCategory4Id,
          presentSelectedDistrictId
        );
      } else if (locationChecker === 3) {
        props.getOfficerList(
          selectedDepartmentId,
          selectedCategoryId,
          props.subCategory1List[index - 1].sub_categ1_id,
          selectedSubCategory2Id,
          selectedSubCategory3Id,
          selectedSubCategory4Id,
          otherSelectedDistrictId
        );
      }
    } else {
      setSubCategory3ListVisible(true);
      setSubCategory4ListVisible(true);
      setSelectedSubCategory1(null);
      setSelectedSubCategory2(null);
      setSelectedSubCategory3(null);
      setSelectedSubCategory4(null);
      setSelectedSubCategory1Id(null);
      setSelectedSubCategory2Id(null);
      setSelectedSubCategory3Id(0);
      setSelectedSubCategory4Id(0);
      setSelectedOfficer(null);
      setSelectedOfficerId(0);

      props.clearSubCategory2List();
      props.clearSubCategory3List();
      props.clearSubCategory4List();
    }
  };

  const SetSelectedOfficer = (value, index) => {
    if (index !== 0) {
      setSelectedOfficer(value);
      setSelectedOfficerId(props.chooseOfficerList[index - 1].post_id);
    } else {
      setSelectedOfficer(null);
      setSelectedOfficerId(0);
    }
  };

  const SetSelectedSubCategory2 = (value, index) => {
    if (index !== 0) {
      setSubCategory3ListVisible(false);
      setSubCategory4ListVisible(false);
      setSelectedSubCategory2(value);
      setSelectedSubCategory2Id(props.subCategory2List[index - 1].sub_categ2_id);
      props.clearSubCategory4List();
      setSelectedSubCategory4(null);
      setSelectedSubCategory4Id(0);
      setSelectedOfficer(null);
      setSelectedOfficerId(0);
      setSelectedSubCategory3Id(0);
      setSelectedSubCategory3(null);
      props.getSubCategory3List(props.subCategory2List[index - 1].sub_categ2_id);

      if (locationChecker === 2) {
        props.getOfficerList(
          selectedDepartmentId,
          selectedCategoryId,
          selectedSubCategory1Id,
          props.subCategory2List[index - 1].sub_categ2_id,
          selectedSubCategory3Id,
          selectedSubCategory4Id,
          presentSelectedDistrictId
        );
      } else if (locationChecker === 3) {
        props.getOfficerList(
          selectedDepartmentId,
          selectedCategoryId,
          selectedSubCategory1Id,
          props.subCategory2List[index - 1].sub_categ2_id,
          selectedSubCategory3Id,
          selectedSubCategory4Id,
          otherSelectedDistrictId
        );
      }
    } else {
      setSubCategory3ListVisible(true);
      setSubCategory4ListVisible(true);
      setSelectedSubCategory2(null);
      setSelectedSubCategory3(null);
      setSelectedSubCategory4(null);
      setSelectedSubCategory2Id(null);
      setSelectedSubCategory3Id(0);
      setSelectedSubCategory4Id(0);
      setSelectedOfficer(null);
      setSelectedOfficerId(0);
      props.clearSubCategory3List();
      props.clearSubCategory4List();
    }
  };

  const SetSelectedSubCategory3 = useCallback((value, index) => {
    if (index !== 0) {
      setSubCategory4ListVisible(false);
      setSelectedSubCategory3(value);
      setSelectedSubCategory3Id(props.subCategory3List[index - 1].sub_categ3_id);
      props.getSubCategory4List(props.subCategory3List[index - 1].sub_categ3_id);

      setSelectedOfficer(null);
      props.getSubCategory4List(props.subCategory3List[index - 1].sub_categ3_id);

      if (locationChecker === 2) {
        props.getOfficerList(
          selectedDepartmentId,
          selectedCategoryId,
          selectedSubCategory1Id,
          selectedSubCategory2Id,
          props.subCategory3List[index - 1].sub_categ3_id,
          selectedSubCategory4Id,
          presentSelectedDistrictId
        );
      } else if (locationChecker === 3) {
        props.getOfficerList(
          selectedDepartmentId,
          selectedCategoryId,
          selectedSubCategory1Id,
          selectedSubCategory2Id,
          props.subCategory3List[index - 1].sub_categ3_id,
          selectedSubCategory4Id,
          otherSelectedDistrictId
        );
      }
    } else {
      setSubCategory4ListVisible(true);
      setSelectedSubCategory3(null);
      setSelectedSubCategory4(null);
      setSelectedSubCategory3Id(0);
      setSelectedSubCategory4Id(0);
      setSelectedOfficer(null);
      setSelectedOfficerId(0);
      props.clearSubCategory4List();
    }
  }, [
    locationChecker,
    selectedDepartmentId,
    selectedCategoryId,
    selectedSubCategory1Id,
    selectedSubCategory2Id,
    selectedSubCategory4Id,
    presentSelectedDistrictId,
    otherSelectedDistrictId,
    props
  ]);

  // Save selected sub category 4
  const SetSelectedSubCategory4 = (value, index) => {
    if (index !== 0) {
      setSelectedSubCategory4(value);
      setSelectedSubCategory4Id(props.subCategory4List[index - 1].sub_categ4_id);

      props.getSubCategory4List(props.subCategory4List[index - 1].sub_categ4_id);

      if (locationChecker === 2) {
        props.getOfficerList(
          selectedDepartmentId,
          selectedCategoryId,
          selectedSubCategory1Id,
          selectedSubCategory2Id,
          selectedSubCategory3Id,
          props.subCategory4List[index - 1].sub_categ4_id,
          presentSelectedDistrictId
        );
      } else if (locationChecker === 3) {
        props.getOfficerList(
          selectedDepartmentId,
          selectedCategoryId,
          selectedSubCategory1Id,
          selectedSubCategory2Id,
          selectedSubCategory3Id,
          props.subCategory4List[index - 1].sub_categ4_id,
          otherSelectedDistrictId
        );
      }
    } else {
      setSelectedSubCategory4(null);
      setSelectedSubCategory4Id(0);
    }
  };

  // Disclaimer submit clicked
  const disclaimerSubmitClicked = () => {
    if (isDisclaimerAgreed) {
   // Reset all form fields when showing the disclaimer
    setSelectedDepartment(null);
    setSelectedCategory(null);
    setSelectedSubCategory1(null);
    setSelectedSubCategory2(null);
    setSelectedSubCategory3(null);
    setSelectedSubCategory4(null);
    setSelectedOfficer(null);
    setSelectedDepartmentId(0);
    setSelectedCategoryId(0);
    setSelectedSubCategory1Id(0);
    setSelectedSubCategory2Id(0);
    setSelectedSubCategory3Id(0);
    setSelectedSubCategory4Id(0);
    setSelectedOfficerId(0);

      setShowDisclaimer(!showDisclaimer); // Toggle the visibility of the disclaimer
    } else {
      Alert.alert("", "Please, accept declaration.");
    }
  };


  // Function to handle canceling the disclaimer
  const disclaimerCancelClicked = () => {
    setShowDisclaimer(false); // Hide the disclaimer
    setIsDisclaimerAgreed(false); // Reset the agreement state
    const home = global.stringsToRender.home;
    props.navigation.navigate('HomeScreen', { screen: home }); // Navigate to the HomeScreen
  };

  const SetShowDisclaimer = () => {
    setShowDisclaimer(!showDisclaimer);
  };

  const handleIsDisclaimerAgreed = () => {
    setIsDisclaimerAgreed(!isDisclaimerAgreed);
  };

  const SetUserName = (userName) => {
    setUserName(userName);
  };

  const SetMobileNumber = (mobileNumber) => {
    setMobileNumber(mobileNumber);
  };

  const SetGrievanceDescription = (grievanceDescription) => {
    setGrievanceDescription(grievanceDescription.trimStart());
  };

  const SetFatherSpouseName = (fatherSpouseName) => {
    setFatherSpouseName(fatherSpouseName);
  };


  const submitGrievance = () => {
    // setGrievanceValue(true) //popuptwotmes
    if (grievanceDescription !== '') {
      if (userName !== "" || mobileNumber !== "" || props.RegisteredcitizenInfo.citizen_registration_id !== "") {

        // Prepare selectedSubCategory IDs (nullify if 0)
        let selectedSubCategory3IdPrepared = selectedSubCategory3Id === 0 ? null : selectedSubCategory3Id;
        let selectedSubCategory4IdPrepared = selectedSubCategory4Id === 0 ? null : selectedSubCategory4Id;

        // Prepare grievance data
        let grievanceValues = {
          user: userName,
          user_mobile: mobileNumber,
          Father_Spouse_name: fatherSpouseName,
          dept_id: selectedDepartmentId,
          category_id: selectedCategoryId,
          sub_categ1_id: selectedSubCategory1Id,
          sub_categ2_id: selectedSubCategory2Id,
          sub_categ3_id: selectedSubCategory3IdPrepared,
          sub_categ4_id: selectedSubCategory4IdPrepared,
          grevience_description: grievanceDescription,
          District: presentSelectedDistrictId,
          Taluk: presentSelectedTalukId,
          Panchayat: presentSelectedGPId,
          Hobili: "",
          Village: presentSelectedVillageId,
          pincode: citizenPincode,
          permannet_dist_id: "",
          permanent_taluk_id: "",
          permanent_gp_id: "",
          permanent_hobili_id: "",
          permanent_village_id: "",
          permanent_pincode: "",
          other_dist_id: otherSelectedDistrictId,
          other_taluk_id: otherSelectedTalukId,
          other_gp_id: otherSelectedGPId,
          other_hobili_id: "",
          other_village_id: otherSelectedVillageId,
          other_pincode: otherPinCode,
          location: locationChecker,
          grievance_current_status: "1",
          citizen_registration_id: props.RegisteredcitizenInfo.Citizen_Registration_Id,
          permanent_landmark: "",
          present_landmark: landmark,
          other_landmark: otherLandmark,
          Present_address: streetAddress,
          permanent_address: "",
          other_address: otherStreetAddress,
          Present_landmarkModifier: "",
          permanent_landmarkModifier: "",
          Other_landmarkModifier: "",
          permanent_house_number: "",
          present_house_number: houseNumber,
          other_house_number: otherHouseNumber,
          other_locality: otherLocality,
          present_locality: locality,
          permanent_locality: "",
          is_individual: isIndividual,
          is_grievance_anonymous: isAnonymous,
          priority: selectedPriorityId,
          grievance_source_id: 5,
          OfficerPostId: selectedOfficerId,
        };
console.log("grievanceValues",grievanceValues)
        // Submit grievance data
        props.submitGrievance(grievanceValues);
      }
    } else {
      Alert.alert(global.stringsToRender.enter_grievance_description);
    }
  };

  const searchGrievanceKeyword = () => {
    setKeywordModalVisible(!keywordModalVisible);
  };

  //update picker with district list
  const districtPickerList = () => {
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

  //update picker with taluk list
  const talukPickerList = (flag) => {
    if (flag === PRESENT_ADDRESS) {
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
    useEffect(() => {
  const loadInitialData = async () => {
    try {
      // Load GP list based on current taluk
      if (props.RegisteredcitizenInfo?.Taluk) {
        await props.getGpList(props.RegisteredcitizenInfo.Taluk, PRESENT_ADDRESS);
      }
      
      // Load Village list based on current GP
      if (props.RegisteredcitizenInfo?.Panchayat) {
        await props.getVillageList(props.RegisteredcitizenInfo.Panchayat, PRESENT_ADDRESS);
      }
    } catch (error) {
      console.error("Error loading initial data:", error);
    }
  };

  loadInitialData();
}, [props.RegisteredcitizenInfo?.Taluk, props.RegisteredcitizenInfo?.Panchayat]);
  

  //update picker with gp list list
  const gPPickerList = (flag) => {
  if (flag === PRESENT_ADDRESS) {
    // If no GP list data loaded yet but we have GP from profile
    if ((!props.presentgPListData || props.presentgPListData.length === 0) && 
        props.RegisteredcitizenInfo?.CurrentPanchayat_name) {
      return [
        // Default "please select" option
        // <Picker.Item 
        //   key={-1}
        //   label={
        //     props.presentSelectedGPKn === -1 
        //       ? global.stringsToRender.select_gram_panchayat_first 
        //       : global.stringsToRender.please_select_gram_panchayat
        //   } 
        //   value={-1} 
        // />,
        // Current GP from profile
        <Picker.Item 
          key="currentGP" 
          label={
            global.stringsToRender === Strings['string_kn'] && props.RegisteredcitizenInfo.CurrentPanchayatKannada_name
              ? props.RegisteredcitizenInfo.CurrentPanchayatKannada_name
              : props.RegisteredcitizenInfo.CurrentPanchayat_name
          } 
          value={
            global.stringsToRender === Strings['string_kn'] && props.RegisteredcitizenInfo.CurrentPanchayatKannada_name
              ? props.RegisteredcitizenInfo.CurrentPanchayatKannada_name
              : props.RegisteredcitizenInfo.CurrentPanchayat_name
          } 
        />
      ];
    }

    // Normal case when data is loaded
    return [
      // Default "please select" option
      // <Picker.Item 
      //   key={-1}
      //   label={
      //     props.presentSelectedGPKn === -1 
      //       ? global.stringsToRender.select_gram_panchayat_first 
      //       : global.stringsToRender.please_select_gram_panchayat
      //   } 
      //   value={-1} 
      // />,
      // Mapped GP list
      ...props.presentgPListData.map((item, key) => {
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
      })
    ];
  } 
  else if (flag === OTHER_ADDRESS) {
    // Keep existing OTHER_ADDRESS logic
    return [
      <Picker.Item 
        key={-1}
        label={global.stringsToRender.please_select_gram_panchayat} 
        value={-1} 
      />,
      ...props.othergPListData.map((item, key) => {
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
      })
    ];
  }
}
  // const gPPickerList = (flag) => {
  //   if (flag === PRESENT_ADDRESS) {
  //     return (props.presentgPListData.map((item, key) => {
  //       if (global.stringsToRender === Strings['string_kn']) {
  //         if (item.gram_panchayat_kannada_name !== null) {
  //           return (<Picker.Item label={item.gram_panchayat_kannada_name} key={item.gp_id} value={item.gram_panchayat_kannada_name} />)
  //         } else {
  //           return (<Picker.Item label={item.gram_panchayat_name} key={item.gp_id} value={item.gram_panchayat_name} />)
  //         }
  //       }
  //       else if (global.stringsToRender === Strings['strings']) {
  //         return (<Picker.Item label={item.gram_panchayat_name} key={item.gp_id} value={item.gram_panchayat_name} />)
  //       }
  //     }));
  //   } else if (flag === OTHER_ADDRESS) {
  //     return (props.othergPListData.map((item, key) => {
  //       if (global.stringsToRender === Strings['string_kn']) {
  //         if (item.gram_panchayat_kannada_name !== null) {
  //           return (<Picker.Item label={item.gram_panchayat_kannada_name} key={item.gp_id} value={item.gram_panchayat_kannada_name} />)
  //         } else {
  //           return (<Picker.Item label={item.gram_panchayat_name} key={item.gp_id} value={item.gram_panchayat_name} />)
  //         }
  //       }
  //       else if (global.stringsToRender === Strings['strings']) {
  //         return (<Picker.Item label={item.gram_panchayat_name} key={item.gp_id} value={item.gram_panchayat_name} />)
  //       }
  //     }));
  //   }
  // }

  //update picker with village list
  const villagePickerList = (flag) => {
    if (flag === PRESENT_ADDRESS) {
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

  //save selected district and call taluk list
  const setSelectedDistrict = (value, index, flag) => {
    if (index != 0) {
      if (flag === PRESENT_ADDRESS) {
        setPresentSelectedDistrict(value)
        setPresentSelectedDistrictKn(value)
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
      if (flag === PRESENT_ADDRESS) {
        setPresentSelectedTaluk(value)
        setPresentSelectedTalukKn(value)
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
      if (flag === PRESENT_ADDRESS) {
        setPresentSelectedGP(value);
        setPresentSelectedGPKn(value);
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
  const SetSelectedVillage = (value, index, flag) => {
    if (index != 0) {
      if (flag === PRESENT_ADDRESS) {
        setpresentSelectedVillage(value);
        setPresentSelectedVillageKn(value);
        setPresentSelectedVillageId(props.presentVillageListData[index - 1].village_id);
      } else if (flag === OTHER_ADDRESS) {
        setOtherSelectedVillage(value);
        setOtherSelectedVillageId(props.otherVillageListData[index - 1].village_id);
      }
    }
  }

  const onPageChange = (position, flag) => {
          console.log("jdvdfvjfkposition",position, flag)
    if (flag == 1) {
      if (position == 1) {
        stepOneValidation(position);
      } else if (position == 2) {
        stepTwoValidation(position);
      } else if (position == 3) {
        stepThreeValidation(position);
      } else if (position == 4) {
        stepFourValidation(position);
      }
    } else if (flag == 0) {
      setCurrentPosition(position);
      setInitialPage(position);

      global.pagerView.setPage(position);
    }
  }
  const stepOneValidation = (position) => {
    if (userName !== '') {
      // if (fatherSpouseName !== '') {
        if (mobileNumber !== '') {
          if (selectedPriority == 0) {
            Alert.alert(global.stringsToRender.select_priority);
          }
          else {
            // if (isIndividualChecked) {
            //   setIsIndividual(1)
            // } else if (isCommunityChecked) {
            //   setIsIndividual(2);
            // }
            if (isNotAnonymousChecked) {
              setIsAnonymous(false)
            } else if (isAnonymousChecked) {
              setIsAnonymous(true);
            }
            global.pagerView.setPage(position);
            setCurrentPosition(position);
            setInitialPage(position);
          }
        }
        else {
          Alert.alert(global.stringsToRender.enter_mobile_number);
        }
      // }
      // else {
      //   Alert.alert(global.stringsToRender.enter_father_spouse_name);
      // }
    } else {
      Alert.alert(global.stringsToRender.enter_complainant_name);
    }
  }

  // const stepThreeValidation = (position) => {
  //   if (selectedDepartment !== null && selectedDepartmentId !== 0) {
  //     if (selectedCategory !== null && selectedCategoryId !== 0) {
  //       if (selectedSubCategory1 !== null && selectedSubCategory1Id !== 0) {
  //         if (selectedSubCategory2 !== null && selectedSubCategory2Id !== 0) {
  //           if (props.subCategory3List && props.subCategory3List.length !== 0) {
  //             if (selectedSubCategory3 !== null && selectedSubCategory3Id !== 0) {
  //               if (props.subCategory4List && props.subCategory4List.length !== 0) {
  //                 if (selectedSubCategory4 !== null && selectedSubCategory4Id !== 0) {
  //                   validateOfficerAndNextTab(position);

  //                 } else {
  //                   Alert.alert(global.stringsToRender.alert_select_grievance_sub_category);
  //                 }
  //               } else {
  //                 validateOfficerAndNextTab(position);
  //               }
  //             } else {
  //               Alert.alert(global.stringsToRender.alert_select_grievance_category);
  //             }
  //           } else {
  //             validateOfficerAndNextTab(position);
  //           }

  //         } else {
  //           Alert.alert(global.stringsToRender.alert_select_grievance);
  //         }
  //       } else {
  //         Alert.alert(global.stringsToRender.alert_select_service_name);
  //       }
  //     } else {
  //       Alert.alert(global.stringsToRender.alert_select_line_department);
  //     }
  //   } else {
  //     Alert.alert(global.stringsToRender.alert_select_department);
  //   }
  // }

  const stepThreeValidation = (position) => {
  if (!selectedDepartment || selectedDepartmentId === 0) {
    Alert.alert(global.stringsToRender.alert_select_department);
    return; // Early return if validation fails
  }
  
  if (!selectedCategory || selectedCategoryId === 0) {
    Alert.alert(global.stringsToRender.alert_select_line_department);
    return;
  }

  if (!selectedSubCategory1 || selectedSubCategory1Id === 0) {
    Alert.alert(global.stringsToRender.alert_select_service_name);
    return;
  }

  if (!selectedSubCategory2 || selectedSubCategory2Id === 0) {
    Alert.alert(global.stringsToRender.alert_select_grievance);
    return;
  }

  // Only validate subcategory3 if the list exists and has items
  if (props.subCategory3List?.length > 0 && (!selectedSubCategory3 || selectedSubCategory3Id === 0)) {
    Alert.alert(global.stringsToRender.alert_select_grievance_category);
    return;
  }

  // Only validate subcategory4 if the list exists and has items
  if (props.subCategory4List?.length > 0 && (!selectedSubCategory4 || selectedSubCategory4Id === 0)) {
    Alert.alert(global.stringsToRender.alert_select_grievance_sub_category);
    return;
  }

  // If all validations pass
  validateOfficerAndNextTab(position);
}

  const validateOfficerAndNextTab = (position) => {
    if (props.chooseOfficerList && props.chooseOfficerList.length !== 0) {
      if (selectedOfficer !== null && selectedOfficerId !== 0) {
        global.pagerView.setPage(position);
        setCurrentPosition(position);
        setInitialPage(position);
      } else {
        Alert.alert(global.stringsToRender.alert_select_choose_officer);
      }
    } else {
      global.pagerView.setPage(position);
      setCurrentPosition(position);
      setInitialPage(position);
    }
  }

  const stepTwoValidation = (position) => {
    if (isCurrentChecked) {
      if (presentSelectedDistrict !== null || presentSelectedDistrictKn !== null && presentSelectedDistrictId !== 0) {
        if (presentSelectedTaluk !== null || presentSelectedTalukKn !== null && presentSelectedTalukId !== 0) {
          //  if(this.state.citizenPincode !==''){
          setLocationChecker(2)
          global.pagerView.setPage(position);
          setCurrentPosition(position);
          setInitialPage(position);


          setSelectedDepartment("");
          setSelectedCategory("");
          setSelectedSubCategory1("");
          setSelectedSubCategory2("");
          setSelectedSubCategory3("");
          setSelectedSubCategory4("");
          setSelectedOfficer("");
          //  }else {
          //    Alert.alert('Update Pincode in My Profile');
          //  }

        } else {
          Alert.alert('Update Taluk in My Profile');
        }
      } else {
        Alert.alert('Update District in My Profile');
      }
    } else if (isOtherChecked) {
      if (otherSelectedDistrict !== null && otherSelectedDistrictId !== 0) {
        if (otherSelectedTaluk !== null && otherSelectedTalukId !== 0) {
          //  if(this.state.citizenPincode !==''){
          setLocationChecker(3)
          global.pagerView.setPage(position);
          setCurrentPosition(position);
          setInitialPage(position);
          setSelectedDepartment("");
          setSelectedCategory("");
          setSelectedSubCategory1("");
          setSelectedSubCategory2("");
          setSelectedSubCategory3("");
          setSelectedSubCategory4("");
          setSelectedOfficer("");

          //  }else {
          //    Alert.alert('Enter Pincode');
          //  }

        } else {
          Alert.alert(global.stringsToRender.please_select_taluk);
        }
      } else {
        Alert.alert(global.stringsToRender.please_select_district);
      }
    }

  }

  const stepFourValidation = (position) => {
    setCurrentPosition(position);
    setInitialPage(position);
    global.pagerView.setPage(position);
  }

  const successOkClick = () => {
    flag.current=false
    const home = global.stringsToRender.home;
    const { navigate } = props.navigation;
    props.navigation.navigate('HomeScreen', { screen: 'Home' });
    setSuccessMessageModal(false);

  }

  // const SetIsIndividualChecked = (isIndividualChecked) => {
  //   setIsIndividualChecked(!isIndividualChecked);
  //   setIsCommunityChecked(isIndividualChecked);
  // };

  const SetIsNotAnonymousChecked = (isNotAnonymousChecked) => {
    setIsNotAnonymousChecked(!isNotAnonymousChecked);
    setIsAnonymousChecked(isNotAnonymousChecked);
  };

  const SetIsAnonymousChecked = (isAnonymousChecked) => {
    setIsAnonymousChecked(isAnonymousChecked);
    setIsNotAnonymousChecked(!isAnonymousChecked);
  };

  const SetIsCurrentChecked = (isCurrentChecked) => {
    setIsCurrentChecked(!isCurrentChecked);
    setIsOtherChecked(isCurrentChecked);
  };

  const setOtherChecked = (isOtherChecked) => {
    setIsOtherChecked(!isOtherChecked);
    setIsCurrentChecked(isOtherChecked);
  };

  const SetPinCOde = (citizenPincode) => {
    setCitizenPincode(citizenPincode);
  };

  const setOtherPinCOde = (otherPinCode) => {
    setOtherPinCode(otherPinCode);
  };

  // const SetLandmark = (landmark) => {
  //   setLandmark(landmark);
  // };

  // const SetOtherLandmark = (otherLandmark) => {
  //   setOtherLandmark(otherLandmark);
  // };

  // const SetLocality = (locality) => {
  //   setLocality(locality);
  // };

  // const SetOtherLocality = (otherLocality) => {
  //   setOtherLocality(otherLocality);
  // };

  const SetStreetAddress = (streetAddress) => {
    setStreetAddress(streetAddress);
  };

  const SetOtherStreetAddress = (otherStreetAddress) => {
    setOtherStreetAddress(otherStreetAddress);
  };

  // const SetHouseNumber = (houseNumber) => {
  //   setHouseNumber(houseNumber);
  // };

  // const SetOtherHouseNumber = (otherHouseNumber) => {
  //   setOtherHouseNumber(otherHouseNumber);
  // };

  const SetSelectedFile = (selectedFile) => {
    setSelectedFile(selectedFile);
  };

  const SetSelectedFileName = (selectedFileName) => {
    setSelectedFileName(selectedFileName);
  };


  //setState for fileTypeCheck
  const SetFileTypeCheck = (fileTypeCheck) => {
    setFileTypeCheck(fileTypeCheck)
  }
  //SetState for fileType
  const SetFileType = (fileType) => {
    setFileType(fileType)
  }

  const updateHnadler = () => {
    forceUpdate();
  }

  const SetFileUri = (selectedFileUri) => {
    setFileUri({ selectedFileUri });
  };
  // const setCommunityChecked = (communityChecked, individualChecked) => {
  //   setIsCommunityChecked(communityChecked);
  //   setIsIndividualChecked(individualChecked);
  // };

  return (
    <GrievanceSubmitPresentation
      showDisclaimer={showDisclaimer}
      setShowDisclaimer={SetShowDisclaimer}
      isDisclaimerAgreed={isDisclaimerAgreed}
      setIsDisclaimerAgreed={handleIsDisclaimerAgreed}
      disclaimerSubmitClicked={disclaimerSubmitClicked}
      disclaimerCancelClicked={disclaimerCancelClicked}
      chooseOfficerVisible={chooseOfficerVisible}
      navigation={props.navigation}
      updateHandler={updateHnadler}
      // uploadClicked={uploadClicked}
      isCurrentAddress={isCurrentAddress}
      currentPosition={currentPosition}
      initialPage={initialPage}
      departmentList={props.departmentList}
      selectedPriority={selectedPriority}
      setUserName={SetUserName}
      mobileNumber={mobileNumber}
      setMobileNumber={SetMobileNumber}
      fatherSpouseName={fatherSpouseName}
      setFatherSpouseName={SetFatherSpouseName}
      // isCommunityChecked={isCommunityChecked}
      // isIndividualChecked={isIndividualChecked}
      // setIndividualChecked={SetIsIndividualChecked}
      // setCommunityChecked={setCommunityChecked}
      setIsNotAnonymousChecked={SetIsNotAnonymousChecked}
      isAnonymousChecked={isAnonymousChecked}
      isNotAnonymousChecked={isNotAnonymousChecked}
      setIsAnonymousChecked={SetIsAnonymousChecked}
      successMessageModal={successMessageModal}
      isOtherChecked={isOtherChecked}
      isCurrentChecked={isCurrentChecked}
      setCurrentChecked={SetIsCurrentChecked}
      setSlectedPriority={SetSelectedPriority}
      submitGrievance={submitGrievance}
      houseNumber={houseNumber}
      otherHouseNumber={otherHouseNumber}
      pinCOde={citizenPincode}
      landmark={landmark}
      otherLandmark={otherLandmark}
      locality={locality}
      otherLocality={otherLocality}
      streetAddress={streetAddress}
      otherStreetAddress={otherStreetAddress}
      setOtherChecked={setOtherChecked}
      otherPinCode={otherPinCode}
      setPinCOde={SetPinCOde}
      setOtherPinCOde={setOtherPinCOde}
      // setLandmark={SetLandmark}
      // setOtherLandmark={SetOtherLandmark}
      // setLocality={SetLocality}
      // setOtherLocality={SetOtherLocality}
      setStreetAddress={SetStreetAddress}
      setOtherStreetAddress={SetOtherStreetAddress}
      // setHouseNumber={SetHouseNumber}
      // setOtherHouseNumber={SetOtherHouseNumber}
      departmentPickerList={departmentPickerList}
      selectedDepartment={selectedDepartment}
      setSelectedDepartment={SetSelectedDepartment}
      //department
      categoryPickerList={categoryPickerList}
      selectedCategory={selectedCategory}
      setSelectedCategory={SetSelectedCategory}
      //category
      selectedOfficer={selectedOfficer}
      chooseOfficerList={props.chooseOfficerList}
      subCategory4List={props.subCategory4List}
      subCategory3List={props.subCategory3List}
      subCategory3ListVisible={props.subCategory3ListVisible}
      subCategory4ListVisible={props.subCategory4ListVisible}
      chooseOfficerPickerList={chooseOfficerPickerList}
      //service
      subCategory1PickerList={subCategory1PickerList}
      selectedSubCategory1={selectedSubCategory1}
      setSelectedSubCategory1={SetSelectedSubCategory1}
      setSelectedOfficer={SetSelectedOfficer}
      subCategory2PickerList={subCategory2PickerList}
      selectedSubCategory2={selectedSubCategory2}
      setSelectedSubCategory2={SetSelectedSubCategory2}
      subCategory3PickerList={SubCategory3PickerList}
      selectedSubCategory3={selectedSubCategory3}
      setSelectedSubCategory3={SetSelectedSubCategory3}
      subCategory4PickerList={SubCategory4PickerList}
      selectedSubCategory4={selectedSubCategory4}
      setSelectedSubCategory4={SetSelectedSubCategory4}
      districtPickerList={districtPickerList}
      talukPickerList={talukPickerList}
      gPPickerList={gPPickerList}
      villagePickerList={villagePickerList}
      // setSelectedDistrict={setPresentSelectedDistrict}
      setSelectedDistrict={setSelectedDistrict}
      setSelectedTaluk={setSelectedTaluk}
      setSelectedGramPanchayat={setSelectedGramPanchayat}
      setSelectedVillage={SetSelectedVillage}
      presentSelectedDistrict={presentSelectedDistrict}
      otherSelectedDistrict={otherSelectedDistrict}
      presentSelectedTaluk={presentSelectedTaluk}
      otherSelectedTaluk={otherSelectedTaluk}
      presentSelectedGP={presentSelectedGP}
      otherSelectedGP={otherSelectedGP}
      presentSelectedVillage={presentSelectedVillage}
      otherSelectedVillage={otherSelectedVillage}
      presentSelectedDistrictKn={presentSelectedDistrictKn}
      otherSelectedDistrictKn={otherSelectedDistrictKn}
      presentSelectedTalukKn={presentSelectedTalukKn}
      otherSelectedTalukKn={otherSelectedTalukKn}
      presentSelectedGPKn={presentSelectedGPKn}
      otherSelectedGPKn={otherSelectedGPKn}
      presentSelectedVillageKn={presentSelectedVillageKn}
      otherSelectedVillageKn={otherSelectedVillageKn}
      setSelectedFileUri={SetFileUri}
      setSelectedFile={SetSelectedFile}
      setSelectedFileName={SetSelectedFileName}
      setSelectedFileInfoToEmpty={() => setSelectedFileInfo([])}
      setSelectedFileInfo={(name, file, type, uri) => {
        const newFileInfo = {
          document_type: type,
          document_name: name,
          Greivancefiles: file,
          document_uri: uri,
        };
        setSelectedFileInfo((prev) => [...prev, newFileInfo]);
      }}
      selectedFileInfo={selectedFileInfo}
      selectedFile={selectedFile}
      selectedFileName={selectedFileName}
      fileTypeCheck={fileTypeCheck}
      setFileTypeCheck={SetFileTypeCheck}
      fileType={fileType}
      setFileType={SetFileType}
      keywordModalVisible={keywordModalVisible}
      keywordSearchResultData={props.keywordSearchResultData}
      userName={userName}
      isGrievanceSubmitting={props.isGrievanceSubmitting}
      isFileUploading={props.isFileUploading}
      grievanceDescription={grievanceDescription}
      // setGrievanceDescription={SetGrievanceDescription}
      // grievanceDescription={grievanceDescription}
      setGrievanceDescription={(text) => setGrievanceDescription(text.trimStart())}
      searchGrievanceKeyword={searchGrievanceKeyword}
      onPageChange={onPageChange}
      newGrievanceId={props.saveGrievanceData.grievance_id}
      successOkClick={successOkClick}
    />
  )
}
//map state in reducers

const mapStateToProps = (state) => {
  return {
    isGettingCitizenData: state.registeredCitizenInfo.isGettingCitizenData,
    RegisteredcitizenInfo: state.registeredCitizenInfo.RegisteredcitizenInfo,
    isDepartmentLoading: state.grievanceSubmit.isDepartmentLoading,
    departmentList: state.grievanceSubmit.departmentList,
    isCategoryLoading: state.grievanceSubmit.isCategoryLoading,
    categoryList: state.grievanceSubmit.categoryList,
    isOfficerListLoading: state.grievanceSubmit.isOfficerListLoading,
    chooseOfficerList: state.grievanceSubmit.chooseOfficerList,
    isSubCategory1Loading: state.grievanceSubmit.isSubCategory1Loading,
    subCategory1List: state.grievanceSubmit.subCategory1List,
    isSubCategory2Loading: state.grievanceSubmit.isSubCategory2Loading,
    subCategory2List: state.grievanceSubmit.subCategory2List,
    isSubCategory3Loading: state.grievanceSubmit.isSubCategory3Loading,
    subCategory3List: state.grievanceSubmit.subCategory3List,
    isSubCategory4Loading: state.grievanceSubmit.isSubCategory4Loading,
    subCategory4List: state.grievanceSubmit.subCategory4List,
    isKeywordSearching: state.grievanceSubmit.isKeywordSearching,
    keywordSearchResultData: state.grievanceSubmit.keywordSearchResultData,
    isGrievanceSubmitting: state.grievanceSubmit.isGrievanceSubmitting,
    saveGrievanceData: state.grievanceSubmit.saveGrievanceData,
    isGrievanceSubmitSuccess: state.grievanceSubmit.isGrievanceSubmitSuccess,
    grievanceSubmitError: state.grievanceSubmit.grievanceSubmitError,
    isFileUploading: state.grievanceSubmit.isFileUploading,
    isFileUploadSuccess: state.grievanceSubmit.isFileUploadSuccess,
    fileUploadResponse: state.grievanceSubmit.fileUploadResponse,
    fileUploadError: state.grievanceSubmit.fileUploadError,
    districtListData: state.registration.districtListData,
    presentTalukListData: state.registration.presentTalukListData,
    otherTalukListData: state.registration.otherTalukListData,
    presentgPListData: state.registration.presentgPListData,
    othergPListData: state.registration.othergPListData,
    presentVillageListData: state.registration.presentVillageListData,
    otherVillageListData: state.registration.otherVillageListData,
  }
}

//map dispatch calls from actions
const mapDispatchToProps = (dispatch) => {
  return {
    registeredCitizenInfo: (registrationId) => dispatch(RegisteredCitizenInfoAction.registeredCitizenInfo(registrationId)),
    getDepartmentList: () => dispatch(GrievanceSubmitAction.getDepartmentList()),
    getCategoryList: (selectedDepartmentId) => dispatch(GrievanceSubmitAction.getCategoryList(selectedDepartmentId)),
    getSubCategory1List: (selectedCategoryId) => dispatch(GrievanceSubmitAction.getSubCategory1List(selectedCategoryId)),
    getOfficerList: (selectedDepartmentId, selectedCategoryId, selectedSubCategory1Id, selectedSubCategory2Id, selectedSubCategory3Id, selectedSubCategory4Id, selectedDistrict) => dispatch(GrievanceSubmitAction.getOfficerList(selectedDepartmentId, selectedCategoryId, selectedSubCategory1Id, selectedSubCategory2Id, selectedSubCategory3Id, selectedSubCategory4Id, selectedDistrict)),
    getSubCategory2List: (selectedSubCategory1Id) => dispatch(GrievanceSubmitAction.getSubCategory2List(selectedSubCategory1Id)),
    getSubCategory3List: (selectedSubCategory2Id) => dispatch(GrievanceSubmitAction.getSubCategory3List(selectedSubCategory2Id)),
    getSubCategory4List: (selectedSubCategory3Id) => dispatch(GrievanceSubmitAction.getSubCategory4List(selectedSubCategory3Id)),
    getKeywordSearchResult: (keyword) => dispatch(GrievanceSubmitAction.getKeywordSearchResult(keyword)),
    submitGrievance: (grievanceValues) => dispatch(GrievanceSubmitAction.submitGrievance(grievanceValues)),
    setisGrievanceSubmitSuccess: () => dispatch(GrievanceSubmitAction.setisGrievanceSubmitSuccess()),
    setResetGrievanceSubmit: () => dispatch(GrievanceSubmitAction.setResetGrievanceSubmit()),
    setGrievanceSubmitError: () => dispatch(GrievanceSubmitAction.setGrievanceSubmitError()),
    uploadFileToGrievance: (uploadFilesValues) => dispatch(GrievanceSubmitAction.uploadFileToGrievance(uploadFilesValues)),
    setisFileUploadSuccess: () => dispatch(GrievanceSubmitAction.setisFileUploadSuccess()),
    setfileUploadError: () => dispatch(GrievanceSubmitAction.setfileUploadError()),
    clearCategoryList: () => dispatch(GrievanceSubmitAction.clearCategoryList()),
    clearSubCategory1List: () => dispatch(GrievanceSubmitAction.clearSubCategory1List()),
    clearChooseOfficerList: () => dispatch(GrievanceSubmitAction.clearChooseOfficerList()),
    clearSubCategory2List: () => dispatch(GrievanceSubmitAction.clearSubCategory2List()),
    clearSubCategory3List: () => dispatch(GrievanceSubmitAction.clearSubCategory3List()),
    clearSubCategory4List: () => dispatch(GrievanceSubmitAction.clearSubCategory4List()),
    getDistrictList: () => dispatch(RegistrationActions.getDistrictList()),
    getTalukList: (dist_id, flag) => dispatch(RegistrationActions.getTalukList(dist_id, flag)),
    getGpList: (talukId, flag) => dispatch(RegistrationActions.getGpList(talukId, flag)),
    getVillageList: (gpId, flag) => dispatch(RegistrationActions.getVillageList(gpId, flag)),
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(GrievanceSubmission);