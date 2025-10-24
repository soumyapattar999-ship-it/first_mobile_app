//dependencies
import React from 'react';
import { Modal, Text, View, Dimensions, ScrollView, TouchableOpacity,} from 'react-native';
import CheckBox from '@react-native-community/checkbox';

//packages within the application
import { appStyles} from '../styles/pgrsStyles.js';
import { styles} from '../styles/GrievanceSubmissionStylesheet.js';

//citizen DisclaimerModal
const DisclaimerModal = (props) => {
  const width = Dimensions.get("window").width;
  var modalBackgroundStyle = {backgroundColor: 'rgba(0, 0, 0, 0.5)'};
  var innerContainerTransparentStyle = {backgroundColor: '#fff', padding: 20};
  return (
    <Modal
     animationType="slide"
     transparent={true}
     visible={props.showDisclaimer}
     >
     <View style={[appStyles.centeredViewModal, modalBackgroundStyle ]}>
       <View style={[appStyles.modalViewFeedback, innerContainerTransparentStyle ]}>
        <View style={appStyles.modalItem} showsVerticalScrollIndicator={false}>
          <View style={[appStyles.grievanceStatus, { alignItems:'center'}]}>
          <Text style={appStyles.grievanceStatusText}>{global.stringsToRender.disclaimer_header}</Text>
          </View>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={[appStyles.modalText, {marginLeft:'2%'}]}>{global.stringsToRender.disclaimer_one}</Text>
            <Text style={[appStyles.modalText, {marginLeft:'2%'}]}>{global.stringsToRender.disclaimer_two}</Text>
            <Text style={[appStyles.modalText, {marginLeft:'2%'}]}>{global.stringsToRender.disclaimer_three}</Text>
            <Text style={[appStyles.modalText, {marginLeft:'2%'}]}>{global.stringsToRender.disclaimer_four}</Text>
            <Text style={[appStyles.modalText, {marginLeft:'2%'}]}>{global.stringsToRender.disclaimer_five}</Text>
            <View style={[appStyles.checkBoxStyle,{width:'100%', alignItems:'center', justifyContent:'center'}]} >
              <CheckBox
              value={props.isDisclaimerAgreed}
              onValueChange={()=> props.setIsDisclaimerAgreed()}
                style={styles.checkbox}/>
                <Text style={styles.genderCBTextStyle}>{global.stringsToRender.disclaimer_check_txt_one}</Text>

            </View>
            <Text style={[styles.genderCBTextStyle, {marginLeft:'2%'}]}>{global.stringsToRender.disclaimer_check_txt_two}</Text>
            <View style={[appStyles.checkBoxStyle,{width:'100%', alignItems:'center', justifyContent:'center'}]} >
            <View style={[appStyles.checkBoxStyle,{width:'100%', alignItems:'center', justifyContent:'center'}]} >
            <TouchableOpacity  style={[appStyles.feedbackButtonStyle,{margin:5}]} onPress={() => props.disclaimerCancelClicked()} >
              <Text style={[appStyles.buttonText,{fontSize:16}]}>{global.stringsToRender.cancel}</Text>
            </TouchableOpacity>

            <TouchableOpacity  style={[appStyles.feedbackButtonStyle,{margin:5}]} onPress={() => props.disclaimerSubmitClicked()} >
              <Text style={[appStyles.buttonText,{fontSize:16}]}>{global.stringsToRender.submit}</Text>
            </TouchableOpacity>
            </View>




            </View>
          </ScrollView>
        </View>

      </View>
    </View>
   </Modal>
   )
 }
 export default DisclaimerModal
