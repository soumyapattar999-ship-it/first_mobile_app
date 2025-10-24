//dependencies
import React from 'react';
import { Modal,Text, View, Dimensions,StyleSheet, ScrollView,TextInput, TouchableOpacity, Image,ActivityIndicator} from 'react-native';
import {Picker} from '@react-native-picker/picker';

//packages within the application
import { appStyles} from '../styles/pgrsStyles.js';
import strings from '../res/strings';

//department ChangeStatusView
const ChangeStatusView = (props) => {
  const width = Dimensions.get("window").width;
  var modalBackgroundStyle = {backgroundColor: 'rgba(0, 0, 0, 0.5)'};
  var innerContainerTransparentStyle = {backgroundColor: '#fff', padding: 20};
  return (
    <Modal
     animationType="slide"
     transparent={true}
     visible={props.showChangeStatusView}
     onRequestClose={() => {
       props.setShowChangeStatusView(!props.showChangeStatusView);
     }}>
     <View style={[appStyles.centeredViewModal, modalBackgroundStyle ]}>
       <View style={[appStyles.modalViewModal, innerContainerTransparentStyle,{height:'75%'}]}>
       <TouchableOpacity style={appStyles.cancelImgStyle} onPress={() => props.cancelClicked()} >
       <Image
         source={require('../assets/images/cancel.png')}
         style={appStyles.cancelImgStyle}
         />
       </TouchableOpacity>
       <View style={[appStyles.modalItem,{height:'90%'}]} showsVerticalScrollIndicator={false}>
       <View style={[appStyles.grievanceStatus, { alignItems:'center'}]}>
       <Text style={appStyles.grievanceStatusText}>{props.selectedGrievance.status_reason}</Text>
       </View>
       <ScrollView showsVerticalScrollIndicator={false}>
       <Text style={appStyles.modalText}>{strings.grievance_id}:
          <Text style={appStyles.title}>  {props.selectedGrievance.grievance_id}</Text>
       </Text>
       <Text style={appStyles.modalText}>{strings.reasons}</Text>
       {props.isGrievanceReasonsLoading ?
         <ActivityIndicator
         color="blue"
         animating={true}
         size="small"
         style={appStyles.activityIndicatorStyle}/>: <React.Fragment>
       <Picker
       style={{ height: 50, width: "90%"  }}
       selectedValue={props.selectedReason}
       onValueChange={ (value, itemPosition) => ( props.setSelectedReason(value, itemPosition) )}
       >
       <Picker.Item label={strings.select_reasons} value={-1} />
       {props.grievanceReasonsListItem()}
      </Picker>
      </React.Fragment>}
       <Text style={appStyles.modalText}>{strings.comments}</Text>
       <View style={[appStyles.inputView, {alignSelf:'center', height:120}]} >
         <TextInput
          style={[appStyles.inputText, {height:120}]}
          multiline={true}
          onChangeText={(comments) => (props.setComments(comments))}/>
       </View>
       </ScrollView>
       {props.isGrievanceSubmitLoading ?
         <ActivityIndicator
         color="#e1e912"
         animating={true}
         size="small"
         style={appStyles.activityIndicatorStyle}/>: <React.Fragment>
     <TouchableOpacity
      style={[appStyles.actionButtonStyle, {backgroundColor:'#000080', alignItems:'center'}]}
      onPress={() => props.closeGrievanceClicked()}>

     <Text style={appStyles.grievanceItemStatusText}>{strings.submit}</Text>
     </TouchableOpacity>
     </React.Fragment>  }
     </View>
       </View>
     </View>
   </Modal>
   )
 }
 export default ChangeStatusView
