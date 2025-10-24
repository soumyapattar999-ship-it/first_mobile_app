//dependencies
import React,{useState,useRef} from 'react';
import { Modal, Text, View, Dimensions, TouchableOpacity, Image,  ActivityIndicator} from 'react-native';

//packages within the application
import { appStyles} from '../styles/pgrsStyles.js';
import FileUpload from '../util/FileUpload';

//department FileUploadChooseModal
const FileUploadChooseModal = (props) => {
  const [selectedFileInfo, setSelectedFileInfo] = useState([]);
  const width = Dimensions.get("window").width;
   const[next, setNext]=useState(null);
  const imageContainerRef = useRef();
  var modalBackgroundStyle = {backgroundColor: 'rgba(0, 0, 0, 0.5)'};
  var innerContainerTransparentStyle = {backgroundColor: '#fff', padding: 20};

  const handleUpload = async () => { 
    await props.uploadFileClicked(); 
  };
  return (
    <Modal
     animationType="slide"
     transparent={true}
     visible={props.showFileUploadChooseModal}
     onRequestClose={() => {
       props.setshowFileUploadChooseModal(!props.showFileUploadChooseModal);
     }}>
     <View style={[appStyles.centeredViewModal, modalBackgroundStyle ]}>
       <View style={[appStyles.modalViewModal, innerContainerTransparentStyle ]}>
        <TouchableOpacity style={appStyles.cancelImgStyle} onPress={() => props.cancelClicked()} >
          <Image
            source={require('../assets/images/cancel.png')}
            style={appStyles.cancelImgStyle}/>
        </TouchableOpacity>
        {props.isGrievanceItemDetailsLoading ?
          <ActivityIndicator
          color="#e1e912"
          animating={true}
          size="large"
          style={appStyles.activityIndicatorStyle}/>: <React.Fragment>
        <View style={appStyles.modalItem} showsVerticalScrollIndicator={false}>
          <View style={[appStyles.grievanceStatus, { alignItems:'center'}]}>
          <Text style={appStyles.grievanceStatusText}>{global.stringsToRender.upload_doc}</Text>
          {/* <Text style={appStyles.grievanceStatusText}>{global.stringsToRender.grievance_id} : {props.selectedGrievance.grievance_id}</Text> */}
          <Text style={appStyles.grievanceStatusText}>
  {global.stringsToRender.grievance_id} : {props.selectedGrievance ? props.selectedGrievance.grievance_id : 'N/A'}
</Text>

          </View>
          {/* style={[appStyles.containerSVFU,{width:Dimensions.get("window").width-100}]} */}
          <Text style={[appStyles.textStyle,{color:'red',textAlign:'center',width:Dimensions.get("window").width-90, justifyContent:'center'}]}>{global.stringsToRender.upload_note}</Text>
          <FileUpload
          selectedFile={props.selectedFile}
          selectedFileInfo={props.selectedFileInfo}
          setSelectedFileInfo={props.setSelectedFileInfo}
          setSelectedFileInfoToEmpty={props.setSelectedFileInfoToEmpty}
          setSelectedFileName={props.setSelectedFileName}
          setSelectedFile={props.setSelectedFile} fileType={props.fileType}
          setFileType={props.setFileType} fileTypeCheck={props.fileTypeCheck}
          setFileTypeCheck={props.setFileTypeCheck}
          setConditions={true} 
          setConditions1={false} 
           selectedFileUri={props.selectedFileUri}
           setSelectedFileUri={props.setSelectedFileUri}
           grievanceStatusId = {props.grievanceStatusId}
           setNext={setNext}
          />
          <TouchableOpacity
            style={[
              appStyles.fileChooseButtonStyleGL,
              { alignSelf: 'center', opacity: props.isUploading ? 6 : 7 , backgroundColor: props.isUploading || props.isFileUploading ? "#ccc" : "#000080"}
            ]}
            onPress={handleUpload}
            disabled={props.isUploading || props.isFileUploading}
          >
            {props.isUploading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={[appStyles.buttonText, { fontSize: 16 }]}>
                {global.stringsToRender.upload}
              </Text>
            )}
          </TouchableOpacity>

                
          {/* <TouchableOpacity  style={[appStyles.fileChooseButtonStyleGL,{alignSelf:'center'}]} 
          onPress={() => props.uploadFileClicked()} >
            <Text style={[appStyles.buttonText,{fontSize:16}]}>{global.stringsToRender.upload}</Text>
          </TouchableOpacity> */}

        </View>
        </React.Fragment>}
      </View>
    </View>
   </Modal>
   )
 }
 export default FileUploadChooseModal
