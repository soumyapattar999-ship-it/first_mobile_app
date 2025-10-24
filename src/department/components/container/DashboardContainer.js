//dependencies dept
import React,{useState,useEffect,useCallback} from 'react';
import { BackHandler, Alert, LogBox } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Picker} from '@react-native-picker/picker';
import { connect } from 'react-redux';

//packages within the application
import strings from '../../res/strings';
import {STORED_USER_DATA, HARDWARE_BACK_PRESS} from '../../constants/Constants';
import * as DeptGrievanceListAction from '../../../actions/DeptGrievanceListAction';
import DashboardPresentation from '../presentational/DashboardPresentation.js';
import * as GrievanceListAction from '../../../actions/GrievanceListAction';
import FileDownload from '../../../util/FileDownload.js';
import { useNavigation } from '@react-navigation/native';
// import strings from './res/strings';
global.stringsToRender = strings;


const DashboardContainer=(props)=>{
  const [ imageload, setImageload] = useState(null);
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
  const [selectedCloseType, setSelectedCloseType] = useState('');
  const [selectedCloseTypeId, setSelectedCloseTypeId] = useState(0);
  const [downloadedDocName, setDownloadedDocName] = useState('');
  const [isCloseNotAllowed, setIsCloseNotAllowed] = useState(false);
  const [showDashboardItemList, setShowDashboardItemList] = useState(false); 
  const [ShowGrievanceItem, setShowGrievanceItem] =useState(false)
  
  const [userData, setUserData] = useState({ post_id: '' });
  
  const navigation = useNavigation();

    // Equivalent of componentDidMount
    useEffect(() => {
      LogBox.ignoreLogs([
        'VirtualizedLists should never be nested inside plain ScrollViews with the same orientation - use another VirtualizedList-backed container instead.',
        'VirtualizedList: missing keys for items, make sure to specify a key or id property on each item or provide a custom keyExtractor.',
      ]);
  
      const unsubscribe = navigation.addListener('focus', () => {
        resetState();
        getStoredUserData();
      });
  
      const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackButton);
  
      return () => {
        // Cleanup equivalent to componentWillUnmount
        unsubscribe();
        backHandler.remove()
      };
    }, []); // Empty dependency array to run once on mount
  
    const resetState = useCallback(() => {
      setUserData([]);
      setClosedList([]);
      setRegistersAndSentList([]);
      setInProgressList([]);
      setResolvedList([]);
      setDashboardData([]);
      setShowDashboardItemList(false);
      setShowGrievanceItem(false);
      setShowChangeStatusView(false);
      setSelectedGrievance([]);
      setSelectedReason('');
      setSelectedReasonId('');
      setComments('');
      setSelectedCloseType('');
      setSelectedCloseTypeId(0);
      setDownloadedDocName('');
    }, []);
  
    // useEffect(() => {
      const getStoredUserData = async () => {
        try {
          const storedData = await AsyncStorage.getItem(STORED_USER_DATA);
          const userData = storedData ? JSON.parse(storedData) : null;
      
          if (userData && userData.post_id) {
            setUserData(userData);
            let fields={
              postId : userData.post_id,
            }
            props.getGrievanceList(fields);
          

          } else {
            navigation.navigate('UserLoginContainer');
          }
        } catch (e) {
          navigation.navigate('UserLoginContainer');
        }
      };
      
    // }, [props, navigation]);

    const handleBackButton = useCallback(() => {
      Alert.alert('', 'Are you sure you want to exit?', [
        { text: 'Cancel', onPress: () => null },
        { text: 'Yes', onPress: () => BackHandler.exitApp() },
      ]);
      return true;
    }, []);

    useEffect(() => {
      // Check if list of grievances loaded successfully
      if (props.isGrievancesLoadSuccess) {
        sortGrievancesList();
        props.setGrievancesLoadSuccess();
      } else if (!props.isGrievancesLoadSuccess && props.grievanceListLoadError !== '') {
        props.setGrievanceListLoadError();
        Alert.alert(props.global.something_went_wrong);
      }
  
      // Check if view grievance loaded successfully
      if (props.isGrievancesItemSuccess) {
        props.setGrievancesItemLoadSuccess();
        setSelectedGrievance(props.grievanceItemDetailsList);
        handleSrutinyToInProcess(props.grievanceItemDetailsList);
      } else if (!props.isGrievancesItemSuccess && props.grievanceItemLoadError !== '') {
        Alert.alert(props.global.something_went_wrong);
      }
  
      // Check if view grievance closed successfully
      if (props.isGrievancesSubmitSuccess) {
        props.setGrievancesSubmitSuccess();
        setClosedList([]);
        setRegistersAndSentList([]);
        setInProgressList([]);
        setResolvedList([]);
        setSelectedReasonId('');
        setSelectedReason('');
        setSelectedCloseType('');
        setSelectedCloseTypeId(0);
        props.getGrievanceList(userData.post_id);
        setShowDashboardItemList(false);
      }
  
      // Check if status has been changed from 'Registered and sent for scrutiny' to 'in process'
      if (props.changeToInprocessSuccess) {
        props.setChangeToInprocessSuccess();
        props.getGrievanceList(userData.post_id);
        setClosedList([]);
        setRegistersAndSentList([]);
        setInProgressList([]);
        setResolvedList([]);
        setShowDashboardItemList(false);
      }
  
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
      props.isGrievancesItemSuccess,
      props.grievanceItemLoadError,
      props.isGrievancesSubmitSuccess,
      props.changeToInprocessSuccess,
      props.isgrievanceFileLoadSuccess,
      props.grievanceFileLoadError,
      props.grievanceFileData,
      props.strings,
      props.getGrievanceList,
      userData.post_id,
      downloadedDocName,
    ]);

    useEffect(() => {
      const unsubscribe = () => {
      };
  
      const handleBackButton = () => {
      };
     const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackButton);
      return () => {
        unsubscribe();
        backHandler.remove()
      };
    }, []); 

    const sortGrievancesList = () => {
      for (let grievanceData of props.grievanceListData) {
           if (grievanceData.is_editable != true) {
              
            switch (grievanceData.grievance_status_id) {
          case 1:
            setRegistersAndSentList((prevList) => [...prevList, grievanceData]);
            break;
          case 2:
            setInProgressList((prevList) => [...prevList, grievanceData]);
            break;
          case 3:
            setClosedList((prevList) => [...prevList, grievanceData]);
            break;
          case 4:
            setResolvedList((prevList) => [...prevList, grievanceData]);
            break;
        }

            }
      }
    };
  
   const grievanceReasonsListItem = () =>{
      return( props.grievanceReasonsList.map( (item, key) => {
        return(
          <Picker.Item label={item.closure_reason_desc} key={item.closure_reason_id} value={item.closure_reason_desc}  />)} ));
     }
  
    const handleSrutinyToInProcess = (selectedGrievance) =>{
       if (selectedGrievance.grievance_status_id ==1) { // grievance_status_id 1 is for Registered and sent for scrutiny
         let grievanceIdValues = {
           "grievance_id":selectedGrievance.grievance_id
         }
        props.changeToInprocess(grievanceIdValues);
       }
     }

     //setState for userId
  const SetSelectedCloseType = (selectedCloseType, id) =>{
     setSelectedCloseType(selectedCloseType)
     setSelectedCloseTypeId(selectedCloseType)
   }

  //setState for showChangeStatusView
 const SetShowChangeStatusView = (showChangeStatusView) =>{
   setShowChangeStatusView(showChangeStatusView);
  }

  //setState for showDashboarditemList
  const SetShowDashboarditemList = (showDashboarditemList) =>{
   setShowDashboarditemList(showDashboarditemList);
  }

  //setState for showGrievanceitem
  const SetShowGrievanceitem = (showGrievanceitem) =>{
   setShowGrievanceitem(showGrievanceitem);
  }

  //setState for comments
  const SetComments = (comments) =>{
  setComments(comments);
  }

