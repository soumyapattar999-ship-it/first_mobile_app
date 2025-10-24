//dependencies
import React,{useState} from 'react';
import { Modal, Text, View, Dimensions,StyleSheet, ScrollView,TextInput, TouchableOpacity, Image, ImageBackground, ActivityIndicator,FlatList} from 'react-native';

//packages within the application
import { appStyles} from '../styles/pgrsStyles.js';
import strings from '../res/strings';
import colors from '../res/colors';

//department GrievanceItemView
const GrievanceItemView = (props) => {
  const width = Dimensions.get("window").width;
  var modalBackgroundStyle = {backgroundColor: 'rgba(0, 0, 0, 0.5)'};
  var innerContainerTransparentStyle = {backgroundColor: '#fff', padding: 20};

  // const showSelectedFile = ({ item }) => {
  //   const Item = ({ item, onPress, style }) => (
  //     <TouchableOpacity onPress={() => props.onFileViewClicked(item)} >
  //       <Text style={{width:"100%"}}>{item.doc_name}</Text>
  //     </TouchableOpacity>
  //  );
  //  return (
  //    <Item
  //     item={item}
  //     />);
  // };


   const [loadingItem, setLoadingItem] = useState(null);
  
    const showSelectedFile = ({ item }) => {
      const Item = ({ item, onPress, style }) => (
        <TouchableOpacity onPress={ () => {
          setLoadingItem(item.doc_name);
           props.onFileViewClicked(item);
        }}>
          <Text style={{width:"100%",color:'blue',marginLeft:7}}>{item.doc_name}</Text>
          {(props.imageload && loadingItem === item.doc_name) && <ActivityIndicator size="small" color="blue" />}
        </TouchableOpacity>
      );
       return (
       <Item
       item={item}
        />);
       };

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
          color="blue"
          animating={true}
          size="small"
          style={appStyles.activityIndicatorStyle}/>
          : <React.Fragment>
        <View style={appStyles.modalItem} showsVerticalScrollIndicator={false}>
          <View style={[appStyles.grievanceStatus, { alignItems:'center'}]}>
            <Text style={appStyles.grievanceStatusText}>{props.selectedGrievance.status_reason}</Text>
          </View>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={appStyles.modalText}>{strings.citizen_name}</Text>
            {props.selectedGrievance.is_grievance_anonymous ?
            <Text style={appStyles.title}>XXXXXXXXXXX</Text>:
            <Text style={appStyles.title}>{props.selectedGrievance.user}</Text>
          }
            <Text style={appStyles.modalText}>{strings.grievance_id}</Text>
            <Text style={appStyles.title}>{props.selectedGrievance.grievance_id}</Text>
            <Text style={appStyles.modalText}>{strings.grievance_description}</Text>
            <Text style={appStyles.title}>{props.selectedGrievance.grevience_description}</Text>
            <Text style={appStyles.modalText}>{strings.created_date}</Text>
            <Text style={appStyles.title}>{props.selectedGrievance.created_date}</Text>
            <Text style={appStyles.modalText}>{strings.address}</Text>
            <Text style={appStyles.title}>{props.selectedGrievance.grievance_address}</Text>
            <Text style={appStyles.modalText}>{strings.mobile_number}</Text>
            {props.selectedGrievance.is_grievance_anonymous ?
              <Text style={appStyles.title}>XXXXXXXXXXX</Text>:
              <Text style={appStyles.title}>{props.selectedGrievance.user_mobile}</Text>
            }
            <Text style={appStyles.modalText}>{strings.status_reason}</Text>
            <Text style={appStyles.title}>{props.selectedGrievance.status_reason}</Text>
            <Text style={appStyles.modalText}>Documents</Text>
            <FlatList
              data={props.grievanceDocListData}
              contentContainerStyle={{justifyContent: 'center', width:"100%"}}
              renderItem={showSelectedFile}
              scrollEnabled={false}/>
          </ScrollView>
      {/*    {props.isCloseNotAllowed ? <Text></Text>:
            <TouchableOpacity
              style={[appStyles.actionButtonStyle, {backgroundColor:'#000080', alignItems:'center', width:'60%'}]}
              onPress={() => props.changeStatusClicked()}>
              <Text style={appStyles.grievanceItemStatusText}>Close Grievance</Text>
          </TouchableOpacity>} */}
        </View>
        </React.Fragment>}
      </View>
    </View>
   </Modal>
   )
 }
 export default GrievanceItemView
