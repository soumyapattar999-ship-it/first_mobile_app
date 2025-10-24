//dependencies
import * as React from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, SafeAreaView } from 'react-native';

//packages within the application
import strings from '../../res/strings';
import { appStyles} from '../../styles/pgrsStyles.js';
import HeaderView from '../../views/HeaderView';
import GrievanceItemView from '../../views/GrievanceItemView';
import ChangeStatusView from '../../views/ChangeStatusView';


//Grievance Feedback ui
const GrievanceListPresentation = (props) => {

  //Grievance List flatlist item view
  const showGrievanceList = ({ item }) => {
    const grievanceStatusId = item.grievance_status_id;
    const Item = ({ item, onPress, style }) => (
      <View key={item.grievance_id.toString}>
      <View style={appStyles.item}>
      <View style={appStyles.grievanceStatus}>
      <Text style={appStyles.grievanceStatusText}>{item.reg_status_desc}</Text>
      </View>
      <Text style={appStyles.modalText}>{strings.grievance_id} : <Text style={[appStyles.title, { fontWeight: "normal" }]}>{item.grievance_id}</Text></Text>
      <Text style={appStyles.modalText}>{strings.citizen_name} : <Text style={[appStyles.title, { fontWeight: "normal" }]}>{item.citizen_name}</Text></Text>
      <Text style={appStyles.modalText}>{strings.created_date} : <Text style={[appStyles.title, { fontWeight: "normal" }]}>{item.created_date}</Text></Text>
      {grievanceStatusId === 11?
        <Text style={appStyles.modalText}>{strings.closed_date} : <Text style={[appStyles.title, { fontWeight: "normal" }]}>{item.closedDate}</Text></Text>
        : <React.Fragment>
        {grievanceStatusId ===  17? <Text></Text> : <React.Fragment>
      <Text style={appStyles.modalText}>{strings.resolution_expected_date} : <Text style={[appStyles.title, { fontWeight: "normal" }]}>{item.resolutionexpected_date}</Text></Text>
      <Text style={appStyles.modalText}>{strings.resolution_expected_days} : <Text style={[appStyles.title, { fontWeight: "normal" }]}>{item.resolutionexpected_day} days</Text></Text>
      </React.Fragment>}</React.Fragment>}
      <TouchableOpacity  style={appStyles.viewButtonStyle} onPress={() => props.onGrievanceListItemSelected(item)} >
        <Text style={[appStyles.buttonText,{fontSize:16}]}>{strings.view}</Text>
      </TouchableOpacity>
    </View>
    </View>
   );
   return (
     <Item
      item={item}
      onPress={() => props.onGrievanceListItemSelected(item)}
      />);
  };
   return (
     <View style={appStyles.container}>
     <HeaderView></HeaderView>
     <View style={appStyles.layoutSubHeader} >
       <Text style={appStyles.subTextStyle}>{strings.grievance_list}</Text>
     </View>
     <GrievanceItemView
      showGrievanceitem={props.showGrievanceitem}
      setShowGrievanceitem={props.setShowGrievanceitem}
      isGrievanceItemDetailsLoading={props.isGrievanceItemDetailsLoading}
      selectedGrievance={props.selectedGrievance}
      changeStatusClicked={props.changeStatusClicked}
      isCloseNotAllowed={props.isCloseNotAllowed}
      cancelClicked={props.cancelClicked}
      grievanceDocListData={props.grievanceDocListData}
      onFileViewClicked={props.onFileViewClicked}
      imageload={props.imageload}>
     </GrievanceItemView>
     <ChangeStatusView
     showChangeStatusView={props.showChangeStatusView}
     setShowChangeStatusView={props.setShowChangeStatusView}
     isGrievanceReasonsLoading={props.isGrievanceReasonsLoading}
     selectedGrievance={props.selectedGrievance}
     selectedReason={props.selectedReason}
     setSelectedReason={props.setSelectedReason}
     selectedCloseType ={props.selectedCloseType}
     setSelectedCloseType ={props.setSelectedCloseType}
     comments={props.comments}
     setComments={props.setComments}
     grievanceReasonsListItem={props.grievanceReasonsListItem}
     closeGrievanceClicked={props.closeGrievanceClicked}
     isGrievanceSubmitLoading={props.isGrievanceSubmitLoading}
     cancelClicked={props.cancelClicked}>
     </ChangeStatusView>
     {props.isGrievanceListLoading ?
       <ActivityIndicator
       color="blue"
       animating={true}
       size="large"
       style={appStyles.activityIndicatorStyle}/>: <React.Fragment>
       <SafeAreaView style={appStyles.containerSV}>
     <FlatList
          showsVerticalScrollIndicator={false}
          contentContainerStyle={appStyles.flatlistStyle}
           data={props.grievanceListData}
           renderItem= {showGrievanceList}
           scrollEnabled={true}
           keyExtractor={(item) => {
          return item.grievance_id.toString();
        }}
           />
           </SafeAreaView>
           </React.Fragment>}
     </View>
      )
 }
 export default GrievanceListPresentation
