//dependencies
import React, { useState, useEffect, useCallback } from 'react';
import { Alert, BackHandler } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'
import { connect } from 'react-redux'

//packages within the application
import { HARDWARE_BACK_PRESS, STORED_REGISTER_ID } from '../../constants/Constants';
import * as RegisteredCitizenInfoAction from '../../actions/RegisteredCitizenInfoAction';
import * as GrievanceListAction from '../../actions/GrievanceListAction';
import GrievanceListPresentation from '../presentational/GrievanceListPresentation.js';
import * as GrievanceSubmitAction from '../../actions/GrievanceSubmitAction';
import FileDownload from '../../util/FileDownload.js';

const GrievanceList = (props) => {
  const [imageload, setImageload] = useState(null)
  const [registerID, setRegisterID] = useState('');
  const [showGrievanceitem, setShowGrievanceitem] = useState(false);
  const [showFileUploadChooseModal, setShowFileUploadChooseModal] = useState(false);
  const [selectedGrievance, setSelectedGrievance] = useState([]);
  const [emptyText, setEmptyText] = useState('');
  const [selectedFile, setSelectedFile] = useState('');
  const [setSelectedFileName, setFileName] = useState('');
  const [selectedFileInfo, setSelectedFileInfo] = useState([]);
  const [fileType, setFileType] = useState('one');
  const [fileTypeCheck, setFileTypeCheck] = useState('');
  const [setSelectedFileUri, setFileUri] = useState('');
  const [downloadedDocName, setDownloadedDocName] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const getRegisterID = useCallback(async () => {
    try {
      const storedRegisterID = await AsyncStorage.getItem(STORED_REGISTER_ID);
      if (storedRegisterID !== null) {
        setRegisterID(storedRegisterID);
        props.registeredCitizenInfo(storedRegisterID);
        props.getGrievanceList(storedRegisterID);
      } else if (props.userLoginModel.RegisterID !== undefined) {
        props.registeredCitizenInfo(props.userLoginModel.RegisterID);
        props.getGrievanceList(props.userLoginModel.RegisterID);
      } else {
        props.navigation.navigate('LoginPage');
      }
    } catch (e) {
      props.navigation.navigate('LoginPage');
    }
  }, [props]);

  const handleBackButton = useCallback(() => {
    props.navigation.toggleDrawer();
    return true;
  }, [props.navigation]);

  const updateHandler = useCallback(() => {
    forceUpdate();
  }, []);

  const cancelClicked = useCallback(() => {
    setShowGrievanceitem(false);
    setShowFileUploadChooseModal(false);
  }, []);

  const onGrievanceListItemSelected = useCallback((item) => {

    props.getGrievanceDocList(item.grievance_id);
    setShowGrievanceitem(true);
    setSelectedGrievance(item);
    setDownloadedDocName('');
  }, [props]);

  const uploadDocumentClicked = useCallback((item) => {
    setSelectedFileInfo([]);
    setShowFileUploadChooseModal(true);
    setSelectedGrievance(item);
  }, []);

  const uploadFileClicked = useCallback(() => {
    if (selectedFileInfo && selectedFileInfo.length) {
      setIsUploading(true);
      const uploadFilesValues = {
        grievance_id: selectedGrievance.grievance_id,
        citizen_registration_id: registerID,
        fileDeatils: selectedFileInfo,
      };
      props.uploadFileToGrievance(uploadFilesValues);
    }
  }, [selectedFileInfo, selectedGrievance, registerID, props]);
  
  const onFileViewClicked = useCallback((item) => {
    setDownloadedDocName(item.doc_name);
    setImageload(true)
    props.getFileToView(item.doc_upload_path);
  }, [props]);



  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      setRegisterID('');
      setShowGrievanceitem(false);
      setShowFileUploadChooseModal(false);
      setSelectedGrievance([]);
      setEmptyText('');
      setDownloadedDocName('');
      setFileUri('');
      getRegisterID();
    });

      const backHandler = BackHandler.addEventListener(HARDWARE_BACK_PRESS, handleBackButton);
    return () => {
      unsubscribe();
      backHandler.remove()
    };
  }, [props.navigation, handleBackButton, getRegisterID]);

  useEffect(() => {
    if (props.isGrievancesLoadSuccess) {
      if (props.grievanceListData && !props.grievanceListData.length) {
        setEmptyText(global.stringsToRender.no_grievances);
      } else {
        setEmptyText('');
      }
      props.setGrievancesLoadSuccess();
    } else if (!props.isGrievancesLoadSuccess && props.grievanceListLoadError !== '') {
      props.setGrievancesLoadSuccess();
      props.setGrievanceListLoadError();
      Alert.alert(global.stringsToRender.something_went_wrong);
    }

    if (props.isFileUploadSuccess) {
      console.log("props.isFileUploadSuccess",props.fileUploadResponse)
      setIsUploading(false)
      setShowFileUploadChooseModal(false);
      setSelectedFile('');
      setFileName('');
      setSelectedFileInfo([]);
      setFileType('one');
      setFileTypeCheck('');
      setFileUri('');
      props.setisFileUploadSuccess();
      Alert.alert(props.fileUploadResponse);
    } else if (!props.isFileUploadSuccess && props.fileUploadError !== '') {
      setShowFileUploadChooseModal(false);
      setIsUploading(false)
      setSelectedFile('');
      setFileName('');
      setSelectedFileInfo([]);
      setFileType('one');
      setFileTypeCheck('');
      setFileUri('');
      Alert.alert('Document was not uploaded. Please try again');
      props.setisFileUploadSuccess();
      props.setfileUploadError();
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
  }, [props, downloadedDocName]);

  return (
    <GrievanceListPresentation
      imageload={imageload}
      navigation={props.navigation}
      updateHnadler={updateHandler}
      emptyText={emptyText}
      isGrievanceListLoading={props.isGrievanceListLoading}
      grievanceListData={props.grievanceListData}
      setShowGrievanceitem={setShowGrievanceitem}
      selectedGrievance={selectedGrievance}
      showGrievanceitem={showGrievanceitem}
      setshowFileUploadChooseModal={setShowFileUploadChooseModal}
      showFileUploadChooseModal={showFileUploadChooseModal}
      isGrievanceItemDetailsLoading={props.isGrievanceItemDetailsLoading}
      onGrievanceListItemSelected={onGrievanceListItemSelected}
      uploadDocumentClicked={uploadDocumentClicked}
      cancelClicked={cancelClicked}
      selectedFile={selectedFile}
      selectedFileInfo={selectedFileInfo}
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
      setSelectedFileName={setFileName}
      setSelectedFileUri={setFileUri}
      setSelectedFile={setSelectedFile}
      uploadFileClicked={uploadFileClicked}
      fileType={fileType}
      setFileType={setFileType}
      fileTypeCheck={fileTypeCheck}
      setFileTypeCheck={setFileTypeCheck}
      grievanceDocListData={props.grievanceDocListData}
      onFileViewClicked={onFileViewClicked}
      isFileUploading={props.isFileUploading}
      isUploading={isUploading}
    />
  );
};


