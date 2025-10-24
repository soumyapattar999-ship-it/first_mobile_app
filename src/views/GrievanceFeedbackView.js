//dependencies
import React from 'react';
import { Modal, Text, View, Dimensions, ScrollView, TouchableOpacity, Image, ActivityIndicator} from 'react-native';
import CheckBox from '@react-native-community/checkbox';

//packages within the application
import { appStyles} from '../styles/pgrsStyles.js';
import { styles} from '../styles/GrievanceSubmissionStylesheet.js';
import colors from '../res/colors';

//department GrievanceFeedbackView
const GrievanceFeedbackView = (props) => {

  const width = Dimensions.get("window").width;
  var modalBackgroundStyle = {backgroundColor: 'rgba(0, 0, 0, 0.5)'};
  var innerContainerTransparentStyle = {backgroundColor: '#fff', padding: 20};
  return (
    <Modal
     animationType="slide"  
     transparent={true}
     visible={props.showGrievanceFeedbackView}
     onRequestClose={() => {
       props.setshowGrievanceFeedbackView(!props.showGrievanceFeedbackView);
     }}>
     <View style={[appStyles.centeredViewModal, modalBackgroundStyle ]}>
       <View style={[appStyles.modalViewFeedback, innerContainerTransparentStyle ]}>
        <TouchableOpacity style={appStyles.cancelImgStyle} onPress={() => props.cancelClicked()} >
          <Image
            source={require('../assets/images/cancel.png')}
            style={appStyles.cancelImgStyle}/>
        </TouchableOpacity>

        <View style={appStyles.modalItem} showsVerticalScrollIndicator={false}>
          <View style={[appStyles.grievanceStatus, { alignItems:'center'}]}>
          <Text style={appStyles.grievanceStatusText}>{global.stringsToRender.feedback_que}</Text>
          </View>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={appStyles.modalText}>{global.stringsToRender.resolved_que}</Text>
            <View style={[appStyles.checkBoxStyle,{width:'100%', alignItems:'center', justifyContent:'center'}]} >
              <CheckBox
              value={props.isResolvedYesChecked}
              onValueChange={(isResolvedYesChecked)=> props.setisResolvedYesChecked(!isResolvedYesChecked)}
                style={styles.checkbox}/>
                <Text style={styles.genderCBTextStyle}>{global.stringsToRender.yes}</Text>
              <CheckBox
              value={props.isResolvedNoChecked}
              onValueChange={(isResolvedNoChecked)=> props.setisResolvedNoChecked(isResolvedNoChecked)}
                style={styles.checkbox}/>
                <Text style={styles.genderCBTextStyle}>{global.stringsToRender.no}</Text>
            </View>
            <Text style={appStyles.modalText}>{global.stringsToRender.satisfied_que}</Text>
            <View style={[appStyles.checkBoxStyle,{width:'100%', alignItems:'center', justifyContent:'center'}]} >
              <CheckBox
              value={props.isSatisfactoryYesChecked}
              onValueChange={(isSatisfactoryYesChecked)=> props.setisSatisfactoryYesChecked(!isSatisfactoryYesChecked)}
                style={styles.checkbox}/>
                <Text style={styles.genderCBTextStyle}>{global.stringsToRender.yes}</Text>
              <CheckBox
              value={props.isSatisfactoryNoChecked}
              onValueChange={(isSatisfactoryNoChecked)=> props.setisSatisfactoryNoChecked(isSatisfactoryNoChecked)}

                style={styles.checkbox}/>
                <Text style={styles.genderCBTextStyle}>{global.stringsToRender.no}</Text>
            </View>
            <View style={[appStyles.checkBoxStyle,{width:'100%', alignItems:'center', justifyContent:'center'}]} >
            {props.isFeedbackSubmitting ?
            <ActivityIndicator
              color={colors.activity_indicator}
              animating={true}
              size="large"
              style={appStyles.activityIndicatorStyle}/>:<React.Fragment>
                 <TouchableOpacity  style={[appStyles.feedbackButtonStyle,{margin:5}]} onPress={() => props.cancelClicked()} >
              <Text style={[appStyles.buttonText,{fontSize:16}]}>{global.stringsToRender.cancel}</Text>
            </TouchableOpacity>
            </React.Fragment>}
            <TouchableOpacity  style={[appStyles.feedbackButtonStyle,{margin:5}]} onPress={() => props.feedbackSubmitClicked()} >
              <Text style={[appStyles.buttonText,{fontSize:16}]}>{global.stringsToRender.submit}</Text>
            </TouchableOpacity>
           
            </View>
          </ScrollView>
        </View>

      </View>
    </View>
   </Modal>
   )
 }
 export default GrievanceFeedbackView
