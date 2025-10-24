//dependencies
import React,{useEffect,useState} from 'react';
import { Modal, ToastAndroid,Text, View, Dimensions,Alert, FlatList, ScrollView, TouchableOpacity, Image,  ActivityIndicator} from 'react-native';

//packages within the application
import { appStyles} from '../styles/pgrsStyles.js';
import Strings from '../res/Stringindex';

//department GrievanceItemView
const GrievanceItemView = (props) => {
  var modalBackgroundStyle = {backgroundColor: 'rgba(0, 0, 0, 0.5)'};
  var innerContainerTransparentStyle = {backgroundColor: '#fff', padding: 20};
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
          size="large"
          style={appStyles.activityIndicatorStyle}/>: <React.Fragment>
        <View style={appStyles.modalItem} showsVerticalScrollIndicator={false}>
          <View style={[appStyles.grievanceStatus, { alignItems:'center'}]}>
          <Text style={appStyles.grievanceStatusText}>{global.stringsToRender.grievance_id} : {props.selectedGrievance.grievance_id}</Text>
          </View>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={appStyles.modalText}>{global.stringsToRender.status_description}</Text>
            {global.stringsToRender === Strings['string_kn'] && props.selectedGrievance.reg_status_desc_kannada !== null ?
            <Text style={appStyles.title}>{props.selectedGrievance.reg_status_desc_kannada}</Text>:
            <Text style={appStyles.title}>{props.selectedGrievance.reg_status_desc}</Text>}
            {props.selectedGrievance.reg_status_Id === 3 || props.selectedGrievance.reg_status_Id === 4 ? <View></View> : <React.Fragment>
              <Text style={appStyles.modalText}>{global.stringsToRender.pending_with} : </Text>
              <Text style={appStyles.title}>{props.selectedGrievance.post_desc}</Text>
            </React.Fragment>}
            <Text style={appStyles.modalText}>{global.stringsToRender.department}</Text>
            {global.stringsToRender === Strings['string_kn'] && props.selectedGrievance.department_kannada_name !== null ?
            <Text style={appStyles.title}>{props.selectedGrievance.department_kannada_name}</Text>:
            <Text style={appStyles.title}>{props.selectedGrievance.department_name}</Text>}
            <Text style={appStyles.modalText}>{global.stringsToRender.line_department}</Text>
            {global.stringsToRender === Strings['string_kn'] && props.selectedGrievance.category_kannada_description !== null ?
            <Text style={appStyles.title}>{props.selectedGrievance.category_kannada_description}</Text>:
            <Text style={appStyles.title}>{props.selectedGrievance.category_description}</Text>}
            <Text style={appStyles.modalText}>{global.stringsToRender.service_name}</Text>
            {global.stringsToRender === Strings['string_kn'] && props.selectedGrievance.sub_categ1_kannada_desc !== null ?
            <Text style={appStyles.title}>{props.selectedGrievance.sub_categ1_kannada_desc}</Text>:
            <Text style={appStyles.title}>{props.selectedGrievance.sub_categ1_english_desc}</Text>}
            <Text style={appStyles.modalText}>{global.stringsToRender.grievance}</Text>
            {global.stringsToRender === Strings['string_kn'] && props.selectedGrievance.sub_categ2_kannada_desc !== null ?
            <Text style={appStyles.title}>{props.selectedGrievance.sub_categ2_kannada_desc}</Text>:
            <Text style={appStyles.title}>{props.selectedGrievance.sub_categ2_english_desc}</Text>}

            {/* <Text style={appStyles.modalText}>{global.stringsToRender.grievance_category}</Text>
            {global.stringsToRender === Strings['string_kn'] && props.selectedGrievance.sub_categ3_kannada_desc !== null ?
            <Text style={appStyles.title}>{props.selectedGrievance.sub_categ3_kannada_desc}</Text>:
            <Text style={appStyles.title}>{props.selectedGrievance.sub_categ3_english_desc}</Text>} */}

              {(props.selectedGrievance.sub_categ3_english_desc || props.selectedGrievance.sub_categ3_kannada_desc) ? (
              <>
                <Text style={appStyles.modalText}>{global.stringsToRender.grievance_category}</Text>
                {global.stringsToRender === Strings['string_kn'] && props.selectedGrievance.sub_categ3_kannada_desc ? (
                  <Text style={appStyles.title}>{props.selectedGrievance.sub_categ3_kannada_desc}</Text>
                ) : (
                  <Text style={appStyles.title}>{props.selectedGrievance.sub_categ3_english_desc}</Text>
                )}
              </>
            ) : null}

            {(props.selectedGrievance.sub_categ4_english_desc || props.selectedGrievance.sub_categ4_kannada_desc) ? (
              <>
                <Text style={appStyles.modalText}>{global.stringsToRender.grievance_sub_category}</Text>
                {global.stringsToRender === Strings['string_kn'] && props.selectedGrievance.sub_categ4_kannada_desc ? (
                  <Text style={appStyles.title}>{props.selectedGrievance.sub_categ4_kannada_desc}</Text>
                ) : (
                  <Text style={appStyles.title}>{props.selectedGrievance.sub_categ4_english_desc}</Text>
                )}
              </>
            ) : null}

            {/* <Text style={appStyles.modalText}>{global.stringsToRender.grievance_sub_category}</Text>
            {global.stringsToRender === Strings['string_kn'] && props.selectedGrievance.sub_categ4_kannada_desc !== null ?
            <Text style={appStyles.title}>{props.selectedGrievance.sub_categ4_kannada_desc}</Text>:
            <Text style={appStyles.title}>{props.selectedGrievance.sub_categ4_english_desc}</Text>} */}
            
            <Text style={appStyles.modalText}>{global.stringsToRender.grievance_description}</Text>
            <Text style={appStyles.title}>{props.selectedGrievance.grevience_description}</Text>
            <Text style={appStyles.modalText}>{global.stringsToRender.created_date}</Text>
            <Text style={appStyles.title}>{props.selectedGrievance.created_date}</Text>
            <Text style={appStyles.modalText}>{global.stringsToRender.doc}</Text>
            
            <FlatList
              data={props.grievanceDocListData}
              contentContainerStyle={{justifyContent: 'center', width:"100%"}}
              renderItem={showSelectedFile}
              keyExtractor={(item, index) => item.id || index.toString()}
              scrollEnabled={false}
              />
             
          </ScrollView>

        </View>
        </React.Fragment>}
      </View>
    </View>
   </Modal>
   )
 }
 export default GrievanceItemView
