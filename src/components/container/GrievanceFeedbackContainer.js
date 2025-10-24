//dependencies
import React, { useState, useEffect, useCallback } from 'react';
import { Alert, BackHandler } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'
import { connect } from 'react-redux'

//packages within the application
import { HARDWARE_BACK_PRESS, STORED_REGISTER_ID } from '../../constants/Constants';
import * as GrievanceFeedbackAction from '../../actions/GrievanceFeedbackAction';
import * as RegisteredCitizenInfoAction from '../../actions/RegisteredCitizenInfoAction';
import * as GrievanceListAction from '../../actions/GrievanceListAction';
import GrievanceFeedbackPresentation from '../presentational/GrievanceFeedbackPresentation.js';
import { useNavigation } from '@react-navigation/native';
import Strings from '../../res/Stringindex.js';

const GrievanceFeedbackContainer = (props) => {
  const navigation = useNavigation();
  const [registerID, setRegisterID] = useState('');
  const [showGrievanceFeedbackView, setshowGrievanceFeedbackView] = useState(false);
  const [closedList, setClosedList] = useState([]);
  const [selectedGrievance, setSelectedGrievance] = useState([]);
  const [emptyCloseText, setEmptyCloseText] = useState('');
  const [isResolvedYes, setIsResolvedYes] = useState('Y');
  const [isResolvedYesChecked, setIsResolvedYesChecked] = useState(true);
  const [isResolvedNoChecked, setIsResolvedNoChecked] = useState(false);
  const [isSatisfactoryYes, setIsSatisfactoryYes] = useState('Y');
  const [isSatisfactoryYesChecked, setIsSatisfactoryYesChecked] = useState(true);
  const [isSatisfactoryNoChecked, setIsSatisfactoryNoChecked] = useState(false);


  // Function to reset state
  const resetState = useCallback(() => {
    setRegisterID('');
    setshowGrievanceFeedbackView(false);
    setClosedList([]);
    setSelectedGrievance([]);
    setEmptyCloseText('');
    setIsResolvedYes('Y');
    setIsResolvedYesChecked(true);
    setIsResolvedNoChecked(false);
    setIsSatisfactoryYes('Y');
    setIsSatisfactoryYesChecked(true);
    setIsSatisfactoryNoChecked(false);
  }, []);

  const handleBackButton = useCallback(() => {
    return true;
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      resetState();
      getRegisterID();
    });

    return unsubscribe;
  }, [navigation, resetState]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackButton);

    return () => {
      backHandler.remove()
    };
  }, [handleBackButton]);

  const {
    isGrievancesLoadSuccess,
    grievanceListLoadError,
    setGrievancesLoadSuccess,
    setGrievanceListLoadError,
    isFeedbackSubmitSuccess,
    feedbackSubmitError,
    setisFeedbackSubmitSuccess,
    setFeedbackSubmitError,
  } = props;

  useEffect(() => {
    // Check if the grievance data exists
    if (isGrievancesLoadSuccess) {
     if (!props.grievanceListData || props.grievanceListData.length === 0 || 
          props.grievanceListData.every(item => item.reg_status_Id !== 3)) {
        setEmptyCloseText(global.stringsToRender.no_grievances);
      } else {
        setEmptyCloseText('');
      }
      sortGrievancesList(); // Ensure this function is passed or imported
      setGrievancesLoadSuccess();
    } else if (!isGrievancesLoadSuccess && grievanceListLoadError !== '') {
      setGrievancesLoadSuccess();
      setGrievanceListLoadError();
      Alert.alert(global.stringsToRender.something_went_wrong);
    }
  }, [isGrievancesLoadSuccess, grievanceListLoadError]);

  // useEffect(() => {
  //   // Check if feedback is submitted successfully
  //   if (isFeedbackSubmitSuccess) {
  //     Alert.alert(global.stringsToRender.feedback_save_msg);
  //     setisFeedbackSubmitSuccess(false);
  //     const home = global.stringsToRender.home;
  //     navigation.navigate('HomeScreen', { screen: home });
  //   } else if (!isFeedbackSubmitSuccess && feedbackSubmitError !== '') {
  //     setisFeedbackSubmitSuccess(false);
  //     setFeedbackSubmitError();
  //     Alert.alert(global.stringsToRender.something_went_wrong);
  //   }
  // }, [isFeedbackSubmitSuccess, feedbackSubmitError, navigation]);

  useEffect(() => {
  if (isFeedbackSubmitSuccess) {
    // Check if either response was "NO"
    if (isResolvedYes === 'N' || isSatisfactoryYes === 'N') {
          Alert.alert(
        "Feedback Received",
        "Thank you for providing your feedback.\n\nYour grievance has been reopened.",
        [{
          text: "OK",
          onPress: () => navigation.navigate('HomeScreen', { screen: global.stringsToRender.home })
        }],
        { cancelable: false }
      );
    } else {
      Alert.alert(global.stringsToRender.feedback_save_msg);
    }
    setisFeedbackSubmitSuccess(false);
    const home = global.stringsToRender.home;
    navigation.navigate('HomeScreen', { screen: home });
  } else if (!isFeedbackSubmitSuccess && feedbackSubmitError !== '') {
    setisFeedbackSubmitSuccess(false);
    setFeedbackSubmitError();
    Alert.alert(global.stringsToRender.something_went_wrong);
  }
}, [isFeedbackSubmitSuccess, feedbackSubmitError, navigation]);

  const sortGrievancesList = () => {
    console.log(props.grievanceListData.length === 0 ? "yes" : props.grievanceListData);

    // Use a local array to accumulate the sorted data
    const updatedClosedList = [];
    for (let grievanceData of props.grievanceListData) {
      switch (grievanceData.reg_status_Id) {
        case 1:
        case 2:
        case 4:
          // updatedClosedList.push(grievanceData);
          break;
        case 3:
          updatedClosedList.push(grievanceData);
          break;

        default:
          console.warn(`Unhandled reg_status_Id: ${grievanceData.reg_status_Id}`);
          break;
      }
    }


    // Update the state once after accumulating all data
    setClosedList(updatedClosedList);
  };

  // Trigger sorting when `grievanceListData` changes
  useEffect(() => {
    sortGrievancesList();
  }, [props.grievanceListData]);

  const updateHnadler = () => {
    forceUpdate();
  }
  // on click event for cancel button of Grievance Item
  const cancelClicked = () => {
    setshowGrievanceFeedbackView(false);

  }

  // on click event of Grievance List Item
  const onGrievanceListItemSelected = (item) => {

    setshowGrievanceFeedbackView(true);
    setSelectedGrievance(item)
  }

  //setState for showGrievanceFeedbackView
  const SetshowGrievanceFeedbackView = (showGrievanceFeedbackView) => {
    setshowGrievanceFeedbackView(showGrievanceFeedbackView);
  }
  const setisResolvedYesChecked = () => {
    setIsResolvedYesChecked(prev => !prev);
  };

  // Handle "No" checkbox for "Resolved"
  const setisResolvedNoChecked = () => {
    setIsResolvedNoChecked(prev => !prev);
  };

  // Handle "Yes" checkbox for "Satisfactory"
  const setisSatisfactoryYesChecked = () => {
    setIsSatisfactoryYesChecked(prev => !prev);
  };

  // Handle "No" checkbox for "Satisfactory"
  const setisSatisfactoryNoChecked = () => {
    setIsSatisfactoryNoChecked(prev => !prev);
  };

  useEffect(() => {
    if (isResolvedYesChecked) {
      setIsResolvedNoChecked(false);
    }
  }, [isResolvedYesChecked]);

  // Effect to update "Yes" checkbox when "No" is toggled for Resolved
  useEffect(() => {
    if (isResolvedNoChecked) {
      setIsResolvedYesChecked(false);
    }
  }, [isResolvedNoChecked]);

  // Effect to update "No" checkbox when "Yes" is toggled for Satisfactory
  useEffect(() => {
    if (isSatisfactoryYesChecked) {
      setIsSatisfactoryNoChecked(false);
    }
  }, [isSatisfactoryYesChecked]);

  // Effect to update "Yes" checkbox when "No" is toggled for Satisfactory
  useEffect(() => {
    if (isSatisfactoryNoChecked) {
      setIsSatisfactoryYesChecked(false);
    }
  }, [isSatisfactoryNoChecked]);

  const feedbackSubmitClicked = async () => {
  // Validate Resolved selection
   const noResolvedSelected = !isResolvedYesChecked && !isResolvedNoChecked;
  const noSatisfactorySelected = !isSatisfactoryYesChecked && !isSatisfactoryNoChecked;

  // If both are missing
  if (noResolvedSelected && noSatisfactorySelected) {
    Alert.alert(
      global.stringsToRender.select_resolved_or_satisfactory_option || 
      "Please select if the grievance is resolved or satisfactory."
    );
    return;
  }

  // If only resolved is missing
  if (noResolvedSelected) {
    Alert.alert(
      global.stringsToRender.select_resolved_option || 
      "Please select if the grievance is resolved."
    );
    return;
  }

  // If only satisfactory is missing
  if (noSatisfactorySelected) {
    Alert.alert(
      global.stringsToRender.select_satisfactory_option || 
      "Please select if the grievance resolution is satisfactory."
    );
    return;
  }

  // Set values based on selections
  // const resolved = isResolvedYesChecked===true ? 'Y' : 'N';
  // const satisfactory = isSatisfactoryYesChecked ? 'Y' : 'N';
  // setIsResolvedYes(resolved);
  // setIsSatisfactoryYes(satisfactory);

  setshowGrievanceFeedbackView(false);

  // Submit feedback
  await submitFeedback();
};

