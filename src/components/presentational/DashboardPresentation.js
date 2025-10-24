//dependencies
import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Modal, Image, Dimensions, ActivityIndicator } from 'react-native';
import Dashboard from '../../views/Dashboard';

//packages within the application
import { appStyles } from '../../styles/pgrsStyles.js';
import HeaderDrawerView from '../../views/HeaderDrawerView';
import FooterView from '../../views/FooterView';
import Strings from '../../res/Stringindex';

import GrievanceItemView from '../../views/GrievanceItemView'

//Dashboard ui
const DashboardPresentation = (props) => {
  const width = Dimensions.get("window").width;
  var modalBackgroundStyle = { backgroundColor: 'rgba(0, 0, 0, 0.5)' };
  var innerContainerTransparentStyle = { backgroundColor: '#fff', padding: 20 };
  const [languageUpdated, setLanguageUpdated] = useState(true);
  // const [loading,setLoading]=useState(false)

  //Dashboard item modal flatlist item view
  const renderDashboardItem = ({ item }) => {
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
          <TouchableOpacity style={appStyles.viewButtonStyle} onPress={() => props.onGrievanceListItemSelected(item)} >
            <Text style={[appStyles.buttonText, { fontSize: 16 }]}>{global.stringsToRender.view}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
    return (
      <Item
        item={item}
        onPress={() => {
          props.onGrievanceListItemSelected(item); // Call the provided function
        }}
      />
    );
  };

  const updateHandler = () => {
    setLanguageUpdated(!languageUpdated);
  };

  // Dashboard display data
  const data = [
    { name: global.stringsToRender.registered_scrutiny, icon: props.registersAndSentList.length, styleName: { color: '#790e3c', fontWeight: 'bold' } },
    { name: global.stringsToRender.in_progress, icon: props.inProgressList.length, styleName: { color: '#790e3c', fontWeight: 'bold' } },
    { name: global.stringsToRender.closed, icon: props.closedList.length, styleName: { color: '#790e3c', fontWeight: 'bold' } },
    { name: global.stringsToRender.resolved, icon: props.resolvedList.length, styleName: { color: '#790e3c', fontWeight: 'bold' } },
  ];

  return (
    <View style={appStyles.container}>
      <HeaderDrawerView
        navigation={props.navigation}
        updateHandler={updateHandler} ></HeaderDrawerView>
      <View style={appStyles.layoutSubHeader} >
        <Text style={appStyles.subTextStyle}>{global.stringsToRender.home}</Text>
      </View>
      <Text style={{ color: '#790e3c', fontSize: 18, alignSelf: 'flex-start', marginLeft: 10, fontWeight: 'bold', fontStyle: 'italic' }}>{global.stringsToRender.hi} {props.RegisteredcitizenInfo.Name},</Text>
      <View style={{ backgroundColor: '#fefff5', marginBottom: 270, }}>
        <Dashboard data={data} background={true} card={({ name }) => props.dashboardItemClick(name)} column={2} />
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
        <Modal
          animationType="slide"
          transparent={true}
          visible={props.showDashboarditemList}
          onRequestClose={() => {
            props.setShowDashboarditemList(!props.showDashboarditemList);
          }}>
          <View style={[appStyles.centeredView, modalBackgroundStyle]}>
            <View style={[appStyles.modalView, innerContainerTransparentStyle]}>
              <FlatList
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ justifyContent: 'center', width: width - 20 }}
                // data={props.dashboardData}
                data={props.dashboardData.slice().reverse()}
                renderItem={renderDashboardItem}
                scrollEnabled={true}
                nestedScrollEnabled={true}
                // keyExtractor={(item) => item.grievance_id.toString()}
                keyExtractor={(item, index) => `${item.grievance_id}_${index}`}
              />
            </View>
          </View>
          <TouchableOpacity style={{
            position: 'absolute',
            top: 220,
            right: 15,
            padding: 5,
          }} onPress={() => {
            props.setShowDashboarditemList(false)
          }
          }
          >
            <Image
              source={require('../../assets/images/cancel.png')}
              style={appStyles.cancelImgStyle} />
          </TouchableOpacity>
        </Modal>


      </View>

    </View>
  )
}
export default DashboardPresentation

