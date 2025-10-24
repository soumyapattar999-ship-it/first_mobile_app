import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Alert, BackHandler } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useDispatch, useSelector } from 'react-redux';
import GrievanceListPresentation from '../presentational/GrievanceListPresentation';
import * as GrievanceListAction from '../../actions/GrievanceListAction';
import { connect } from 'react-redux'

const GrievanceListContainer = ({ navigation }) => {
  const [showGrievanceItem, setShowGrievanceItem] = useState(false);
  const [showChangeStatusView, setShowChangeStatusView] = useState(false);
  const [selectedGrievance, setSelectedGrievance] = useState({});
  const [isCloseNotAllowed, setIsCloseNotAllowed] = useState(false);
  const [selectedReasonId, setSelectedReasonId] = useState('');
  const [selectedReason, setSelectedReason] = useState('')
  const [comments, setComments] = useState('');
  const [timer, setTimer] = useState(30);
  const [loginTimer, setLoginTimer] = useState(10);
  const [showMultiRecord, setShowMultiRecord] = useState(false);
  const [showReCitizenRegister, setShowReCitizenRegister] = useState(false);

  const dispatch = useDispatch();
  const intervalRef = useRef();
  const timerIntervalRef = useRef();
  const resendOtpTimeoutRef = useRef();

  // Redux state
  const {
    isGrievancesItemSuccess,
    grievanceItemDetailsList,
    grievanceReasonsList,
    isGrievancesSubmitSuccess,
    grievanceItemLoadError,
    isGrievanceListLoading,
    isGrievanceItemDetailsLoading,
    isGrievanceReasonsLoading,
    isGrievanceSubmitLoading,
  } = useSelector((state) => state.grievanceList || {});

  const resetState = () => {
    setShowGrievanceItem(false);
    setShowChangeStatusView(false);
    setSelectedGrievance({});
    setIsCloseNotAllowed(false);
    setSelectedReason('');
    setSelectedReasonId('');
    setComments('');
    setTimer(30);
    setLoginTimer(10);
    setShowMultiRecord(false);
    setShowReCitizenRegister(false);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      resetState();
    });

    // BackHandler?.addEventListener('hardwareBackPress', handleBackButton);
    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackButton);

    return () => {
      unsubscribe();
      clearTimers();
      backHandler.remove()
    };
  }, [navigation]);

  const handleBackButton = () => {
    Alert.alert('', 'Are you sure you want to exit?', [
      { text: 'Cancel', onPress: () => null },
      { text: 'Yes', onPress: () => BackHandler.exitApp() },
    ]);
    return true;
  };

  const clearTimers = () => {
    clearInterval(intervalRef.current);
    clearInterval(timerIntervalRef.current);
    clearTimeout(resendOtpTimeoutRef.current);
  };

  useEffect(() => {
    if (isGrievancesItemSuccess) {
      dispatch(GrievanceListAction.setGrievancesItemLoadSuccess());
      setSelectedGrievance(grievanceItemDetailsList);
    } else if (!isGrievancesItemSuccess && grievanceItemLoadError !== '') {
      Alert.alert('Something went wrong');
    }

    if (isGrievancesSubmitSuccess) {
      dispatch(GrievanceListAction.setGrievancesSubmitSuccess());
    }
  }, [isGrievancesItemSuccess, grievanceItemDetailsList, grievanceItemLoadError, isGrievancesSubmitSuccess]);

  const onGrievanceListItemSelected = (item) => {
    dispatch(GrievanceListAction.getGrievanceItemDetails(item.grievance_id));
    setIsCloseNotAllowed(item.grievance_status_id === 3); // Close not allowed if grievance status is 3
    setSelectedGrievance(item);
    setShowGrievanceItem(true);
  };

  const cancelClicked = () => {
    setShowGrievanceItem(false);
    setShowChangeStatusView(false);
  };

  const closeGrievanceClicked = () => {
    if (selectedReasonId) {
      const closeRequestValues = {
        grievance_id: selectedGrievance.grievance_id,
        description: comments,
        closure_reason_id: selectedReasonId,
        created_by: selectedGrievance.post_id,
      };
      // dispatch(GrievanceListAction.submitGrievanceCloseRequest(closeRequestValues));
      setShowGrievanceItem(false);
      setShowChangeStatusView(false);
    } else {
      Alert.alert('Please select a close reason');
    }
  };

  const changeStatusClicked = () => {
    dispatch(GrievanceListAction.getGrievanceCloseReasons(selectedGrievance.grievance_category_id));
    setShowGrievanceItem(false);
    setShowChangeStatusView(true);
  };

  const SetSelectedReason = (selectedReason, itemPosition) => {
    if (itemPosition !== 0) {
      setSelectedReasonId(grievanceReasonsList[itemPosition - 1].closure_reason_id);
      setSelectedReason(selectedReason);
    } else {
      setSelectedReasonId('');
      setSelectedReason('');
    }
  };

  const grievanceReasonsListItem = () => {
    return grievanceReasonsList.map((item) => (
      <Picker.Item label={item.closure_reason_desc} key={item.closure_reason_id} value={item.closure_reason_desc} />
    ));
  };

  return (
    <GrievanceListPresentation
      isGrievanceListLoading={isGrievanceListLoading}
      grievanceListData={props.grievanceListData}
      isGrievanceItemDetailsLoading={isGrievanceItemDetailsLoading}
      onGrievanceListItemSelected={onGrievanceListItemSelected}
      isGrievanceReasonsLoading={isGrievanceReasonsLoading}
      isGrievanceSubmitLoading={isGrievanceSubmitLoading}
      selectedReason={selectedReason}
      setSelectedReason={SetSelectedReason}
      comments={comments}
      setComments={setComments}
      setShowGrievanceItem={setShowGrievanceItem}
      showGrievanceItem={showGrievanceItem}
      showChangeStatusView={showChangeStatusView}
      setShowChangeStatusView={setShowChangeStatusView}
      selectedGrievance={selectedGrievance}
      grievanceReasonsListItem={grievanceReasonsListItem}
      changeStatusClicked={changeStatusClicked}
      closeGrievanceClicked={closeGrievanceClicked}
      isCloseNotAllowed={isCloseNotAllowed}
      cancelClicked={cancelClicked}
    />
  );
};

