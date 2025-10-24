import React, { useEffect, useState, useCallback } from 'react';
import { BackHandler, Alert, LogBox } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { connect } from 'react-redux';
import {
  HARDWARE_BACK_PRESS,
  STORED_REGISTER_ID,
} from '../../constants/Constants';
import * as GrievanceListAction from '../../actions/GrievanceListAction';
import * as RegisteredCitizenInfoAction from '../../actions/RegisteredCitizenInfoAction';
import DashboardPresentation from '../presentational/DashboardPresentation.js';
import FileDownload from '../../util/FileDownload.js';
import { useNavigation } from '@react-navigation/native';

const DashboardContainer = (props) => {
  const navigation = useNavigation();
  const [imageload, setImageload] = useState(null)
  const [registerID, setRegisterID] = useState('');
  const [userData, setUserData] = useState([]);
  const [closedList, setClosedList] = useState([]);
  const [registersAndSentList, setRegistersAndSentList] = useState([]);
  const [inProgressList, setInProgressList] = useState([]);
  const [resolvedList, setResolvedList] = useState([]);
  const [dashboardData, setDashboardData] = useState([]);
  const [showDashboarditemList, setShowDashboarditemList] = useState(false);
  const [showGrievanceitem, setShowGrievanceitem] = useState(false);
  const [showChangeStatusView, setShowChangeStatusView] = useState(false);
  const [selectedGrievance, setSelectedGrievance] = useState([]);
  const [selectedReason, setSelectedReason] = useState('');
  const [selectedReasonId, setSelectedReasonId] = useState('');
  const [comments, setComments] = useState('');
  const [downloadedDocName, setDownloadedDocName] = useState('');
  const [languageUpdated, setLanguageUpdated] = useState(true);
  const [isCloseNotAllowed, setIsCloseNotAllowed] = useState(false);


  const handleBackButton = () => {
    // Back button handling logic here
    return true; // Prevent default back behavior
  };

  const resetState = () => {
    setRegisterID('');
    setUserData([]);
    setClosedList([]);
    setRegistersAndSentList([]);
    setInProgressList([]);
    setResolvedList([]);
    setDashboardData([]);
    setShowDashboarditemList(false);
    setShowGrievanceitem(false);
    setShowChangeStatusView(false);
    setSelectedGrievance([]);
    setSelectedReason('');
    setSelectedReasonId('');
    setComments('');
    setDownloadedDocName('');
  };
  useEffect(() => {
    // Ignore specific warnings
    LogBox.ignoreLogs([
      'VirtualizedLists should never be nested inside plain ScrollViews with the same orientation - use another VirtualizedList-backed container instead.',
      'VirtualizedList: missing keys for items, make sure to specify a key or id property on each item or provide a custom keyExtractor.',
    ]);

    const unsubscribe = navigation.addListener('focus', () => {
      resetState();
      getRegisterID();
      // Uncomment below lines if needed
      // props.getGrievanceList(19);
      // getStoredUserData();
    });

    // Add back button event listener
    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackButton);

    // Cleanup on unmount
    return () => {
      unsubscribe();
      backHandler.remove()
    };
  }, [navigation]);

  //get registration id from local to maintain login status
  const getRegisterID = async () => {
    try {
      const registerID = await AsyncStorage.getItem(STORED_REGISTER_ID)
      //this.props.getGrievanceList("/Upload/1968/12066_fileName.pdf");
      if (registerID !== null) {
        setRegisterID(registerID);
        props.registeredCitizenInfo(registerID);
        props.getGrievanceList(registerID);
      } else if (props.userLoginModel.RegisterID !== undefined) {
        props.registeredCitizenInfo(props.userLoginModel.RegisterID);
        props.getGrievanceList(props.userLoginModel.RegisterID);
      } else {
        props.navigation.navigate('LoginPage');
      }
    } catch (e) {
      props.navigation.navigate('LoginPage');
    }
  }

  useEffect(() => {
    // Add back button event listener
    // BackHandler?.addEventListener('hardwareBackPress', handleBackButton);
    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackButton)

    // Cleanup on unmount
    return () => {
      backHandler?.remove();
    };
  }, []);

  useEffect(() => {
    // Check if grievances loaded successfully
    if (props.isGrievancesLoadSuccess) {
      sortGrievancesList();
      props.setGrievancesLoadSuccess();
    } else if (!props.isGrievancesLoadSuccess && props.grievanceListLoadError !== '') {
      props.setGrievancesLoadSuccess();
      props.setGrievanceListLoadError();
      Alert.alert(global.stringsToRender.something_went_wrong);
    }

    // Check if grievance file loaded successfully
    if (props.isgrievanceFileLoadSuccess) {
      setImageload(false)
      FileDownload(props.grievanceFileData, downloadedDocName);
      props.setisgrievanceFileLoadSuccess();
    } else if (!props.isgrievanceFileLoadSuccess && props.grievanceFileLoadError !== '') {
      props.setisgrievanceFileLoadSuccess();
      props.setgrievanceFileLoadError();
      Alert.alert(global.stringsToRender.something_went_wrong);
    }
  }, [
    props.isGrievancesLoadSuccess,
    props.grievanceListLoadError,
    props.isgrievanceFileLoadSuccess,
    props.grievanceFileLoadError,
  ]);
  const inProgressCount = resolvedList.length;
  console.log(inProgressCount)

  const sortGrievancesList = () => {
    props.grievanceListData.forEach((grievanceData) => {
      switch (grievanceData.reg_status_Id) {

        case 1:
          setRegistersAndSentList((prevList) => [...prevList, grievanceData]);
          break;
        case 2:
          setInProgressList((prevList) => [...prevList, grievanceData]);
          break;
        case 3:
          setClosedList((prevList) => [...prevList, grievanceData]);
           console.log("grievanceData",grievanceData.length)
            console.log("grievanceData.grievance_status_id",grievanceData.reg_status_Id)
          break;
        case 4:
          setResolvedList((prevList) => [...prevList, grievanceData]);
          break;
        default:
          break;
      }
    });
  };

  const uploadFileClicked = () => {
    if (selectedFileInfo !== '') {
      let uploadFilesValues = {
        grievance_id: selectedGrievance.grievance_id,
        citizen_registration_id: registerID,
        fileDeatils: selectedFileInfo
      }
      props.uploadFileToGrievance(uploadFilesValues);
    }
  }

  const onFileViewClicked = useCallback(async(item) => {
    setDownloadedDocName(item.doc_name);
    setImageload(true)
      try {
    await props.getFileToView(item.doc_upload_path); // wait for finish
  } finally {
    setImageload(false);
  }
    // props.getFileToView(item.doc_upload_path);
    //  setImageload(false)
  }, [props]);


  const SetShowDashboarditemList = (showDashboarditemList) => {
    setShowDashboarditemList(showDashboarditemList);
  }

  //setState for showGrievanceitem
  const SetShowGrievanceitem = (showGrievanceitem) => {
    setShowGrievanceitem({ showGrievanceitem: showGrievanceitem });
  }

  //setState for comments
  const SetComments = (comments) => {
    setComments(comments);
  }
  //on click event of dashboard item
  const dashboardItemClick = (itemName) => {
    var itemLength = 0;
    switch (itemName) {
      case global.stringsToRender.closed:
        itemLength = closedList.length;
        setDashboardData(closedList)
        break;
      case global.stringsToRender.registered_scrutiny:
        itemLength = registersAndSentList.length;
        setDashboardData(registersAndSentList)
        break;
      case global.stringsToRender.in_progress:
        itemLength = inProgressList.length;
        setDashboardData(inProgressList)
        break;
      case global.stringsToRender.resolved:
        itemLength = resolvedList.length;
        setDashboardData(resolvedList)
        break;
    }
    if (itemLength !== 0) {
      setShowDashboarditemList(true);
    }
  }

  // on click event of Grievance List Item
  const onGrievanceListItemSelected = (item) => {
    setShowGrievanceitem(true);
    props.getGrievanceDocList(item.grievance_id)
    setSelectedGrievance(item)
    setDownloadedDocName('')
  }

  // on click event for cancel button of Grievance Item
  const cancelClicked = () => {
    setShowGrievanceitem(false);
  }

  const updateHandler = () => {
    forceUpdate();
  }

  return (
    <DashboardPresentation
      imageload={imageload}
      setImageload={setImageload}
      navigation={props.navigation}
      updateHandler={updateHandler}
      RegisteredcitizenInfo={props.RegisteredcitizenInfo}
      closedList={closedList}
      registersAndSentList={registersAndSentList}
      inProgressList={inProgressList}
      resolvedList={resolvedList}
      dashboardItemClick={dashboardItemClick}
      showDashboarditemList={showDashboarditemList}
      setShowDashboarditemList={SetShowDashboarditemList}
      dashboardData={dashboardData}
      onGrievanceListItemSelected={onGrievanceListItemSelected}
      isGrievanceItemDetailsLoading={props.isGrievanceItemDetailsLoading}
      isGrievanceReasonsLoading={props.isGrievanceReasonsLoading}
      isGrievanceSubmitLoading={props.isGrievanceSubmitLoading}
      selectedReason={selectedReason}
      setSelectedReason={setSelectedReason}
      comments={comments}
      setComments={SetComments}
      setShowGrievanceitem={SetShowGrievanceitem}
      showGrievanceitem={showGrievanceitem}
      selectedGrievance={selectedGrievance}
      // grievanceReasonsListItem={grievanceReasonsListItem}
      showChangeStatusView={showChangeStatusView}
      setShowChangeStatusView={setShowChangeStatusView}
      isCloseNotAllowed={isCloseNotAllowed}
      // changeStatusClicked={changeStatusClicked}
      // closeGrievanceClicked={closeGrievanceClicked}
      cancelClicked={cancelClicked}
      grievanceDocListData={props.grievanceDocListData}
      onFileViewClicked={onFileViewClicked}></DashboardPresentation>
  );
};

