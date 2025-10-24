// Dependencies
import React, { useState } from 'react';
import {
  Modal,
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

// Packages within the application
import colors from '../../res/colors';
import { appStyles } from '../../styles/pgrsStyles.js';
import { styles } from '../../styles/CitizenInformationStyle.js';
import SendOtpView from '../../views/SendOtpView';
import HeaderView from '../../views/HeaderView';
import FooterView from '../../views/FooterView';
import CitizenRegisterModal from '../../views/CitizenRegisterModal.js';

// Grievance Feedback UI
const CitizenInformationPresent = (props) => {
  const modalBackgroundStyle = {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  };

  const innerContainerTransparentStyle = {
    backgroundColor: '#fff',
    padding: 20,
  };

  // Render the item for the ID proof selection
  const renderItem = ({ item }) => {
    const imagePath = item.label === props.selectedId
      ? require('../../assets/images/rb_selected.png')
      : require('../../assets/images/rb_unselected.png');

    return (
      <TouchableOpacity
        onPress={() => props.onSelectIdProofType(item)}
        style={styles.radioButtonIcon}
      >
        <Image style={{ width: 30, height: 30 }} source={imagePath} />
        <Text style={appStyles.title}>{item.value}</Text>
      </TouchableOpacity>
    );
  };

  // Render the item for the multi-record selection
  const multiRecordRenderItem = ({ item, index }) => (
    <TouchableOpacity
      onPress={() => props.onSelectMultiRecordItem(item, index)}
      style={appStyles.item}
    >
      <Text style={appStyles.modalText}>{global.stringsToRender.name}</Text>
      <Text style={appStyles.title}>{item.MEMBER_NAME_ENG}</Text>
      <Text style={appStyles.modalText}>{global.stringsToRender.dob}</Text>
      <Text style={appStyles.title}>{item.MBR_DOB}</Text>
      <Text style={appStyles.modalText}>{global.stringsToRender.gender}</Text>
      <Text style={appStyles.title}>{item.MBR_GENDER}</Text>
    </TouchableOpacity>
  );

  const [languageUpdated, setLanguageUpdated] = useState(true);

  const updateHandler = () => {
    setLanguageUpdated(!languageUpdated);
  };

  return (
    <View style={appStyles.container}>
      {/* Multi Record Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={props.showMultiRecord}
        onRequestClose={() => props.setShowMultiRecord(!props.showMultiRecord)}
      >
        <View style={[appStyles.centeredView, modalBackgroundStyle]}>
          <View style={[appStyles.modalView, innerContainerTransparentStyle]}>
            <Text style={appStyles.modalText}>
              {global.stringsToRender.please_select_from_the_list}
            </Text>
            <FlatList
              data={props.memberModelDetails}
              renderItem={multiRecordRenderItem}
              keyExtractor={(item) => item.label}
            />
          </View>
        </View>
      </Modal>

      {/* Send OTP View */}
      <SendOtpView
        navigate={props.navigate}
        backpressed={props.backpressed}
        setShowSendOtpView={props.setShowSendOtpView}
        isSendotpIn={props.isSendotpIn}
        onMobileNumberChanged={props.onMobileNumberChanged}
        mobileNumberEditable={props.mobileNumberEditable}
        isSendOtpDisable={props.isSendOtpDisable}
        showSendOtpView={props.showSendOtpView}
        mobileNumber={props.mobileNumber}
        setMobileNumber={props.setMobileNumber}
        onPressSendOtp={props.onPressSendOtp}
        resentOtpDisabled={props.resentOtpDisabled}
        showEnterOtpView={props.showEnterOtpView}
        setOtp={props.setOtp}
        timer={props.timer}
        resendButton={props.resendButton}
        verifyOtp={props.verifyOtp}
      />

      {/* Citizen Register Modal */}
      <CitizenRegisterModal
        showReCitizenRegister={props.showReCitizenRegister}
        setshowReCitizenRegister={props.setshowReCitizenRegister}
        mobileNumber={props.mobileNumber}
        showReCitizenRegisterCancel={props.showReCitizenRegisterCancel}
        setOtp={props.setOtp}
        showReCitizenRegisterSubmit={props.showReCitizenRegisterSubmit}
        timer={props.timer}
        resendButton={props.resendButton}
        cancelClicked={props.cancelClicked}
        resentOtpDisabled={props.resentOtpDisabled}
      />

      {/* Header and Citizen Identification */}
      <HeaderView updateHandler={updateHandler}></HeaderView>
      <View style={appStyles.layoutSubHeader}>
        <Text style={appStyles.subTextStyle}>
          {global.stringsToRender.citizen_identification}
        </Text>
      </View>

      {/* Loading Indicator or ID Proof Selection */}
      {props.isGettingCitizenInfo ? (
        <ActivityIndicator
          color={colors.activity_indicator}
          animating={true}
          size="large"
          style={appStyles.activityIndicatorStyle}
        />
      ) : (
        <>
          <Text>
            {global.stringsToRender.please_choose_one_of_the_following_id_proof_types}
          </Text>
          <SafeAreaView style={styles.containerFL}>
            <FlatList
              data={props.data}
              renderItem={renderItem}
              scrollEnabled={false}
              keyExtractor={(item) => item.label}
              extraData={props.selectedId}
            />
          </SafeAreaView>

          {/* Conditional rendering for Other ID Proof and Enter ID Proof Modals */}
          {props.showOtherIdProof && (
            <>
              <Text style={styles.otherIdTitleText}>
                {global.stringsToRender.please_select_other_id_proof}
              </Text>
              <Picker
                style={styles.pickerItemStyle}
                selectedValue={props.selectedValue}
                onValueChange={(itemValue) => props.onSelectIdProofType(itemValue)}
              >
                <Picker.Item label="Select Other Ids" value="OtherIds" />
                <Picker.Item label="PAN Card" value="PAN Card" />
                <Picker.Item label="Ration Card" value="Ration Card" />
                <Picker.Item label="Old Age Pensioner Id" value="Old Age Pensioner Id" />
                <Picker.Item label="Fruits Id" value="Fruits Id" />
                <Picker.Item label="Labour Id" value="Labour Id" />
                <Picker.Item label="MGNREGA Job Card" value="MGNREGA Job Card" />
              </Picker>
            </>
          )}

          {props.showEnterIdProof && (
            <Modal
              animationType="slide"
              transparent={true}
              onRequestClose={() => {
                Alert.alert('Modal has been closed.');
              }}
            >
              <View style={[appStyles.centeredView, modalBackgroundStyle]}>
                <View style={[appStyles.modalView, innerContainerTransparentStyle]}>
                  <View style={appStyles.ArrangeRow}>
                    <Text style={styles.otpModalText}>
                      {global.stringsToRender.please_enter}
                    </Text>
                    <Text style={styles.otpModalText}>{props.selectedIdType}</Text>
                  </View>
                  <View style={appStyles.modalInputView}>
                    <TextInput
                      onChangeText={enteredIdNumber => props.setEnteredIdNumber(enteredIdNumber)}
                    />
                  </View>
                  <View style={appStyles.ArrangeRow}>
                    <TouchableOpacity
                      style={{ ...styles.openButton, backgroundColor: '#d39e00', marginRight: 20 }}
                      onPress={props.verifyCitizenData}
                    >
                      <Text style={appStyles.buttonText}>{global.stringsToRender.verify}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={{ ...styles.openButton, backgroundColor: '#d39e00', marginLeft: 20 }}
                      onPress={() => props.setShowEnterIdProof(false)}
                    >
                      <Text style={appStyles.buttonText}>{global.stringsToRender.cancel}</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </Modal>
          )}
        </>
      )}

      {/* Proceed Button */}
      <TouchableOpacity
        style={[appStyles.ButtonStyle, { width: '40%', alignSelf: 'center' }]}
        onPress={props.proceedClicked}
      >
        <Text style={appStyles.buttonText}>{global.stringsToRender.proceed}</Text>
      </TouchableOpacity>

      <FooterView />
    </View>
  );
};

export default CitizenInformationPresent;
