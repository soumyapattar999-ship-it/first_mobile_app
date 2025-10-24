//dependencies
import React, { useState, useRef } from 'react';
import { View, Text, Button, FlatList, TouchableOpacity, ActivityIndicator, Dimensions } from 'react-native';

//packages within the application
import { appStyles } from '../../styles/pgrsStyles.js';
import HeaderDrawerView from '../../views/HeaderDrawerView';
import FooterView from '../../views/FooterView';
import GrievanceItemView from '../../views/GrievanceItemView';
import FileUploadChooseModal from '../../views/FileUploadChooseModal';
import Strings from '../../res/Stringindex';

//Grievance Feedback ui
const GrievanceListPresentation = (props) => {
  const width = Dimensions.get("window").width;
  const [next, setNext] = useState(null);
  const [languageUpdated, setLanguageUpdated] = useState(true);
  //Grievance List flatlist item view
  const showGrievanceList = ({ item }) => {
    const grievanceStatusId = item.reg_status_Id;
    const Item = ({ item, onPress, style }) => (
      <View key={item.grievance_id.toString}>
        <View style={appStyles.item}>
          <View style={appStyles.grievanceStatus}>
            <Text style={appStyles.grievanceStatusText}>{global.stringsToRender.grievance_id} : {item.grievance_id}</Text>
          </View>
          {global.stringsToRender === Strings['string_kn'] && item.reg_status_desc_kannada !== null ?
            <Text style={appStyles.modalText}>{global.stringsToRender.status_description} : <Text style={[appStyles.title, { fontWeight: "normal" }]}>{item.reg_status_desc_kannada}</Text></Text> :
            <Text style={appStyles.modalText}>{global.stringsToRender.status_description} : <Text style={[appStyles.title, { fontWeight: "normal" }]}>{item.reg_status_desc}</Text></Text>}
          {global.stringsToRender === Strings['string_kn'] && item.department_kannada_name !== null ?
            <Text style={appStyles.modalText}>{global.stringsToRender.department} : <Text style={[appStyles.title, { fontWeight: "normal" }]}>{item.department_kannada_name}</Text></Text> :
            <Text style={appStyles.modalText}>{global.stringsToRender.department} : <Text style={[appStyles.title, { fontWeight: "normal" }]}>{item.department_name}</Text></Text>}
          <Text style={appStyles.modalText}>{global.stringsToRender.created_date} : <Text style={[appStyles.title, { fontWeight: "normal" }]}>{item.created_date}</Text></Text>
          {grievanceStatusId === 3 || grievanceStatusId === 4 ? <Text></Text> : <React.Fragment>
            <Text style={appStyles.modalText}>{global.stringsToRender.pending_with} : <Text style={[appStyles.title, { fontWeight: "normal" }]}>{item.post_desc}</Text></Text>

          </React.Fragment>}
          <View style={[appStyles.ArrangeRowButtonStyle, { flex: 1, width: '100%' }]}>
            {grievanceStatusId === 3 || grievanceStatusId === 4 ? <Text></Text> : <React.Fragment>
              <TouchableOpacity style={appStyles.uploadFileButtonStyle} onPress={() => {
                props.uploadDocumentClicked(item); // Trigger the callback
              }} >
                <Text style={[appStyles.buttonText, { fontSize: 16 }]}>{global.stringsToRender.upload}</Text>
              </TouchableOpacity>
            </React.Fragment>}
            <TouchableOpacity style={appStyles.viewButtonStyle} onPress={() => props.onGrievanceListItemSelected(item)} >
              <Text style={[appStyles.buttonText, { fontSize: 16 }]}>{global.stringsToRender.view}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
    return (

      <>
        <Item
          item={item}
          onPress={() => props.onGrievanceListItemSelected(item)}
        />
      </>
    );
  };

  const updateHandler = () => {
    setLanguageUpdated(!languageUpdated);
  };

  return (
    <View style={[appStyles.container]}>
      <HeaderDrawerView
        navigation={props.navigation}
        updateHandler={updateHandler}></HeaderDrawerView>
      <View style={appStyles.layoutSubHeader} >
        <Text style={appStyles.subTextStyle}>{global.stringsToRender.my_grievance}</Text>
      </View>
      <GrievanceItemView
        showGrievanceitem={props.showGrievanceitem}
        setShowGrievanceitem={props.setShowGrievanceitem}
        isGrievanceItemDetailsLoading={props.isGrievanceItemDetailsLoading}
        selectedGrievance={props.selectedGrievance}
        cancelClicked={props.cancelClicked}
        grievanceDocListData={props.grievanceDocListData}
        onFileViewClicked={props.onFileViewClicked}
        imageload={props.imageload}
      >
      </GrievanceItemView>
      <FileUploadChooseModal
        showFileUploadChooseModal={props.showFileUploadChooseModal}
        setshowFileUploadChooseModal={props.setshowFileUploadChooseModal}
        isGrievanceItemDetailsLoading={props.isGrievanceItemDetailsLoading}
        selectedGrievance={props.selectedGrievance}
        cancelClicked={props.cancelClicked}
        selectedFile={props.selectedFile}
        selectedFileInfo={props.selectedFileInfo}
        setSelectedFileInfoToEmpty={props.setSelectedFileInfoToEmpty}
        setSelectedFileInfo={props.setSelectedFileInfo}
        setSelectedFileName={props.setSelectedFileName}
        setSelectedFile={props.setSelectedFile} fileType={props.fileType}
        setFileType={props.setFileType} fileTypeCheck={props.fileTypeCheck}
        setFileTypeCheck={props.setFileTypeCheck}
        uploadFileClicked={props.uploadFileClicked}
        setSelectedFileUri={props.setSelectedFileUri}
        setConditions={true}
        setConditions1={false}
        grievanceStatusId={props.grievanceStatusId}
        setNext={setNext}
        // setIsUploading={props.setIsUploading}
        isUploading={props.isUploading}
        isFileUploading={props.isFileUploading}
      >
      </FileUploadChooseModal>

      {props.isGrievanceListLoading ?
        <ActivityIndicator
          color="blue"
          animating={true}
          size="large"
          style={appStyles.activityIndicatorStyle} /> : <React.Fragment>
          <Text>{props.emptyText}</Text>
          <View style={{ marginBottom: 180, }}>
            <FlatList
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ justifyContent: 'center', width: width - 20, paddingBottom: 70, }}
              //  data={props.grievanceListData}
              data={props.grievanceListData.slice().reverse()}
              renderItem={showGrievanceList}
              scrollEnabled={true}
              nestedScrollEnabled={true}
              keyExtractor={(item) => {
                return item.grievance_id.toString();
              }}
            />
          </View>
        </React.Fragment>}
      <FooterView></FooterView>
    </View>
  )
}
export default GrievanceListPresentation