// mapStateToProps and mapDispatchToProps are same as in class component
const mapStateToProps = (state) => {
  return {
    userLoginModel: state.login.userLoginModel,
    grievanceListData: state.grievanceList.grievanceListData,
    isGrievancesLoadSuccess: state.grievanceList.isGrievancesLoadSuccess,
    isGrievanceItemDetailsLoading: state.grievanceList.isGrievanceItemDetailsLoading,
    grievanceListLoadError: state.grievanceList.grievanceListLoadError,
    grievanceItemLoadError: state.grievanceList.grievanceItemLoadError,
    isGrievanceReasonsLoading: state.grievanceList.isGrievanceReasonsLoading,
    isGrievanceSubmitLoading: state.grievanceList.isGrievanceSubmitLoading,
    isGrievancesItemSuccess: state.grievanceList.isGrievancesItemSuccess,
    isGrievancesSubmitSuccess: state.grievanceList.isGrievancesSubmitSuccess,
    changeToInprocessSuccess: state.grievanceList.changeToInprocessSuccess,
    grievanceReasonsList: state.grievanceList.grievanceReasonsList,
    grievanceItemDetailsList: state.grievanceList.grievanceItemDetailsList,
    RegisteredcitizenInfo: state.registeredCitizenInfo.RegisteredcitizenInfo,
    grievanceDocListData: state.grievanceList.grievanceDocListData,
    isGrievanceDocListLoading: state.grievanceList.isGrievanceDocListLoading,
    isGrievancesDocLoadSuccess: state.grievanceList.isGrievancesDocLoadSuccess,
    grievanceDocListLoadError: state.grievanceList.grievanceDocListLoadError,
    grievanceFileData: state.grievanceList.grievanceFileData,
    isgrievanceFileLoading: state.grievanceList.isgrievanceFileLoading,
    isgrievanceFileLoadSuccess: state.grievanceList.isgrievanceFileLoadSuccess,
    grievanceFileLoadError: state.grievanceList.grievanceFileLoadError,

  }
}