//map state in reducers
const mapStateToProps = (state) => {
  return {
    userLoginModel: state.login.userLoginModel,
    grievanceListData: state.grievanceList.grievanceListData,
    isGrievanceListLoading: state.grievanceList.isGrievanceListLoading,
    isGrievancesLoadSuccess: state.grievanceList.isGrievancesLoadSuccess,
    grievanceListLoadError: state.grievanceList.grievanceListLoadError,
    RegisteredcitizenInfo: state.registeredCitizenInfo.RegisteredcitizenInfo,
    isFileUploading: state.grievanceSubmit.isFileUploading,
    isFileUploadSuccess: state.grievanceSubmit.isFileUploadSuccess,
    fileUploadResponse: state.grievanceSubmit.fileUploadResponse,
    fileUploadError: state.grievanceSubmit.fileUploadError,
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
    setGrievanceListLoadError: () => dispatch(GrievanceListAction.setGrievanceListLoadError()),
    uploadFileToGrievance: (uploadFilesValues) => dispatch(GrievanceSubmitAction.uploadFileToGrievance(uploadFilesValues)),
    setisFileUploadSuccess: () => dispatch(GrievanceSubmitAction.setisFileUploadSuccess()),
    setfileUploadError: () => dispatch(GrievanceSubmitAction.setfileUploadError()),
    getGrievanceDocList: (grievanceId) => dispatch(GrievanceListAction.getGrievanceDocList(grievanceId)),
    setGrievancesDocLoadSuccess: () => dispatch(GrievanceListAction.setGrievancesDocLoadSuccess()),
    setGrievanceDocListLoadError: () => dispatch(GrievanceListAction.setGrievanceDocListLoadError()),
    getFileToView: (filePath) => dispatch(GrievanceListAction.getFileToView(filePath)),
    setisgrievanceFileLoadSuccess: () => dispatch(GrievanceListAction.setisgrievanceFileLoadSuccess()),
    setgrievanceFileLoadError: () => dispatch(GrievanceListAction.setgrievanceFileLoadError()),
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(GrievanceList);

