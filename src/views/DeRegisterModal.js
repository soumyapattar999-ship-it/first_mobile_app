//dependencies
import React from 'react';
import { Modal, Text, View, Dimensions, ScrollView, TextInput, TouchableOpacity, } from 'react-native';

//packages within the application
import { appStyles } from '../styles/pgrsStyles.js';

//DeregisterModal
const DeRegisterModal = (props) => {
  const width = Dimensions.get("window").width;
  var modalBackgroundStyle = { backgroundColor: 'rgba(0, 0, 0, 0.5)' };
  var innerContainerTransparentStyle = { backgroundColor: '#fff', padding: 20, height: 300 };
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={props.showDeRegisterDisclaimer}
    >

      <View style={[appStyles.centeredViewModal, modalBackgroundStyle]}>
        <View style={[appStyles.modalViewFeedback, innerContainerTransparentStyle]}>
          <View style={appStyles.modalItem} showsVerticalScrollIndicator={false}>
            <View style={[appStyles.grievanceStatus, { alignItems: 'center' }]}>
              <Text style={appStyles.grievanceStatusText}>{global.stringsToRender.deRegister}</Text>
            </View>
            <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 30, marginLeft: 30 }}>
              <Text style={appStyles.textStyle}>{global.stringsToRender.mobile_number} <Text style={{ color: 'red' }}>*</Text></Text>
              <View style={appStyles.inputView} >
                <TextInput style={appStyles.inputText}
                  placeholder={global.stringsToRender.enter_mobile_number}
                  editable={false}
                  value={props.mobileNumber}
                  placeholderTextColor="#D3D3D3"
                />
              </View>
              <View style={[appStyles.checkBoxStyle, { width: '100%', alignItems: 'center', justifyContent: 'center' }]} >
                <View style={[appStyles.checkBoxStyle, { width: '100%', alignItems: 'center', justifyContent: 'center' }]} >
                  <TouchableOpacity style={[appStyles.feedbackButtonStyle, { margin: -2 }]} onPress={() => props.disclaimerCancelClicked()} >
                    <Text style={[appStyles.buttonText, { fontSize: 16 }]}>{global.stringsToRender.cancel}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={[appStyles.feedbackButtonStyle, { margin: 23 }]}
                    onPress={() => props.disclaimerDeRegisteredClicked()}
                  >
                    <Text style={[appStyles.buttonText, { fontSize: 16 }]}>{global.stringsToRender.deRegisterModal}</Text>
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


export default DeRegisterModal;