//setState for selectedReason
const SetSelectedReason = (selectedReason, itemPosition) =>{
  if(itemPosition!=0){
    setSelectedReasonId(props.grievanceReasonsList[itemPosition-1].closure_reason_id);
    setSelectedReason(selectedReason);
  }else {
    setSelectedReasonId('');
    setSelectedReason('');
  }
 }

 //on click event of dashboard item
 const dashboardItemClick = (itemName) => {
   var itemLength = 0;
   
   switch (itemName) {
     case 'Closed':
       itemLength = closedList.length;
       setDashboardData(closedList);
       break;
     case 'Registered and sent for scrutiny':
       itemLength = registersAndSentList.length;
       setDashboardData(registersAndSentList);
       break;
     case 'In Progress':
       itemLength = inProgressList.length;
       setDashboardData(inProgressList);
       break;
     case 'Resolved':
       itemLength = resolvedList.length;
       setDashboardData(resolvedList);
       break;
     default:
       console.log("Unknown item clicked");
       break;
   }
 
   // Log if the item length is non-zero
   if (itemLength !== 0) {
     setShowDashboarditemList(true);
   } else {
     console.log("No items in the selected list");
   }
 }

  // on click event of Grievance List Item
 const onGrievanceListItemSelected = (item) => {
  //   if (item.is_editable !== true) {
  //   Alert.alert("This grievance cannot be edited");
  //   return;
  // }
    props.getGrievanceItemDetails(item.grievance_id)
    if (item.grievance_status_id === 11 || item.grievance_status_id === 5 ) {
      setIsCloseNotAllowed(true)
    }else {
      setIsCloseNotAllowed(false)
    }
    props.getGrievanceDocList(item.grievance_id)
    setShowGrievanceitem(true);
    setSelectedGrievance(item)
    setDownloadedDocName('');
  }

  // on click event for cancel button of Grievance Item
  const cancelClicked = () => {
    if (showChangeStatusView === true) {
      setSelectedReasonId('');
      setSelectedReason('');
    }
    setShowGrievanceitem(false);
    setShowChangeStatusView(false);
  }

  //on click event of close grievance button in change grievance item modal
 const changeStatusClicked = () => {
    props.getGrievanceCloseReasons(selectedGrievance.grievance_category_id);
    setShowGrievanceitem(false);
    setShowChangeStatusView(true);
  }

  //on click event of Submit button in change status modal
 const closeGrievanceClicked = () => {
    if (selectedReasonId !== '') {
      let closeRequestValues= {
        "grievance_id": selectedGrievance.grievance_id,
        "description":comments,
        "closure_reason_id":selectedReasonId,
        "created_by":selectedGrievance.post_id,
        "closure_type":true
      }
      props.submitGrievanceCloseRequest(closeRequestValues)
      setShowGrievanceitem(false);
      setShowChangeStatusView(false);
    }else {
      alert('Please select close reason');
    }

  }

