//dependencies
import React from 'react';
import { Modal, Text, View, Dimensions, ScrollView, TouchableOpacity, Image,  ActivityIndicator} from 'react-native';

//packages within the application
import { appStyles} from '../styles/pgrsStyles.js';
import strings from '../res/strings';

//department GrievanceItemView
const GrievanceItemView = (props) => {
  const width = Dimensions.get("window").width;
  var modalBackgroundStyle = {backgroundColor: 'rgba(0, 0, 0, 0.5)'};
  var innerContainerTransparentStyle = {backgroundColor: '#fff', padding: 20};
  return (
    <Modal
     animationType="slide"
     transparent={true}
     visible={props.showGrievanceitem}
     onRequestClose={() => {
       props.setShowGrievanceitem(!props.showGrievanceitem);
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
            <Text style={appStyles.grievanceStatusText}>{props.selectedGrievance.status_reason}</Text>
          </View>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={appStyles.modalText}>{strings.citizen_name}</Text>
            <Text style={appStyles.title}>{props.selectedGrievance.user}</Text>
            <Text style={appStyles.modalText}>{strings.grievance_id}</Text>
            <Text style={appStyles.title}>{props.selectedGrievance.grievance_id}</Text>
            <Text style={appStyles.modalText}>{strings.grievance_description}</Text>
            <Text style={appStyles.title}>{props.selectedGrievance.grevience_description}</Text>
            <Text style={appStyles.modalText}>{strings.created_date}</Text>
            <Text style={appStyles.title}>{props.selectedGrievance.created_date}</Text>
            <Text style={appStyles.modalText}>{strings.address}</Text>
            <Text style={appStyles.title}>{props.selectedGrievance.grievance_address}</Text>
            <Text style={appStyles.modalText}>{strings.mobile_number}</Text>
            <Text style={appStyles.title}>{props.selectedGrievance.user_mobile}</Text>
            <Text style={appStyles.modalText}>{strings.status_reason}</Text>
            <Text style={appStyles.title}>{props.selectedGrievance.status_reason}</Text>
          </ScrollView>
          {props.isCloseNotAllowed ? <Text></Text>:
            <TouchableOpacity
              style={[appStyles.actionButtonStyle, {backgroundColor:'#000080', alignItems:'center', width:'60%'}]}
              onPress={() => props.changeStatusClicked()}>
              <Text style={appStyles.grievanceItemStatusText}>Close Grievance</Text>
          </TouchableOpacity>}
        </View>
        </React.Fragment>}
      </View>
    </View>
   </Modal>
   )
 }
 export default GrievanceItemView
