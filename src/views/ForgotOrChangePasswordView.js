//dependencies
import React from 'react';
import { Modal, Text, View, Dimensions,StyleSheet,TouchableHighlight, ScrollView,TextInput, TouchableOpacity, Image, ImageBackground, ActivityIndicator} from 'react-native';

//packages within the application
import { appStyles} from '../styles/pgrsStyles.js';
import { styles} from '../styles/RegistrationStyleSheet.js';
import strings from '../res/strings';
import colors from '../res/colors';

//department ForgotOrChangePasswordView
const ForgotOrChangePasswordView = (props) => {
  const width = Dimensions.get("window").width;
  var modalBackgroundStyle = {backgroundColor: 'rgba(0, 0, 0, 0.5)'};
  var innerContainerTransparentStyle = {backgroundColor: '#fff', padding: 20};
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={props.forgotChosePasswordVisible}
      onRequestClose={() => {
        Alert.alert("Modal has been closed.");
    }}>
    <View style={[appStyles.centeredViewOtp, modalBackgroundStyle ]}>
      <View style={[appStyles.modalViewOtp, innerContainerTransparentStyle ]}>
      <Text style={styles.passwordModalText}></Text>
        <Text style={styles.passwordModalText}>{strings.enter_new_password}<Text style={{color: 'red'}}>*</Text></Text>
        <View style={appStyles.modalInputView} >
          <TextInput
          secureTextEntry={true}
          placeholder={strings.enter_password}
          placeholderTextColor={colors.placeholder_text}
            onChangeText={newPassword => props.setNewPassword(newPassword)}/>
        </View>
          <Text style={styles.passwordModalText}>{strings.re_enter_new_password}<Text style={{color: 'red'}}>*</Text></Text>
          <View style={appStyles.modalInputView} >
            <TextInput
            secureTextEntry={true}
            placeholder={'Re enter password'}
            placeholderTextColor={colors.placeholder_text}
              onChangeText={confirmPassword => props.setConfirmPassword(confirmPassword)}/>
              </View>
        <TouchableHighlight
          style={appStyles.ButtonStyle}
          onPress={() => {
          props.confirmPasswordClick();
          }}>
          <Text style={appStyles.buttonText}>{strings.confirm}</Text>
        </TouchableHighlight>
<Text style={styles.passwordModalText}>Password Rules<Text style={{color: 'red'}}>*</Text></Text>
<Text style={{alignSelf:'flex-start'}}>* At least 8 characters</Text>
<Text style={{alignSelf:'flex-start'}}>* At least one uppercase letter</Text>
<Text style={{alignSelf:'flex-start'}}>* At least one numbers</Text>
<Text style={{alignSelf:'flex-start'}}>* At least one special character</Text>
      </View>
    </View>
    </Modal>
   )
 }
 export default ForgotOrChangePasswordView