const onFileViewClicked = useCallback((item) => {

    setDownloadedDocName(item.doc_name);
    setImageload(true)
    props.getFileToView(item.doc_upload_path);
  }, [props])

  return(
    <DashboardPresentation
    imageload={imageload}
    userData={userData}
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
    setSelectedReason={SetSelectedReason}
    comments={comments}
    setComments={SetComments}
    selectedCloseType={selectedCloseType}
    setSelectedCloseType={SetSelectedCloseType}
    setShowGrievanceitem={SetShowGrievanceitem}
    showGrievanceitem={showGrievanceitem}
    selectedGrievance={selectedGrievance}
    grievanceReasonsListItem={grievanceReasonsListItem}
    showChangeStatusView={showChangeStatusView}
    setShowChangeStatusView={SetShowChangeStatusView}
    isCloseNotAllowed={isCloseNotAllowed}
    changeStatusClicked={changeStatusClicked}
    closeGrievanceClicked={closeGrievanceClicked}
    cancelClicked={cancelClicked}
    grievanceDocListData={props.grievanceDocListData}
    onFileViewClicked={onFileViewClicked}
  />
  )
}
//map state in reducers
const mapStateToProps=(state)=> {
  return {
    userLoginModel:state.deptLogin.userLoginModel,
    grievanceListData:state.deptGrievanceList.grievanceListData,
    isGrievancesLoadSuccess:state.deptGrievanceList.isGrievancesLoadSuccess,
    isGrievanceItemDetailsLoading:state.deptGrievanceList.isGrievanceItemDetailsLoading,
    grievanceListLoadError:state.deptGrievanceList.grievanceListLoadError,
    grievanceItemLoadError:state.deptGrievanceList.grievanceItemLoadError,
    isGrievanceReasonsLoading:state.deptGrievanceList.isGrievanceReasonsLoading,
    isGrievanceSubmitLoading:state.deptGrievanceList.isGrievanceSubmitLoading,
    isGrievancesItemSuccess:state.deptGrievanceList.isGrievancesItemSuccess,
    isGrievancesSubmitSuccess:state.deptGrievanceList.isGrievancesSubmitSuccess,
    changeToInprocessSuccess:state.deptGrievanceList.changeToInprocessSuccess,
    grievanceReasonsList:state.deptGrievanceList.grievanceReasonsList,
    grievanceItemDetailsList:state.deptGrievanceList.grievanceItemDetailsList,
    grievanceDocListData:state.grievanceList.grievanceDocListData,
    isGrievanceDocListLoading:state.grievanceList.isGrievanceDocListLoading,
    isGrievancesDocLoadSuccess:state.grievanceList.isGrievancesDocLoadSuccess,
    grievanceDocListLoadError:state.grievanceList.grievanceDocListLoadError,
    grievanceFileData:state.grievanceList.grievanceFileData,
    isgrievanceFileLoading:state.grievanceList.isgrievanceFileLoading,
    isgrievanceFileLoadSuccess:state.grievanceList.isgrievanceFileLoadSuccess,
    grievanceFileLoadError:state.grievanceList.grievanceFileLoadError,
  }
}

