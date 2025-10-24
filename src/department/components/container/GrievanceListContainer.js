//dependencies dept
import  React,{useState,useEffect,useCallback} from 'react';
import { Alert } from 'react-native';
import {Picker} from '@react-native-picker/picker';
import { connect } from 'react-redux'

//packages within the application
import strings from '../../res/strings';
import * as DeptGrievanceListAction from '../../../actions/DeptGrievanceListAction';
import GrievanceListPresentation from '../presentational/GrievanceListPresentation.js';
import * as GrievanceListAction from '../../../actions/GrievanceListAction';
import FileDownload from '../../../util/FileDownload.js';
import { useNavigation } from '@react-navigation/native';

const GrievanceListContainer=(props)=>{
   const [ imageload, setImageload] = useState(null);
  const [showGrievanceitem, setShowGrievanceItem] = useState(false);
  const [showChangeStatusView, setShowChangeStatusView] = useState(false);
  const [selectedGrievance, setSelectedGrievance] = useState([]);
  const [isCloseNotAllowed, setIsCloseNotAllowed] = useState(false);
  const [selectedReason, setSelectedReason] = useState('');
  const [selectedReasonId, setSelectedReasonId] = useState('');
  const [selectedCloseType, setSelectedCloseType] = useState('');
  const [selectedCloseTypeId, setSelectedCloseTypeId] = useState(0);
  const [comments, setComments] = useState('');
  const [downloadedDocName, setDownloadedDocName] = useState('');
   const navigation = useNavigation();

  // useEffect to handle componentDidMount functionality
  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      const { navigate } = props.navigation;
      // Your additional code can go here
    });

    // Cleanup the listener on unmount
    return () => unsubscribe();
  }, [props.navigation]);


  useEffect(() => {
    if (props.isGrievancesItemSuccess) {
      props.setGrievancesItemLoadSuccess();
      setSelectedGrievance(props.grievanceItemDetailsList);
    } else if (!props.isGrievancesItemSuccess && props.grievanceItemLoadError !== '') {
      props.setGrievancesItemLoadSuccess();
      props.setGrievanceItemLoadError();
      Alert.alert(strings.something_went_wrong);
    }

    // Check if grievance submission was successful
    if (props.isGrievancesSubmitSuccess) {
      props.setGrievancesSubmitSuccess();
    }

    // Check if grievance file load was successful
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
    props.isGrievancesItemSuccess,
    props.grievanceItemDetailsList,
    props.grievanceItemLoadError,
    props.isGrievancesSubmitSuccess,
    props.isgrievanceFileLoadSuccess,
    props.grievanceFileData,
    downloadedDocName,
    props.setGrievancesItemLoadSuccess,
    props.setGrievanceItemLoadError,
    props.setGrievancesSubmitSuccess,
    props.setisgrievanceFileLoadSuccess,
    props.setgrievanceFileLoadError,
  ]);

  // useEffect(() => {
  //   // Cleanup when component unmounts
  //   return () => {
  //     unsubscribe();
  //   };
  // }, []);

   //setState for userId
   const SetSelectedCloseType = (selectedCloseType, id) =>{
    setSelectedCloseType(selectedCloseType)
    setSelectedCloseTypeId(selectedCloseType)
  }

  //setState for showGrievanceitem
 const setShowGrievanceitem = (showGrievanceitem) =>{
    setShowGrievanceItem(showGrievanceitem);
  }

  //setState for showChangeStatusView
  const SetShowChangeStatusView = (showChangeStatusView) =>{
    setShowChangeStatusView(showChangeStatusView);
  }

  //setState for comments
  const SetComments = (comments) =>{
    setComments(comments);
  }

 const grievanceReasonsListItem = () =>{
    return( props.grievanceReasonsList.map( (item, key) => {
      return(
        <Picker.Item label={item.closure_reason_desc} key={item.closure_reason_id} value={item.closure_reason_desc}  />)} ));
   }

  // on click event of Grievance List Item
 const onGrievanceListItemSelected = (item) => {
    props.getGrievanceItemDetails(item.grievance_id)
    if (item.grievance_status_id === 11 || item.grievance_status_id === 5) {   //grievance status id 11 is closed status
      setIsCloseNotAllowed(true)
    }else {
      setIsCloseNotAllowed(false)
    }
    props.getGrievanceDocList(item.grievance_id)
    setShowGrievanceitem(true);
    setSelectedGrievance(item)
    setDownloadedDocName('')
  }

  // on click event for cancel button of Grievance Item
  const cancelClicked = () => {
    setShowGrievanceitem(false);
    setShowChangeStatusView(false);
  }

  //on click event of Submit button in change status modal
  const closeGrievanceClicked = () => {
    if (selectedReasonId !== '') {
      var close_type=true;
      if(selectedCloseType === 0){
        close_type=false
      }else if (selectedCloseType === 1) {
        close_type=true
      }
      let closeRequestValues= {
        "grievance_id": selectedGrievance.grievance_id,
        "description":comments,
        "closure_reason_id":selectedReasonId,
        "created_by":selectedGrievance.post_id,
        closure_type:close_type,
      }
      props.submitGrievanceCloseRequest(closeRequestValues)
      setShowGrievanceitem(false);
      setShowChangeStatusView(false);
    }else {
      Alert.alert('Please select close reason');
    }
  }

  //on click event of close grievance button in change grievance item modal
 const changeStatusClicked = () => {
    props.getGrievanceCloseReasons(selectedGrievance.grievance_category_id);
    setShowGrievanceitem(false);
    setShowChangeStatusView(true);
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

  // const onFileViewClicked = (item) =>{
  //   setDownloadedDocName(item.doc_name)
  //   props.getFileToView(item.doc_upload_path)
  // }

    const onFileViewClicked = useCallback((item) => {
  
      setDownloadedDocName(item.doc_name);
      setImageload(true)
      props.getFileToView(item.doc_upload_path);
    }, [props]);
   
  return(
    <GrievanceListPresentation
    imageload={imageload}
    isGrievanceListLoading={props.isGrievanceListLoading}
    grievanceListData={props.grievanceListData}
    isGrievanceItemDetailsLoading={props.isGrievanceItemDetailsLoading}
    onGrievanceListItemSelected={(item)=> onGrievanceListItemSelected(item)}
    isGrievanceReasonsLoading={props.isGrievanceReasonsLoading}
    isGrievanceSubmitLoading={props.isGrievanceSubmitLoading}
    selectedReason={selectedReason}
    setSelectedReason={SetSelectedReason}
    comments={comments}
    setComments={SetComments}
    selectedCloseType={selectedCloseType}
    setSelectedCloseType={(value, itemPosition) => SetSelectedCloseType(value, itemPosition)}
    setShowGrievanceitem={setShowGrievanceitem}
    showGrievanceitem={showGrievanceitem}
    showChangeStatusView={showChangeStatusView}
    setShowChangeStatusView={SetShowChangeStatusView}
    selectedGrievance={selectedGrievance}
    grievanceReasonsListItem={grievanceReasonsListItem}
    changeStatusClicked={changeStatusClicked}
    closeGrievanceClicked={closeGrievanceClicked}
    isCloseNotAllowed={isCloseNotAllowed}
    cancelClicked={cancelClicked}
    grievanceDocListData={props.grievanceDocListData}
    onFileViewClicked={onFileViewClicked}></GrievanceListPresentation>
  )
}
//map state in reducers
const mapStateToProps=(state)=> {
  return {
    grievanceListData:state.deptGrievanceList.grievanceListData,
    isGrievanceItemDetailsLoading:state.deptGrievanceList.isGrievanceItemDetailsLoading,
    isGrievanceListLoading:state.deptGrievanceList.isGrievanceListLoading,
    isGrievancesItemSuccess:state.deptGrievanceList.isGrievancesItemSuccess,
    isGrievanceReasonsLoading:state.deptGrievanceList.isGrievanceReasonsLoading,
    isGrievanceSubmitLoading:state.deptGrievanceList.isGrievanceSubmitLoading,
    grievanceReasonsList:state.deptGrievanceList.grievanceReasonsList,
    grievanceItemLoadError:state.deptGrievanceList.grievanceItemLoadError,
    isGrievancesSubmitSuccess:state.deptGrievanceList.isGrievancesSubmitSuccess,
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
    getGrievanceCloseReasons:(category_grievance_id) => dispatch(DeptGrievanceListAction.getGrievanceCloseReasons(category_grievance_id)),
    getGrievanceItemDetails:(grievanceId) => dispatch(DeptGrievanceListAction.getGrievanceItemDetails(grievanceId)),
    setGrievancesItemLoadSuccess: () => dispatch(DeptGrievanceListAction.setGrievancesItemLoadSuccess()),
    setGrievancesSubmitSuccess:() =>dispatch(DeptGrievanceListAction.setGrievancesSubmitSuccess()),
    setGrievanceItemLoadError:() =>dispatch(DeptGrievanceListAction.setGrievanceItemLoadError()),
    submitGrievanceCloseRequest:(closeRequestValues) => dispatch(DeptGrievanceListAction.submitGrievanceCloseRequest(closeRequestValues)),
    getGrievanceDocList:(grievanceId) =>dispatch(GrievanceListAction.getGrievanceDocList(grievanceId)),
    setGrievancesDocLoadSuccess:() =>dispatch(GrievanceListAction.setGrievancesDocLoadSuccess()),
    setGrievanceDocListLoadError:() =>dispatch(GrievanceListAction.setGrievanceDocListLoadError()),
    getFileToView:(filePath) =>dispatch(GrievanceListAction.getFileToView(filePath)),
    setisgrievanceFileLoadSuccess:() =>dispatch(GrievanceListAction.setisgrievanceFileLoadSuccess()),
    setgrievanceFileLoadError:() =>dispatch(GrievanceListAction.setgrievanceFileLoadError()),

  }
}

export default connect(mapStateToProps, mapDispatchToProps)(GrievanceListContainer);

