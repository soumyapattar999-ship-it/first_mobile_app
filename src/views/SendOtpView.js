import React from 'react';
import {
  Modal,
  Text,
  View,
  Dimensions,
  StyleSheet,
  TouchableHighlight,
  TextInput,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';

// Packages within the application
import { appStyles } from '../styles/pgrsStyles.js';
import { styles } from '../styles/CitizenInformationStyle.js';
import colors from '../res/colors';

// Department SendOtpView
const SendOtpView = ({ 
  showSendOtpView, 
  backpressed, 
  isSendotpIn, 
  mobileNumber, 
  mobileNumberEditable, 
  onMobileNumberChanged, 
  isSendOtpDisable, 
  onPressSendOtp, 
  showEnterOtpView, 
  setOtp, 
  resendButton, 
  resentOtpDisabled, 
  timer, 
  verifyOtp 
}) => {
  const width = Dimensions.get("window").width;
  const modalBackgroundStyle = { backgroundColor: 'rgba(0, 0, 0, 0.5)' };
  const innerContainerTransparentStyle = { backgroundColor: '#fff', padding: 20 };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showSendOtpView}
      onRequestClose={backpressed}
    >
      <View style={[appStyles.centeredViewOtp, modalBackgroundStyle]}>
        <View style={[appStyles.modalViewOtp, innerContainerTransparentStyle]}>
          {isSendotpIn ? (
            <ActivityIndicator
              color={colors.activity_indicator}
              animating={true}
              size="large"
              style={appStyles.activityIndicatorStyle}
            />
          ) : (
            <>
              <Text style={styles.otpModalText}>{global.stringsToRender.mobile_number}</Text>
              <View style={appStyles.modalInputView}>
                <TextInput
                  value={mobileNumber}
                  maxLength={10}
                  keyboardType='numeric'
                  editable={mobileNumberEditable}
                  placeholder={global.stringsToRender.enter_mobile_number}
                  placeholderTextColor={colors.placeholder_text}
                  // onChangeText={onMobileNumberChanged}
                  onChangeText={(text) => {
                  const cleaned = text.replace(/[^0-9]/g, '');
                  if (cleaned === '' || /^[6-9]/.test(cleaned)) {
                   onMobileNumberChanged(cleaned);
                  }
                }}
                />
              </View>
              {!isSendOtpDisable && (
                <TouchableHighlight
                  style={appStyles.ButtonStyle}
                  onPress={onPressSendOtp}
                >
                  <Text style={styles.modalButtonText}>{global.stringsToRender.send_OTP}</Text>
                </TouchableHighlight>
              )}
              {showEnterOtpView && (
                <>
                  <Text style={styles.otpModalText}>{global.stringsToRender.enter_OTP}</Text>
                  <View style={appStyles.modalInputView}>
                    <TextInput
                      keyboardType='numeric'
                      onChangeText={setOtp}
                    />
                  </View>
                  <View style={appStyles.ArrangeRow}>
                    <TouchableOpacity
                      disabled={resentOtpDisabled}
                       style={[
                          styles.resendTouchableHighlightStyle,
                          { opacity: resentOtpDisabled ? 0.3 : 1 }
                        ]}
                      onPress={resendButton}
                    >
                      <Text style={[styles.resendTextStyle, { color: '#5851DB', fontWeight: 'bold' }]}>{global.stringsToRender.resend_OTP}</Text>
                    </TouchableOpacity>
                    <Text style={styles.resentOtp}> 00:{timer} </Text>
                  </View>
                  <TouchableOpacity
                    style={appStyles.ButtonStyle}
                    onPress={verifyOtp}
                  >
                    <Text style={styles.modalButtonText}>{global.stringsToRender.verify}</Text>
                  </TouchableOpacity>
                </>
              )}
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

export default SendOtpView;