useEffect(()=>{
const resolved = isResolvedYesChecked ? 'Y' : 'N';
  setIsResolvedYes(resolved);
const satisfactory = isSatisfactoryYesChecked ? 'Y' : 'N';
setIsSatisfactoryYes(satisfactory);
},[isResolvedYesChecked,isSatisfactoryYesChecked])

  // const feedbackSubmitClicked = async () => {
  //   setshowGrievanceFeedbackView(false); // Hide feedback view

  //   if (isResolvedYesChecked) {
  //     setIsResolvedYes('Y');
  //   } else if (isResolvedNoChecked) {
  //     setIsResolvedYes('N');
  //   }

  //   // Immediately trigger feedback submission
  //   await submitFeedback();
  // };

  const submitFeedback = async () => {
    let grievanceFeedbackValues = {
      citizen_registration_id: registerID,
      grievance_id: selectedGrievance.grievance_id,
      is_resolved: isResolvedYes,
      is_satisfactory: isSatisfactoryYes,
    };
    console.log("sjgfjsdgj",grievanceFeedbackValues)
    try {
     await props.submitFeedback(grievanceFeedbackValues);
     console.log("api hit")
      setisFeedbackSubmitSuccess(true);
    } catch (error) {
      console.log('Error submitting feedback:', error);
      setFeedbackSubmitError(error.message);
    }
  };
   
  //get registration id from local to maintain login status
  const getRegisterID = async () => {
    try {

      const registerID = await AsyncStorage.getItem(STORED_REGISTER_ID)
      if (registerID !== null) {
        setRegisterID(registerID);
        props.registeredCitizenInfo(registerID);
        props.getGrievanceList(registerID);
        console.log('reg_status_Id', registerID)

      }
      else if (props.userLoginModel.RegisterID !== undefined) {
        props.registeredCitizenInfo(props.userLoginModel.RegisterID);
        props.getGrievanceList(props.userLoginModel.RegisterID);
      }
      else {
        props.navigation.navigate('LoginPage');
      }
    } catch (e) {
      props.navigation.navigate('LoginPage');
    }
  }


  return (
    <GrievanceFeedbackPresentation
      navigation={props.navigation}
      updateHnadler={updateHnadler}
      closedList={closedList}
      emptyCloseText={emptyCloseText}
      isGrievanceListLoading={props.isGrievanceListLoading}
      isResolvedNoChecked={isResolvedNoChecked}
      isResolvedYesChecked={isResolvedYesChecked}
      setisResolvedYesChecked={(isResolvedYesChecked, isResolvedNoChecked) => setisResolvedYesChecked(isResolvedYesChecked, isResolvedNoChecked)}
      setisResolvedNoChecked={(isResolvedNoChecked, isResolvedYesChecked) => setisResolvedNoChecked(isResolvedNoChecked, isResolvedYesChecked)}
      isSatisfactoryNoChecked={isSatisfactoryNoChecked}
      isSatisfactoryYesChecked={isSatisfactoryYesChecked}
      setisSatisfactoryYesChecked={(isSatisfactoryYesChecked, isSatisfactoryNoChecked) => setisSatisfactoryYesChecked(isSatisfactoryYesChecked, isSatisfactoryNoChecked)}
      setisSatisfactoryNoChecked={(isSatisfactoryNoChecked, isSatisfactoryYesChecked) => setisSatisfactoryNoChecked(isSatisfactoryNoChecked, isSatisfactoryYesChecked)}
      grievanceListData={props.grievanceListData}
      setshowGrievanceFeedbackView={SetshowGrievanceFeedbackView}
      selectedGrievance={selectedGrievance}
      showGrievanceFeedbackView={showGrievanceFeedbackView}
      isFeedbackSubmitting={props.isFeedbackSubmitting}
      onGrievanceListItemSelected={(item) => onGrievanceListItemSelected(item)}
      feedbackSubmitClicked={feedbackSubmitClicked}
      cancelClicked={cancelClicked}
    ></GrievanceFeedbackPresentation>
  )
}

