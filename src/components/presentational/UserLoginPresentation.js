// Dependencies
import React, { useState } from 'react'; // Ensure useState is imported
import { Modal, StatusBar, Text, View, TextInput, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// Packages within the application
import DeptTitleView from '../../views/DeptTitleView';
import HeaderView from '../../views/HeaderView';
import FooterView from '../../views/FooterView';
import { styles } from '../../styles/DeptLoginStyleSheet.js';
import { appStyles } from '../../styles/DeptPgrsStyles.js';
import colors from '../../res/colors';

// Department login UI
const UserLoginPresentation = (props) => {
  const modalBackgroundStyle = { backgroundColor: 'rgba(0, 0, 0, 0.5)' };
  const innerContainerTransparentStyle = { backgroundColor: '#fff', padding: 20 };
  const [languageUpdated, setLanguageUpdated] = useState(false);

  const updateHandler = () => {
    setLanguageUpdated(!languageUpdated);
  };

  return (
    <View behavior="padding" style={appStyles.container}>
      <StatusBar hidden={true} />
      <HeaderView updateHandler={updateHandler} />

      <View style={appStyles.layoutSubHeader}>
        <Text style={appStyles.subTextStyle}></Text>
        <TouchableOpacity onPress={props.citizenLoginClicked}>
          <Text style={[appStyles.changeLoginButtonStyle]}>{global.stringsToRender.citizen}</Text>
        </TouchableOpacity>
      </View>

      <LinearGradient
        style={[appStyles.ImageBackgroundStyle, { flex: 1 }]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        colors={['#5851DB', '#f79463']}
      >
        <Text style={{
          color: "#fff",
          fontWeight: "bold",
          fontSize: 18,
          justifyContent: 'center',
          alignItems: 'center',
          alignSelf: 'center',
          textDecorationLine: 'underline',
          paddingTop:'18%'
        }}>
          {global.stringsToRender.department_login}
        </Text>

        {props.isDeptLogingIn ? (
          <ActivityIndicator
            color='blue'
            animating={true}
            size="large"
            style={appStyles.activityIndicatorStyle}
          />
        ) : (
          <>
            <View style={{ flex: 0.6, marginTop:60, width: '90%' }}>
              <View style={styles.loginBackground}>
                <Text style={[appStyles.textStyle, { color:'#5851DB' }]}>
                  {global.stringsToRender.mobile_number}<Text style={{ color: 'red' }}>*</Text>
                </Text>

                <View style={appStyles.inputView}>
                  <TextInput
                    style={appStyles.inputText}
                    keyboardType='numeric'
                    defaultValue={props.mobileNumber}
                    editable={props.mobileNumberEditable}
                    placeholder={global.stringsToRender.enter_mobile_number}
                    placeholderTextColor={colors.placeholder_text}
                    onChangeText={props.onMobileNumberChanged}
                  />
                </View>

                {props.isSendOtpDisable ? (
                  <Text></Text>
                ) : (
                  <TouchableOpacity style={[appStyles.ButtonStyle, { width: "60%" }]} onPress={props.sendOtpButton}>
                    <Text style={appStyles.buttonText}>{global.stringsToRender.send_OTP}</Text>
                  </TouchableOpacity>
                )}

                {props.isOtpSent && (
                  <>
                    <Text style={[appStyles.textStyle, { color: '#5851DB' }]}>
                      {global.stringsToRender.enter_OTP} <Text style={{ color: 'red' }}>*</Text>
                    </Text>

                    <View style={appStyles.inputView}>
                      <TextInput
                        style={appStyles.inputText}
                        keyboardType='numeric'
                        defaultValue={props.enteredOtp}
                        autoCorrect={false}
                        placeholder={global.stringsToRender.enter_OTP}
                        placeholderTextColor={colors.placeholder_text}
                        onChangeText={props.setEnteredOtp}
                      />
                    </View>
                    
                    <View style={appStyles.ArrangeRow}>
                      <TouchableOpacity disabled={props.resentOtpDisabled} onPress={props.resendButton}
                      style={[{ width: "60%", opacity: props.resentOtpDisabled ? 0.5 : 1 }]}>
                        <Text style={[styles.resentOtp, { color: '#5851DB',fontWeight:'bold' }]}>{global.stringsToRender.resend_OTP}</Text>
                      </TouchableOpacity>
                      <Text style={styles.resentOtp}> 00:{props.timer} </Text>
                    </View>

                    <TouchableOpacity style={appStyles.ButtonStyle} onPress={props.userLoginButton}>
                      <Text style={appStyles.buttonText}>{global.stringsToRender.login}</Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            </View>
          </>
        )}

        {/* Uncomment if you want to use the Modal */}
        {/* 
        <Modal
          animationType="slide"
          transparent={true}
          visible={props.showOtpModal}
          onRequestClose={() => {}}>
          <View style={[styles.centeredView, modalBackgroundStyle]}>
            <View style={[styles.modalView, innerContainerTransparentStyle]}>
              <Text style={[appStyles.textStyle, { fontSize: 20, alignSelf: 'center', justifyContent: 'center' }]}>
                {props.enteredOtp}
              </Text>
              <Text style={styles.resentOtp}>Login in: 00:{props.loginTimer} </Text>
              <TouchableOpacity style={appStyles.ButtonStyle} onPress={() => props.loginCancelled(!props.showOtpModal)}>
                <Text style={appStyles.buttonText}>{global.stringsToRender.cancel}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
        */}

        <FooterView />
      </LinearGradient>
    </View>
  );
}

export default UserLoginPresentation;