//map dispatch calls from actions
const mapDispatchToProps=(dispatch)=> {
  return {
    getGrievanceList: (fields) => dispatch(DeptGrievanceListAction.getGrievanceList(fields)),
    setGrievancesLoadSuccess: () => dispatch(DeptGrievanceListAction.setGrievancesLoadSuccess()),
    getGrievanceCloseReasons:(category_grievance_id) => dispatch(DeptGrievanceListAction.getGrievanceCloseReasons(category_grievance_id)),
    getGrievanceItemDetails:(grievanceId) => dispatch(DeptGrievanceListAction.getGrievanceItemDetails(grievanceId)),
    changeToInprocess:(grievanceIdValues) => dispatch(DeptGrievanceListAction.changeToInprocess(grievanceIdValues)),
    setGrievancesItemLoadSuccess: () => dispatch(DeptGrievanceListAction.setGrievancesItemLoadSuccess()),
    setGrievancesSubmitSuccess:() =>dispatch(DeptGrievanceListAction.setGrievancesSubmitSuccess()),
    setChangeToInprocessSuccess:() =>dispatch(DeptGrievanceListAction.setChangeToInprocessSuccess()),
    submitGrievanceCloseRequest:(closeRequestValues) => dispatch(DeptGrievanceListAction.submitGrievanceCloseRequest(closeRequestValues)),
    setGrievanceListLoadError: () => dispatch(DeptGrievanceListAction.setGrievanceListLoadError()),
    getGrievanceDocList:(grievanceId) =>dispatch(GrievanceListAction.getGrievanceDocList(grievanceId)),
    setGrievancesDocLoadSuccess:() =>dispatch(GrievanceListAction.setGrievancesDocLoadSuccess()),
    setGrievanceDocListLoadError:() =>dispatch(GrievanceListAction.setGrievanceDocListLoadError()),
    getFileToView:(filePath) =>dispatch(GrievanceListAction.getFileToView(filePath)),
    setisgrievanceFileLoadSuccess:() =>dispatch(GrievanceListAction.setisgrievanceFileLoadSuccess()),
    setgrievanceFileLoadError:() =>dispatch(GrievanceListAction.setgrievanceFileLoadError()),
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(DashboardContainer);
