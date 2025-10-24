//dependencies
import React from 'react';
import { Modal, Text, View, Dimensions, ScrollView, TextInput,KeyboardAvoidingView, TouchableHighlight, TouchableOpacity, Image, } from 'react-native';

//packages within the application
import { appStyles } from '../styles/pgrsStyles.js';
import { styles } from '../styles/GrievanceSubmissionStylesheet.js';

//CitizenRegisterModal
const CitizenRegisterModal = (props) => {
  console.log("Rendering CitizenRegisterModal", props.showReCitizenRegister);
  const width = Dimensions.get("window").width;
  var modalBackgroundStyle = { backgroundColor: 'rgba(0, 0, 0, 0.5)' };
  var innerContainerTransparentStyle = { backgroundColor: '#fff', padding: 20, height: 400 };
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={props.showReCitizenRegister}
    >
      {console.log("Modal rendering with visibility:", props.showReCitizenRegister)}
        <KeyboardAvoidingView
    behavior={Platform.OS === "ios" ? "padding" : "height"}
    style={{ flex: 1 }}
  >

    
      <View style={[appStyles.centeredViewModal, modalBackgroundStyle]}>
        <View style={[appStyles.modalViewFeedback, innerContainerTransparentStyle]}>
          <TouchableOpacity style={appStyles.cancelImgStyle} onPress={() => props.cancelClicked()} >
            <Image
              source={require('../assets/images/cancel.png')}
              style={appStyles.cancelImgStyle}
            />
          </TouchableOpacity>
          <View style={appStyles.modalItem} showsVerticalScrollIndicator={false}>


            <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 30, marginLeft: 25 }}>

              <Text style={appStyles.textStyle}>{global.stringsToRender.reRegister}</Text>
              <Text style={appStyles.textStyle}>{global.stringsToRender.mobile_number} <Text style={{ color: 'red' }}>*</Text></Text>
              <View style={appStyles.inputView} >
                <TextInput style={appStyles.inputText}
                  placeholder={global.stringsToRender.enter_mobile_number}
                  editable={false}
                  value={props.mobileNumber}
                  placeholderTextColor="#D3D3D3"
                />
              </View>


              <Text style={styles.textStyle}>{global.stringsToRender.enter_OTP}</Text>
              <View style={appStyles.inputView} >

                <TextInput style={appStyles.inputText}
                  keyboardType='numeric'
                  onChangeText={otp => props.setOtp(otp)} />
              </View>
              <View style={appStyles.ArrangeRow} >
                <TouchableOpacity
                  disabled={props.resentOtpDisabled}
                 style={[
                          styles.resendTouchableHighlightStyle,
                          { opacity: props.resentOtpDisabled ? 0.4: 1 }
                        ]}
                  onPress={() => {
                    props.resendButton()
                  }}
                >
                  <Text style={[styles.resendTextStyle, { color: '#5851DB', fontWeight: 'bold' }]}>{global.stringsToRender.resend_OTP}</Text>
                </TouchableOpacity>
                <Text style={{ paddingTop: '4%', marginRight: '10%' }}> 00:{props.timer} </Text>
              </View>
              <View style={[appStyles.checkBoxStyle, { width: '100%', alignItems: 'center', justifyContent: 'center' }]} >
                <View style={[appStyles.checkBoxStyle, { width: '100%', alignItems: 'center', justifyContent: 'center' }]} >


                  <TouchableOpacity style={[appStyles.feedbackButtonStyle, { margin: 5 }]} onPress={() => props.showReCitizenRegisterCancel()} >
                    <Text style={[appStyles.buttonText, { fontSize: 16 }]}>{global.stringsToRender.cancel}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={[appStyles.feedbackButtonStyle, { margin: 5 }]}
                    onPress={() => props.showReCitizenRegisterSubmit()}
                  >
                    <Text style={[appStyles.buttonText, { fontSize: 16 }]}>{global.stringsToRender.submit}</Text>
                  </TouchableOpacity>
                </View>
              </View>

            </ScrollView>
          </View>

        </View>

      </View>
  </KeyboardAvoidingView>


    </Modal>
  )
}

export default React.memo(CitizenRegisterModal);