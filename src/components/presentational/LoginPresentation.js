import React, { useState } from 'react'; // Make sure useState is imported
import { Modal, StatusBar, Text, View, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// Packages within the application
import DeptTitleView from '../../views/DeptTitleView';
import FooterView from '../../views/FooterView';
import HeaderView from '../../views/HeaderView';
import { styles } from '../../styles/DeptLoginStyleSheet.js';
import { appStyles } from '../../styles/DeptPgrsStyles.js';
import colors from '../../res/colors';

const LoginPresentation = (props) => {
  // State for language updates
  const [languageUpdated, setLanguageUpdated] = useState(true);

  const updateHandler = () => {
    // This will force a re-render when the language is updated
    setLanguageUpdated(!languageUpdated);
  };

  return (
    <View style={appStyles.container}>
      <StatusBar hidden={true} />
      <HeaderView updateHandler={updateHandler} />

      <View style={appStyles.layoutSubHeader}>
        <Text style={appStyles.subTextStyle}></Text>
        <TouchableOpacity onPress={props.departmentLoginClicked}>
          <Text style={appStyles.changeLoginButtonStyle}>{global.stringsToRender.department}</Text>
        </TouchableOpacity>
      </View>

      <LinearGradient
        style={[appStyles.ImageBackgroundStyle, { flex: 1 }]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        // colors={['#1a89ad','#343e78']}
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
          paddingTop: '20%'
        }}>{global.stringsToRender.citizen_login}</Text>

        {props.isLogingIn ? (
          <ActivityIndicator
            color={colors.activity_indicator}
            animating={true}
            size="large"
            style={appStyles.activityIndicatorStyle}
          />
        ) : (
          <View style={{ flex: 0.6, width: '90%', justifyContent: 'center' }}>
            <View style={styles.loginBackground}>
              <Text style={[appStyles.textStyle, { color: '#5851DB' }]}>
                {global.stringsToRender.mobile_number}<Text style={{ color: 'red' }}>*</Text>
              </Text>
              <View style={appStyles.inputView}>
                <TextInput
                  style={appStyles.inputText}
                  keyboardType='numeric'
                  maxLength={10}
                  value={props.mobileNumber}
                  editable={props.mobileNumberEditable}
                  placeholder={global.stringsToRender.enter_mobile_number}
                  placeholderTextColor={colors.placeholder_text}
                  onChangeText={(text) => {
                  const cleaned = text.replace(/[^0-9]/g, '');
                  if (cleaned === '' || /^[6-9]/.test(cleaned)) {
                    props.onMobileNumberChanged(cleaned);
                  }
                }}
                />
              </View>

              {!props.isSendOtpDisable && (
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
                      value={props.enteredOtp}
                      autoCorrect={false}
                      placeholder={global.stringsToRender.enter_OTP}
                      placeholderTextColor={colors.placeholder_text}
                      onChangeText={props.setEnteredOtp}
                    />
                  </View>
                  <View style={appStyles.ArrangeRow}>
                    <TouchableOpacity disabled={props.resentOtpDisabled} onPress={props.resendButton}
                      style={[{ width: "60%", opacity: props.resentOtpDisabled ? 0.5 : 1 }]} >
                      <Text style={[styles.resentOtp, { color: '#5851DB', fontWeight: 'bold' }]}>{global.stringsToRender.resend_OTP}</Text>
                    </TouchableOpacity>
                    <Text style={styles.resentOtp}> 00:{props.timer} </Text>
                  </View>
                  <TouchableOpacity style={appStyles.ButtonStyle} onPress={props.userLoginButton}>
                    <Text style={appStyles.buttonText}>{global.stringsToRender.login}</Text>
                  </TouchableOpacity>
                </>
              )}

              <View style={styles.newUserViewStyle}>
                <Text style={{ marginRight: 20 }}>{global.stringsToRender.new_user}</Text>
                <TouchableOpacity disabled={props.resentOtpDisabled}>
                  <Text style={styles.newUserTextStyle} onPress={() => props.navigate('CitizenInformation')}>
                    {global.stringsToRender.register_now}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        <FooterView />
      </LinearGradient>
    </View>
  );
};

export default LoginPresentation;
