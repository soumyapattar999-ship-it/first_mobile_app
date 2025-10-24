//dependencies
import React, { useState } from 'react';
import { View, Text, Button, FlatList, TouchableOpacity, ActivityIndicator, Dimensions } from 'react-native';

//packages within the application
import { appStyles } from '../../styles/pgrsStyles.js';
import HeaderDrawerView from '../../views/HeaderDrawerView';
import FooterView from '../../views/FooterView';
import GrievanceFeedbackView from '../../views/GrievanceFeedbackView';
import Strings from '../../res/Stringindex';

//Grievance Feedback ui
const GrievanceFeedbackPresentation = (props) => {
  const width = Dimensions.get("window").width;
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
            <Text style={appStyles.modalText}>{global.stringsToRender.pending_with} : <Text style={[appStyles.title, { fontWeight: "normal" }]}>{item.DeptOfficerName}</Text></Text>
            <Text style={appStyles.title}>{item.post_desc}</Text>
          </React.Fragment>}

          <TouchableOpacity style={appStyles.viewButtonStyle} onPress={() => props.onGrievanceListItemSelected(item)} >
            <Text style={[appStyles.buttonText, { fontSize: 16 }]}>{global.stringsToRender.feedback}</Text>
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

  const updateHandler = () => {
    setLanguageUpdated(!languageUpdated);
  };

  return (
    <View style={[appStyles.container]}>
      <HeaderDrawerView
        navigation={props.navigation}
        updateHandler={updateHandler}></HeaderDrawerView>
      <View style={appStyles.layoutSubHeader} >
        <Text style={appStyles.subTextStyle}>{global.stringsToRender.grievance_feedback}</Text>
      </View>
      <GrievanceFeedbackView
        showGrievanceFeedbackView={props.showGrievanceFeedbackView}
        setshowGrievanceFeedbackView={props.setshowGrievanceFeedbackView}
        isResolvedNoChecked={props.isResolvedNoChecked}
        isResolvedYesChecked={props.isResolvedYesChecked}
        setisResolvedYesChecked={props.setisResolvedYesChecked}
        setisResolvedNoChecked={props.setisResolvedNoChecked}
        isSatisfactoryNoChecked={props.isSatisfactoryNoChecked}
        isSatisfactoryYesChecked={props.isSatisfactoryYesChecked}
        setisSatisfactoryYesChecked={props.setisSatisfactoryYesChecked}
        setisSatisfactoryNoChecked={props.setisSatisfactoryNoChecked}
        selectedGrievance={props.selectedGrievance}
        feedbackSubmitClicked={props.feedbackSubmitClicked}
        isFeedbackSubmitting={props.isFeedbackSubmitting}
        cancelClicked={props.cancelClicked}>
      </GrievanceFeedbackView>

      {props.isGrievanceListLoading ?
        <ActivityIndicator
          color="blue"
          animating={true}
          size="large"
          style={appStyles.activityIndicatorStyle} /> : <React.Fragment>
          <Text>{props.emptyCloseText}</Text>
          <View style={{ marginBottom: 180, }}>
            <FlatList
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ justifyContent: 'center', width: width - 20, paddingBottom: 70, }}
              data={props.closedList}
              renderItem={showGrievanceList}
              scrollEnabled={true}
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
export default GrievanceFeedbackPresentation