//map state in reducers
const mapStateToProps = (state) => {
  return {
    userLoginModel: state.login.userLoginModel,
    grievanceListData: state.grievanceList.grievanceListData,
    isGrievanceListLoading: state.grievanceList.isGrievanceListLoading,
    isGrievancesLoadSuccess: state.grievanceList.isGrievancesLoadSuccess,
    grievanceListLoadError: state.grievanceList.grievanceListLoadError,
    RegisteredcitizenInfo: state.registeredCitizenInfo.RegisteredcitizenInfo,
    isFeedbackSubmitting: state.grievanceFeedback.isFeedbackSubmitting,
    saveFeedbackData: state.grievanceFeedback.saveFeedbackData,
    isFeedbackSubmitSuccess: state.grievanceFeedback.isFeedbackSubmitSuccess,
    feedbackSubmitError: state.grievanceFeedback.feedbackSubmitError,
  }
}

//map dispatch calls from actions
const mapDispatchToProps = (dispatch) => {
  return {
    registeredCitizenInfo: (registrationId) => dispatch(RegisteredCitizenInfoAction.registeredCitizenInfo(registrationId)),
    getGrievanceList: (registrationId) => dispatch(GrievanceListAction.getGrievanceList(registrationId)),
    setGrievancesLoadSuccess: () => dispatch(GrievanceListAction.setGrievancesLoadSuccess()),
    setGrievanceListLoadError: () => dispatch(GrievanceListAction.setGrievanceListLoadError()),
    submitFeedback: (grievanceFeedbackValues) => dispatch(GrievanceFeedbackAction.submitFeedback(grievanceFeedbackValues)),
    setisFeedbackSubmitSuccess: () => dispatch(GrievanceFeedbackAction.setisFeedbackSubmitSuccess()),
    setFeedbackSubmitError: () => dispatch(GrievanceFeedbackAction.setFeedbackSubmitError()),
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(GrievanceFeedbackContainer);