//map state in reducers
const mapStateToProps = (state) => {
  return {
    grievanceListData: state.grievanceList.grievanceListData,
    isGrievanceItemDetailsLoading: state.grievanceList.isGrievanceItemDetailsLoading,
    isGrievanceListLoading: state.grievanceList.isGrievanceListLoading,
    isGrievancesItemSuccess: state.grievanceList.isGrievancesItemSuccess,
    isGrievanceReasonsLoading: state.grievanceList.isGrievanceReasonsLoading,
    isGrievanceSubmitLoading: state.grievanceList.isGrievanceSubmitLoading,
    grievanceReasonsList: state.grievanceList.grievanceReasonsList,
    grievanceItemLoadError: state.grievanceList.grievanceItemLoadError,
    isGrievancesSubmitSuccess: state.grievanceList.isGrievancesSubmitSuccess,
    grievanceItemDetailsList: state.grievanceList.grievanceItemDetailsList,
  }
}

//map dispatch calls from actions
const mapDispatchToProps = (dispatch) => {
  return {
    getGrievanceCloseReasons: (category_grievance_id) => dispatch(GrievanceListAction.getGrievanceCloseReasons(category_grievance_id)),
    getGrievanceItemDetails: (grievanceId) => dispatch(GrievanceListAction.getGrievanceItemDetails(grievanceId)),
    setGrievancesItemLoadSuccess: () => dispatch(GrievanceListAction.setGrievancesItemLoadSuccess()),
    setGrievancesSubmitSuccess: () => dispatch(GrievanceListAction.setGrievancesSubmitSuccess()),
    submitGrievanceCloseRequest: (closeRequestValues) => dispatch(GrievanceListAction.submitGrievanceCloseRequest(closeRequestValues)),
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(GrievanceListContainer);