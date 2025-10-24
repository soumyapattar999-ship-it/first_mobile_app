//dependencies
import * as React from 'react';
import { View, Text, StatusBar , Button, FlatList, TouchableOpacity, Modal, Dimensions ,Image} from 'react-native';
import Dashboard from '../../views/Dashboard';

//packages within the application
import strings from '../../res/strings';
import { appStyles} from '../../styles/pgrsStyles.js';
import HeaderView from '../../views/HeaderView';
import GrievanceItemView from '../../views/GrievanceItemView'
import ChangeStatusView from '../../views/ChangeStatusView';

//Dashboard ui
const DashboardPresentation = (props) => {
  const width = Dimensions.get("window").width;
  var modalBackgroundStyle = {backgroundColor: 'rgba(0, 0, 0, 0.5)'};
  var innerContainerTransparentStyle = {backgroundColor: '#fff', padding: 20};

  //Dashboard item modal flatlist item view
  const  renderDashboardItem = ({ item }) => {
    const grievanceStatusId = item.grievance_status_id;

    const Item = ({ item, onPress, style }) => (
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
          <TouchableOpacity style={appStyles.viewButtonStyle} onPress={() => props.onGrievanceListItemSelected(item)} >
            <Text style={[appStyles.buttonText,{fontSize:16}]}>{strings.view}</Text>
          </TouchableOpacity>
        </View>
      );
    return (
      <Item
        item={item}
        onPress={() => props.onGrievanceListItemSelected(item)}/>);
  };

  // Dashboard display data
  const data = [
    { name: 'Registered and sent for scrutiny',icon:props.registersAndSentList.length, styleName:{ color: '#790e3c',fontWeight:'bold'}},
    { name: 'In Progress',icon:props.inProgressList.length, styleName:{ color: '#790e3c',fontWeight:'bold'}},
    { name: 'Resolved', icon:props.resolvedList.length, styleName:{ color: '#790e3c',fontWeight:'bold'} },
    { name: 'Closed',icon:props.closedList.length, styleName:{color: '#790e3c',fontWeight:'bold'}},

  ];

  return (
    <View style={appStyles.container}>
      <StatusBar hidden = {false} backgroundColor = "#28229c" translucent = {true}/>
      <HeaderView></HeaderView>
      <View style={appStyles.layoutSubHeader} >
        <Text style={appStyles.subTextStyle}>{strings.dashboard}</Text>
      </View>
      <Text style={{color: '#790e3c', fontSize:18, alignSelf:'flex-start', marginLeft:10, fontWeight:'bold', fontStyle:'italic'}}>Hi {props.userData.officer_name},</Text>
      <View style={{ backgroundColor:'#fefff5', marginBottom:270,}}>
        <Dashboard data={data} background={true} card={({ name }) => props.dashboardItemClick(name)} column={2}/>
        <GrievanceItemView
          showGrievanceitem={props.showGrievanceitem}
          setShowGrievanceitem={props.setShowGrievanceitem}
          isGrievanceItemDetailsLoading={props.isGrievanceItemDetailsLoading}
          selectedGrievance={props.selectedGrievance}
          isCloseNotAllowed={props.isCloseNotAllowed}
          changeStatusClicked={props.changeStatusClicked}
          cancelClicked={props.cancelClicked}
          grievanceDocListData={props.grievanceDocListData}
          onFileViewClicked={props.onFileViewClicked}
          imageload={props.imageload}>
        </GrievanceItemView>
        <ChangeStatusView
         showChangeStatusView={props.showChangeStatusView}
         setShowChangeStatusView={props.setShowChangeStatusView}
         selectedGrievance={props.selectedGrievance}
         isGrievanceReasonsLoading={props.isGrievanceReasonsLoading}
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
        <Modal
          animationType="slide"
          transparent={true}
          visible={props.showDashboarditemList}
          onRequestClose={() => {
            props.setShowDashboarditemList(!props.showDashboarditemList);}}>
          <View style={[appStyles.centeredView, modalBackgroundStyle ]}>
            <View style={[appStyles.modalView, innerContainerTransparentStyle ]}>
              <FlatList
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{justifyContent: 'center', width:width-20}}
                data={props.dashboardData}
                renderItem= {renderDashboardItem}
                scrollEnabled={true}
                keyExtractor={(item) => {
               return item.grievance_id.toString();
             }}/>
            </View>
          </View>

          <TouchableOpacity style={{position: 'absolute',
                  top: 215,
                  right: 15,  // Ensure it's within the bounds of the modal
                  padding: 5,}} onPress={() => {
                  props.setShowDashboarditemList(false)}
                  }
                   >
          <Image
            source={require('../../assets/images/cancel.png')}
            style={appStyles.cancelImgStyle}/>
        </TouchableOpacity>
        </Modal>
      </View>
    </View>
  )
}
export default DashboardPresentation