//map dispatch calls from actions
const mapDispatchToProps = (dispatch) => {
  return {
    registeredCitizenInfo: (registrationId) => dispatch(RegisteredCitizenInfoAction.registeredCitizenInfo(registrationId)),
    getGrievanceList: (registrationId) => dispatch(GrievanceListAction.getGrievanceList(registrationId)),
    setGrievancesLoadSuccess: () => dispatch(GrievanceListAction.setGrievancesLoadSuccess()),
    setGrievancesSubmitSuccess: () => dispatch(GrievanceListAction.setGrievancesSubmitSuccess()),
    setGrievanceListLoadError: () => dispatch(GrievanceListAction.setGrievanceListLoadError()),
    getGrievanceDocList: (grievanceId) => dispatch(GrievanceListAction.getGrievanceDocList(grievanceId)),
    setGrievancesDocLoadSuccess: () => dispatch(GrievanceListAction.setGrievancesDocLoadSuccess()),
    setGrievanceDocListLoadError: () => dispatch(GrievanceListAction.setGrievanceDocListLoadError()),
    getFileToView: (filePath) => dispatch(GrievanceListAction.getFileToView(filePath)),
    setisgrievanceFileLoadSuccess: () => dispatch(GrievanceListAction.setisgrievanceFileLoadSuccess()),
    setgrievanceFileLoadError: () => dispatch(GrievanceListAction.setgrievanceFileLoadError()),
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(DashboardContainer);


