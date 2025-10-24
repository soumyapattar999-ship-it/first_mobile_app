//dependencies
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, Button, Modal, useColorScheme, FlatList, ScrollView, Dimensions, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import CheckBox from '@react-native-community/checkbox';
import PagerView from 'react-native-pager-view';
import StepIndicator from 'react-native-step-indicator';
import Icon from 'react-native-vector-icons/FontAwesome';

//packages within the application
import { appStyles } from '../../styles/pgrsStyles.js';
import { styles } from '../../styles/GrievanceSubmissionStylesheet.js';
import DisclaimerModal from '../../views/DisclaimerModal';
import HeaderDrawerView from '../../views/HeaderDrawerView';
import HeaderView from '../../views/HeaderView';
import FooterView from '../../views/FooterView';
import MapView from '../../views/MapView';
import Strings from '../../res/Stringindex';
import FileUpload from '../../util/FileUpload';
import { PRESENT_ADDRESS, OTHER_ADDRESS, CREATION_MODE } from '../../constants/Constants';

//Grievance Submission ui
const GrievanceSubmitPresentation = (props) => {
  const theme = useColorScheme();
  // const [next, setNext] = useState(true);
  const imageContainerRef = useRef();
  const [selectedPhotos, setSelectedPhotos] = useState([]);
  const [uploadedPhotoInfo, setUploadedPhotoInfo] = useState([]);

  var modalBackgroundStyle = { backgroundColor: 'rgba(0, 0, 0, 0.5)' };
  var innerContainerTransparentStyle = { backgroundColor: '#fff', padding: 20 };

  const labels = [global.stringsToRender.personal_information, global.stringsToRender.location_grievance,
  global.stringsToRender.grievance_information, global.stringsToRender.upload_doc, global.stringsToRender.grievance_details];

  const customStyles = {
    stepIndicatorSize: 25,
    currentStepIndicatorSize: 30,
    separatorStrokeWidth: 2,
    currentStepStrokeWidth: 3,
    stepStrokeCurrentColor: '#fe7013',
    // stepStrokeCurrentColor: '#cd9c04',
    stepStrokeWidth: 3,
    stepStrokeFinishedColor: '#fe7013',
    // stepStrokeFinishedColor: '#cd9c04',
    stepStrokeUnFinishedColor: '#aaaaaa',
    separatorFinishedColor: '#fe7013',
    // separatorFinishedColor:'#cd9c04',
    separatorUnFinishedColor: '#aaaaaa',
    stepIndicatorFinishedColor: '#fe7013',
    // stepIndicatorFinishedColor:'#cd9c04',
    stepIndicatorUnFinishedColor: '#ffffff',
    stepIndicatorCurrentColor: '#ffffff',
    stepIndicatorLabelFontSize: 13,
    currentStepIndicatorLabelFontSize: 13,
    stepIndicatorLabelCurrentColor: '#fe7013',
    // stepIndicatorLabelCurrentColor: '#cd9c04',
    stepIndicatorLabelFinishedColor: '#ffffff',
    stepIndicatorLabelUnFinishedColor: '#aaaaaa',
    labelColor: '#999999',
    labelSize: 13,
    currentStepLabelColor: '#fe7013'
    // currentStepLabelColor: '#cd9c04'
  }
  // State for language updates
  const [languageUpdated, setLanguageUpdated] = useState(true);

  const updateHandler = () => {
    // This will force a re-render when the language is updated
    setLanguageUpdated(!languageUpdated);
  };
  return (
    <View style={{ flex: 1 }}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={props.keywordModalVisible}
        onRequestClose={() => {
          props.searchGrievanceKeyword();
          //props({keywordModalVisible:!props.keywordModalVisible});
        }}>
        <HeaderView
          navigation={props.navigation}
          updateHandler={updateHandler}></HeaderView>
        <MapView></MapView>
      </Modal>
      <DisclaimerModal
        showDisclaimer={props.showDisclaimer}
        setShowDisclaimer={props.setShowDisclaimer}
        isDisclaimerAgreed={props.isDisclaimerAgreed}
        setIsDisclaimerAgreed={props.setIsDisclaimerAgreed}
        disclaimerSubmitClicked={props.disclaimerSubmitClicked}
        disclaimerCancelClicked={props.disclaimerCancelClicked}></DisclaimerModal>
      <Modal
        animationType="slide"
        // visible={props.successMessageModal}
        visible={props.successMessageModal}
        transparent={true}
        // onRequestClose={() => { props.successOkClick() }}
        >
        <View style={[appStyles.centeredViewOtp, modalBackgroundStyle]}>
          <View style={[appStyles.modalViewOtp, innerContainerTransparentStyle]}>
            <Text style={styles.otpModalText}>{global.stringsToRender.grievance_saved_msg}</Text>
            <Text style={styles.otpModalText}>{global.stringsToRender.grievance_id}: {props.newGrievanceId}</Text>
            <TouchableOpacity style={appStyles.ButtonStyle} onPress={() => props.successOkClick()} >
              <Text style={appStyles.buttonText}>{global.stringsToRender.ok}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <HeaderDrawerView
        navigation={props.navigation}
        updateHandler={updateHandler}></HeaderDrawerView>
      <View style={appStyles.layoutSubHeader} >
        <Text style={appStyles.subTextStyle}>{global.stringsToRender.new_grievance_registration}</Text>
      </View>

      <StepIndicator
        customStyles={customStyles}
        stepCount={5}
        currentPosition={props.currentPosition}
        labels={labels} />
      <PagerView style={{
        flex: 1,
        backgroundColor: 'blue'
      }}
        initialPage={props.initialPage}
        ref={(pagerView) => { global.pagerView = pagerView }}
        scrollEnabled={false}>
        <View style={[appStyles.containerSV, { width: Dimensions.get("window").width }]} key="1">
          <ScrollView contentContainerStyle={[appStyles.containerSV, { width: Dimensions.get("window").width }]}>
            <Text style={appStyles.textStyle}>{global.stringsToRender.anonymousNote}</Text>
            <View style={appStyles.checkBoxStyle} >
              <CheckBox
                value={props.isAnonymousChecked}
                onValueChange={(isAnonymousChecked) => props.setIsAnonymousChecked(isAnonymousChecked)}

                style={styles.checkbox} />
              <Text style={styles.genderCBTextStyle}>{global.stringsToRender.yes}</Text>
              <CheckBox
                value={props.isNotAnonymousChecked}
                onValueChange={(isNotAnonymousChecked) => props.setIsNotAnonymousChecked(!isNotAnonymousChecked)}
                style={styles.checkbox} />
              <Text style={styles.genderCBTextStyle}>{global.stringsToRender.no}</Text>
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.complainant_name} <Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.inputView} >
              <TextInput style={appStyles.inputText}
                placeholder={global.stringsToRender.complainant_name}
                value={props.userName}
                editable={false}
                placeholderTextColor="#D3D3D3"
                onChangeText={userName => props.setUserName(userName)} />
            </View>

            <Text style={appStyles.textStyle}>{global.stringsToRender.father_spouse_name} <Text style={{ color: 'red' }}></Text></Text>
            <View style={appStyles.inputView} >
              <TextInput style={appStyles.inputText}
                placeholder={global.stringsToRender.enter_father_spouse_name}

                value={props.fatherSpouseName}
                placeholderTextColor="#D3D3D3"
                editable={false}
                onChangeText={fatherSpouseName => props.setFatherSpouseName(fatherSpouseName)} />
            </View>

            <Text style={appStyles.textStyle}>{global.stringsToRender.mobile_number} <Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.inputView} >
              <TextInput style={appStyles.inputText}
                placeholder={global.stringsToRender.enter_mobile_number}
                editable={false}
                value={props.mobileNumber}
                placeholderTextColor="#D3D3D3"
                onChangeText={mobileNumber => props.setMobileNumber(mobileNumber)} />
            </View>
            {/* <Text style={appStyles.textStyle}>{global.stringsToRender.individual}/{global.stringsToRender.community}? <Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.checkBoxStyle} >
              <CheckBox
                value={props.isIndividualChecked}
                onValueChange={(isIndividualChecked) => props.setIndividualChecked(!isIndividualChecked)}
                style={styles.checkbox} />
              <Text style={styles.genderCBTextStyle}>{global.stringsToRender.individual}</Text>
              <CheckBox
                value={props.isCommunityChecked}
                onValueChange={(isCommunityChecked) => props.setCommunityChecked(isCommunityChecked)}

                style={styles.checkbox} />
              <Text style={styles.genderCBTextStyle}>{global.stringsToRender.community}</Text>
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.priority} <Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.pickerInputView} >
              <Picker
                multiline={true}
                numberOfLines={3}
                style={{ height: 50, width: "90%" }}
                selectedValue={props.selectedPriority}
                onValueChange={(value, itemPosition) => (props.setSlectedPriority(value, itemPosition))}
              >
                <Picker.Item label={global.stringsToRender.low} value={3} />
                <Picker.Item label={global.stringsToRender.medium} value={2} />
                <Picker.Item label={global.stringsToRender.high} value={1} />
              </Picker>
            </View> */}

            <TouchableOpacity style={[appStyles.ButtonStyle, { width: '30%' }]} onPress={() => props.onPageChange(1, 1)} >
              <Text style={appStyles.buttonText}>{global.stringsToRender.next}</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
        <View style={[appStyles.containerSV, { width: Dimensions.get("window").width }]} key="2">
          <ScrollView contentContainerStyle={[appStyles.containerSV, { width: Dimensions.get("window").width }]}>
            <Text style={appStyles.textStyle}>{global.stringsToRender.request_current_other}<Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.checkBoxStyle} >
              <CheckBox
                value={props.isCurrentChecked}
                onValueChange={(isCurrentChecked) => props.setCurrentChecked(!isCurrentChecked)}
                // tintColors={{ true: '', false: theme === 'dark' ? '#000' : '#000' }}
                style={styles.checkbox} />
              <Text style={styles.genderCBTextStyle}>{global.stringsToRender.current}</Text>
              <CheckBox
                value={props.isOtherChecked}
                onValueChange={(isOtherChecked) => props.setOtherChecked(!isOtherChecked)}
                // tintColors={{ true: '#007AFF', false: theme === 'dark' ? '#000' : '#000' }}
                style={styles.checkbox} />
              <Text style={styles.genderCBTextStyle}>{global.stringsToRender.other}</Text>
            </View>
            {props.isCurrentChecked ? <React.Fragment>
              <Text style={appStyles.textStyle}>{global.stringsToRender.district} <Text style={{ color: 'red' }}>*</Text></Text>
              <View style={appStyles.inputView} >
                {global.stringsToRender === Strings['string_kn'] && props.presentSelectedDistrictKn !== null ?
                  <TextInput style={appStyles.inputText}
                    editable={false}
                    selectTextOnFocus={false}
                    value={props.presentSelectedDistrictKn}
                  /> :
                  <TextInput style={appStyles.inputText}
                    editable={false}
                    selectTextOnFocus={false}
                    value={props.presentSelectedDistrict}
                  />}

              </View>
              <Text style={appStyles.textStyle}>{global.stringsToRender.taluk} <Text style={{ color: 'red' }}>*</Text></Text>
              <View style={appStyles.inputView} >
                {global.stringsToRender === Strings['string_kn'] && props.presentSelectedTalukKn !== null ?
                  <TextInput style={appStyles.inputText}
                    editable={false}
                    selectTextOnFocus={false}
                    value={props.presentSelectedTalukKn}
                  /> :
                  <TextInput style={appStyles.inputText}
                    editable={false}
                    selectTextOnFocus={false}
                    value={props.presentSelectedTaluk}
                  />}
              </View>
              <Text style={appStyles.textStyle}>{global.stringsToRender.gram_panchayat}</Text>
              {/* <View style={appStyles.inputView} > */}
                  <View style={appStyles.pickerInputView}>
                    <Picker
                      multiline={true}
                      numberOfLines={3}
                     selectedValue={
                      global.stringsToRender === Strings['string_kn']
                        ? props.presentSelectedGPKn
                        : props.presentSelectedGP
                    }
                      onValueChange={(value, itemPosition) => props.setSelectedGramPanchayat(value, itemPosition, PRESENT_ADDRESS)}
                      enabled={props.presentSelectedGPKn !== -1} 
                    >
                      <Picker.Item 
                        label={
                          props.presentSelectedGPKn === -1 
                            ? global.stringsToRender.select_gram_panchayat_first 
                            : global.stringsToRender.please_select_gram_panchayat
                        } 
                        value={-1} 
                      />
                      {props.gPPickerList(PRESENT_ADDRESS)}
                    </Picker>
                  </View>
                {/* {global.stringsToRender === Strings['string_kn'] && props.presentSelectedGPKn !== null ?
                  <TextInput style={appStyles.inputText}
                    editable={true}
                    selectTextOnFocus={false}
                    value={props.presentSelectedGPKn}
                  /> :
                  <TextInput style={appStyles.inputText}
                    editable={true}
                    selectTextOnFocus={false}
                    value={props.presentSelectedGP}
                  />} */}
              {/* </View> */}
              <Text style={appStyles.textStyle}>{global.stringsToRender.village}</Text>
              {/* <View style={appStyles.inputView} > */}

                <View style={appStyles.pickerInputView}>
                <Picker
                  multiline={true}
                  numberOfLines={3}
                     selectedValue={
                      global.stringsToRender === Strings['string_kn']
                        ? props.presentSelectedVillageKn
                        : props.presentSelectedVillage
                    }
                  onValueChange={(value, itemPosition) => props.setSelectedVillage(value, itemPosition, PRESENT_ADDRESS)}
                  enabled={props.presentSelectedVillageKn !== -1} 
                >
                  <Picker.Item 
                    label={
                      props.presentSelectedVillageKn === -1 
                        ? global.stringsToRender.select_gram_panchayat_first 
                        : global.stringsToRender.please_select_village
                    } 
                    value={-1} 
                  />
                  {props.villagePickerList(PRESENT_ADDRESS)}
                </Picker>
              </View>
                {/* {global.stringsToRender === Strings['string_kn'] && props.presentSelectedVillage !== null ?
                  <TextInput style={appStyles.inputText}
                    editable={false}
                    selectTextOnFocus={false}
                    value={props.presentSelectedVillageKn}
                  /> :
                  <TextInput style={appStyles.inputText}
                    editable={false}
                    selectTextOnFocus={false}
                    value={props.presentSelectedVillage}
                  />} */}
              {/* </View> */}
              {/* <Text style={appStyles.textStyle}>{global.stringsToRender.house_number} </Text>
              <View style={appStyles.inputView} >
                <TextInput style={appStyles.inputText}
                  value={props.houseNumber}
                  placeholderTextColor="#D3D3D3"
                  onChangeText={houseNumber => props.setHouseNumber(houseNumber)}
                />
              </View> */}
              <Text style={appStyles.textStyle}>{global.stringsToRender.street_address} </Text>
              <View style={appStyles.inputViewAddress} >
                <TextInput style={[appStyles.inputText, {flex:1, height: 120, textAlignVertical: 'top' }]}
                  value={props.streetAddress}
                  placeholderTextColor="#D3D3D3"
                  numberOfLines={4}
                    multiline={true}
                  onChangeText={streetAddress => props.setStreetAddress(streetAddress)}
                />
              </View>


              {/* <Text style={appStyles.textStyle}>{global.stringsToRender.locality} </Text>
              <View style={appStyles.inputView} >
                <TextInput style={appStyles.inputText}
                  value={props.locality}
                  placeholderTextColor="#D3D3D3"
                  onChangeText={locality => props.setLocality(locality)}
                />
              </View>
              <Text style={appStyles.textStyle}>{global.stringsToRender.landmark}</Text>
              <View style={appStyles.inputView} >
                <TextInput style={appStyles.inputText}
                  value={props.landmark}
                  placeholderTextColor="#D3D3D3"
                  onChangeText={landmark => props.setLandmark(landmark)}
                />
              </View> */}

              <Text style={appStyles.textStyle}>{global.stringsToRender.pin_code}</Text>
              <View style={appStyles.inputView} >
                <TextInput style={appStyles.inputText}
                  maxLength={6}
                  keyboardType='numeric'
                  editable={true}
                  selectTextOnFocus={false}
                  value={props.pinCOde}
                  placeholderTextColor="#D3D3D3"
                  onChangeText={pinCOde => props.setPinCOde(pinCOde)}
                />
              </View>
            </React.Fragment> : <React.Fragment>
              {/*  <Text style={[appStyles.textStyle, {alignSelf:'center'}]}>Get location from Map </Text>
          <TouchableOpacity style={appStyles.ButtonStyle} onPress={() => props.searchGrievanceKeyword()} >
            <Text style={appStyles.buttonText}>Show Map</Text>
          </TouchableOpacity> */}
              <Text style={appStyles.textStyle}>{global.stringsToRender.district} <Text style={{ color: 'red' }}>*</Text></Text>
              <View style={appStyles.pickerInputView} >
                <Picker
                  // dropdownIconColor={ theme === 'dark' ? '#000' : '#000'}
                  multiline={true}
                  numberOfLines={3}
                  // style={{ height: 50, width: "90%"  }}
                  style={{
                    height: 50,
                    width: '90%',
                    // color: theme === 'dark' ? '#000' : '#000', // Text color changes based on theme
                    // borderColor: theme === 'dark' ? '#000' : '#000',
                    // borderWidth: theme === 'dark' ? 1 : 1
                  }}
                  selectedValue={props.otherSelectedDistrict}
                  onValueChange={(value, itemPosition) => (props.setSelectedDistrict(value, itemPosition, OTHER_ADDRESS))}>
                  <Picker.Item label={global.stringsToRender.please_select_district} value={-1} />
                  {props.districtPickerList()}
                </Picker>
              </View>
              <Text style={appStyles.textStyle}>{global.stringsToRender.taluk} <Text style={{ color: 'red' }}>*</Text></Text>
              <View style={appStyles.pickerInputView} >
                <Picker
                  multiline={true}
                  numberOfLines={3}
                  style={{ height: 50, width: "90%", }}
                  selectedValue={props.otherSelectedTaluk}
                  onValueChange={(value, itemPosition) => (props.setSelectedTaluk(value, itemPosition, OTHER_ADDRESS))}>
                  <Picker.Item label={global.stringsToRender.please_select_taluk} value={-1} />
                  {props.talukPickerList(OTHER_ADDRESS)}
                </Picker>
              </View>
              <Text style={appStyles.textStyle}>{global.stringsToRender.gram_panchayat}</Text>
              <View style={appStyles.pickerInputView}>
                <Picker
                  multiline={true}
                  numberOfLines={3}
                  style={{ height: 50, width: "90%" }}
                  selectedValue={props.otherSelectedGP}
                  onValueChange={(value, itemPosition) => props.setSelectedGramPanchayat(value, itemPosition, OTHER_ADDRESS)}
                  enabled={props.otherSelectedGP !== -1} 
                >
                  {/* <Picker.Item 
                    label={
                      props.otherSelectedGP === -1 
                        ? global.stringsToRender.select_gram_panchayat_first 
                        : global.stringsToRender.please_select_gram_panchayat
                    } 
                    value={-1} 
                  /> */}
                  {props.gPPickerList(OTHER_ADDRESS)}
                </Picker>
              </View>

              {/* <View style={appStyles.pickerInputView} >
                <Picker
                  multiline={true}
                  numberOfLines={3}
                  style={{ height: 50, width: "90%", }}
                  selectedValue={props.otherSelectedGP}
                  onValueChange={(value, itemPosition) => (props.setSelectedGramPanchayat(value, itemPosition, OTHER_ADDRESS))}>
                  <Picker.Item label={global.stringsToRender.please_select_gram_panchayat} value={-1} />
                  {props.gPPickerList(OTHER_ADDRESS)}
                </Picker>
              </View> */}
              <Text style={appStyles.textStyle}>{global.stringsToRender.village} </Text>
                      <View style={appStyles.pickerInputView}>
                      <Picker
                        multiline={true}
                        numberOfLines={3}
                        style={{ height: 50, width: "90%" }}
                        selectedValue={props.otherSelectedVillage}
                        onValueChange={(value, itemPosition) => props.setSelectedVillage(value, itemPosition, OTHER_ADDRESS)}
                        enabled={props.otherSelectedVillage !== -1} 
                      >
                        <Picker.Item 
                          label={
                            props.otherSelectedVillage === -1 
                              ? global.stringsToRender.select_gram_panchayat_first 
                              : global.stringsToRender.please_select_village
                          } 
                          value={-1} 
                        />
                        {props.villagePickerList(OTHER_ADDRESS)}
                      </Picker>
                    </View>
              {/* <View style={appStyles.pickerInputView} >
                <Picker
                  multiline={true}
                  numberOfLines={3}
                  style={{ height: 50, width: "90%", }}
                  selectedValue={props.otherSelectedVillage}
                  onValueChange={(value, itemPosition) => (props.setSelectedVillage(value, itemPosition, OTHER_ADDRESS))}>
                  <Picker.Item label={global.stringsToRender.please_select_village} value={-1} />
                  {props.villagePickerList(OTHER_ADDRESS)}
                </Picker>
              </View> */}
              {/* <Text style={appStyles.textStyle}>{global.stringsToRender.house_number} </Text>
              <View style={appStyles.inputView} >
                <TextInput style={appStyles.inputText}
                  value={props.otherHouseNumber}
                  placeholderTextColor="#D3D3D3"
                  onChangeText={otherHouseNumber => props.setOtherHouseNumber(otherHouseNumber)}
                />
              </View> */}

                  <Text style={appStyles.textStyle}>{global.stringsToRender.street_address} </Text>
              <View style={appStyles.inputViewAddress} >
                <TextInput style={[appStyles.inputText, {flex:1, height: 120, textAlignVertical: 'top' }]}
                  value={props.otherStreetAddress}
                  placeholderTextColor="#D3D3D3"
                  numberOfLines={4}
                    multiline={true}
                  onChangeText={otherStreetAddress => props.setOtherStreetAddress(otherStreetAddress)}
                />
              </View>
{/* 
              <Text style={appStyles.textStyle}>{global.stringsToRender.street_address}</Text>
              <View style={appStyles.inputView} >
                <TextInput style={appStyles.inputText}
                  value={props.otherStreetAddress}
                  placeholderTextColor="#D3D3D3"
                  onChangeText={otherStreetAddress => props.setOtherStreetAddress(otherStreetAddress)}
                />
              </View>
              <Text style={appStyles.textStyle}>{global.stringsToRender.locality} </Text>
              <View style={appStyles.inputView} >
                <TextInput style={appStyles.inputText}
                  value={props.otherLocality}
                  placeholderTextColor="#D3D3D3"
                  onChangeText={otherLocality => props.setOtherLocality(otherLocality)}
                />
              </View>
              <Text style={appStyles.textStyle}>{global.stringsToRender.landmark}</Text>
              <View style={appStyles.inputView} >
                <TextInput style={appStyles.inputText}
                  value={props.otherLandmark}
                  placeholderTextColor="#D3D3D3"
                  onChangeText={otherLandmark => props.setOtherLandmark(otherLandmark)}
                />
              </View> */}

              <Text style={appStyles.textStyle}>{global.stringsToRender.pin_code}</Text>
              <View style={appStyles.inputView} >
                <TextInput style={appStyles.inputText}
                  maxLength={6}
                  keyboardType='numeric'
                  value={props.otherPinCode}
                  placeholderTextColor="#D3D3D3"
                  onChangeText={otherPinCode => props.setOtherPinCOde(otherPinCode)}
                />
              </View>
            </React.Fragment>}
            <View style={appStyles.ArrangeRow}>

              <TouchableOpacity style={[appStyles.ButtonStyle, { width: '30%', alignItems: 'center', justifyContent: 'center' }]} onPress={() => props.onPageChange(0, 0)} >
                <Text style={appStyles.buttonText}>{global.stringsToRender.previous}</Text>
              </TouchableOpacity>
              <Text style={{ flex: 0.4 }}></Text>
              <TouchableOpacity style={[appStyles.ButtonStyle, { width: '30%', alignSelf: 'flex-end' }]} onPress={() => props.onPageChange(2, 1)} >
                <Text style={appStyles.buttonText}>{global.stringsToRender.next}</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>

        <View style={[appStyles.containerSV, { width: Dimensions.get("window").width }]} key="3">
          <ScrollView contentContainerStyle={[appStyles.containerSV, { width: Dimensions.get("window").width }]}>


            <Text style={appStyles.textStyle}>{global.stringsToRender.department} <Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.pickerInputView} >
              <Picker
                multiline={true}
                numberOfLines={3}
                selectedValue={props.selectedDepartment}
                onValueChange={(value, itemPosition) => (props.setSelectedDepartment(value, itemPosition))}>
                <Picker.Item label={global.stringsToRender.select_department} value={-1} />
                {props.departmentPickerList()}
              </Picker>
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.line_department}<Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.pickerInputView}>
              <Picker
                multiline={true}
                numberOfLines={3}
                selectedValue={props.selectedCategory}
                onValueChange={(value, itemPosition) => (props.setSelectedCategory(value, itemPosition))}
              >
                <Picker.Item style={{ fontWeight: "bold" }} label={global.stringsToRender.select_line_department} value={-1} />
                {props.categoryPickerList()}
              </Picker>
            </View>

            <Text style={appStyles.textStyle}>{global.stringsToRender.service_name}<Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.pickerInputView} >
              <Picker
                multiline={true}
                numberOfLines={3}
                selectedValue={props.selectedSubCategory1}
                onValueChange={(value, itemPosition) => (props.setSelectedSubCategory1(value, itemPosition))}>
                <Picker.Item label={global.stringsToRender.select_service_name} value={-1} />
                {props.subCategory1PickerList()}
              </Picker>
            </View>
            <Text style={appStyles.textStyle}>{global.stringsToRender.grievance}<Text style={{ color: 'red' }}>*</Text></Text>
            <View style={appStyles.pickerInputView} >
              <Picker
                multiline={true}
                numberOfLines={3}
                selectedValue={props.selectedSubCategory2}
                onValueChange={(value, itemPosition) => (props.setSelectedSubCategory2(value, itemPosition))}>
                <Picker.Item label={global.stringsToRender.select_grievance} value={-1} />
                {props.subCategory2PickerList()}
              </Picker>
            </View>
            {props.subCategory3List.length || props.subCategory3ListVisible ? <React.Fragment>
              <Text style={appStyles.textStyle}>{global.stringsToRender.grievance_category}<Text style={{ color: 'red' }}>*</Text></Text>
              <View style={appStyles.pickerInputView} >
                <Picker
                  multiline={true}
                  numberOfLines={3}
                  selectedValue={props.selectedSubCategory3}
                  onValueChange={(value, itemPosition) => (props.setSelectedSubCategory3(value, itemPosition))}>
                  <Picker.Item label={global.stringsToRender.select_grievance_category} value={-1} />
                  {props.subCategory3PickerList()}
                </Picker>
              </View></React.Fragment> : <View></View>
            }
            {props.subCategory4List.length || props.subCategory4ListVisible ? <React.Fragment>
              <Text style={appStyles.textStyle}> {global.stringsToRender.grievance_sub_category}<Text style={{ color: 'red' }}>*</Text></Text>
              <View style={appStyles.pickerInputView} >
                <Picker
                  multiline={true}
                  numberOfLines={3}

                  selectedValue={props.selectedSubCategory4}
                  onValueChange={(value, itemPosition) => (props.setSelectedSubCategory4(value, itemPosition))}>
                  <Picker.Item label={global.stringsToRender.select_grievance_sub_category} value={-1} />
                  {props.subCategory4PickerList()}
                </Picker>
              </View></React.Fragment> : <View></View>
            }
            {props.chooseOfficerList.length ? <React.Fragment>
              <Text style={appStyles.textStyle}>{global.stringsToRender.choose_officer}<Text style={{ color: 'red' }}>*</Text></Text>

              <View style={appStyles.pickerInputView} >
                <Picker
                  multiline={true}
                  numberOfLines={3}
                  selectedValue={props.selectedOfficer}
                  onValueChange={(value, itemPosition) => (props.setSelectedOfficer(value, itemPosition))}>
                  <Picker.Item label={global.stringsToRender.select_choose_officer} value={-1} />
                  {props.chooseOfficerPickerList()}
                </Picker>
              </View></React.Fragment> : <View></View>
            }
            <View style={[appStyles.ArrangeRow2, { flex: 1, width: Dimensions.get("window").width, alignItems: 'center', justifyContent: 'center' }]}>
              <TouchableOpacity style={[appStyles.ButtonStyle, { width: '30%' }]} onPress={() => props.onPageChange(1, 0)} >
                <Text style={appStyles.buttonText}>{global.stringsToRender.previous}</Text>
              </TouchableOpacity>
              <Text style={{ flex: 0.4 }}></Text>
              <TouchableOpacity style={[appStyles.ButtonStyle, { width: '30%' }]} onPress={() => props.onPageChange(3, 1)} >
                <Text style={appStyles.buttonText}>{global.stringsToRender.next}</Text>
              </TouchableOpacity>
            </View>

          </ScrollView>
        </View>
        <View style={[appStyles.containerSVFU, { width: Dimensions.get("window").width }]} key="4">
          <Text style={[appStyles.textStyle, { fontWeight: 'bold' }]}>{global.stringsToRender.upload_doc}</Text>

          <Text style={[appStyles.textStyle, { color: 'red' }]}>{global.stringsToRender.upload_note}</Text>

          <FileUpload
            selectedFile={props.selectedFile}
            selectedFileInfo={props.selectedFileInfo}
            setSelectedFileInfo={props.setSelectedFileInfo}
            setSelectedFileInfoToEmpty={props.setSelectedFileInfoToEmpty}
            setSelectedFileName={props.setSelectedFileName}
            setSelectedFile={props.setSelectedFile} fileType={props.fileType}
            setFileType={props.setFileType} fileTypeCheck={props.fileTypeCheck}
            setFileTypeCheck={props.setFileTypeCheck}
            setConditions={true}
            setConditions1={true}
            selectedFileUri={props.selectedFileUri}
            setSelectedFileUri={props.setSelectedFileUri}
            // setNext={setNext}
          />

          {/* <View style={appStyles.ArrangeRow1}>

            <TouchableOpacity style={[appStyles.ButtonStyle, { width: '30%', alignItems: 'center', justifyContent: 'center' }]} onPress={() => props.onPageChange(2, 0)} >
              <Text style={appStyles.buttonText}>{global.stringsToRender.previous}</Text>
            </TouchableOpacity>
            <Text style={{ flex: 0.4 }}></Text>
            <TouchableOpacity style={[appStyles.ButtonStyleFU, { width: '30%', backgroundColor: (props.selectedFileInfo.length === 0 || next === true) ? "#d39e00" : "#d39e00", alignSelf: 'flex-end' }]}
              onPress={() => {
                props.onPageChange(4, 1)
              }}
              disabled={props.selectedFileInfo.length === 0 || next === true}
            >
              <Text style={appStyles.buttonText}>{global.stringsToRender.next}</Text>
            </TouchableOpacity>
          </View> */}

            <View style={appStyles.ArrangeRow}>

          <TouchableOpacity style={[appStyles.ButtonStyle,{width:'30%',alignItems:'center',justifyContent:'center'}]} onPress={() => props.onPageChange(2, 0)} >
      <Text style={appStyles.buttonText}>{global.stringsToRender.previous}</Text>
    </TouchableOpacity>
    <Text style={{flex:0.4}}></Text>
          <TouchableOpacity style={[appStyles.ButtonStyle,{width:'30%', alignSelf:'flex-end' }]} onPress={() => props.onPageChange(4, 1)} >
      <Text style={appStyles.buttonText}>{global.stringsToRender.next}</Text>
    </TouchableOpacity>
    </View>
        </View>

        <View style={appStyles.containerSV} key="5">
          <View style={appStyles.containerSV1}>
            <Text style={appStyles.textStyle1}>{global.stringsToRender.grievance_description}</Text>
            <View style={[appStyles.inputView, { height: 200 }]} >
              <TextInput style={styles.grievanceDescInputText}
                multiline={true}
                value={props.grievanceDescription}
                onChangeText={grievanceDescription => props.setGrievanceDescription(grievanceDescription)} />
            </View>
            <View style={appStyles.ArrangeRow3}>

              {props.isGrievanceSubmitting ?
                <ActivityIndicator
                  color="blue"
                  animating={true}
                  size="small"
                  style={appStyles.activityIndicatorStyle} /> : <React.Fragment>
                  <TouchableOpacity style={[appStyles.ButtonStyle, { width: '30%', alignItems: 'center', justifyContent: 'center' }]} onPress={() => props.onPageChange(3, 0)} >
                    <Text style={appStyles.buttonText}>{global.stringsToRender.previous}</Text>
                  </TouchableOpacity>
                  <Text style={{ flex: 0.4 }}></Text>
                  <TouchableOpacity style={[appStyles.ButtonStyle, { width: '30%' }]} onPress={() => props.submitGrievance()} >
                    <Text style={appStyles.buttonText}>{global.stringsToRender.submit}</Text>
                  </TouchableOpacity>
                </React.Fragment>}
            </View>
          </View>
        </View>
      </PagerView>
      <FooterView></FooterView>
    </View>
  );
}
export default GrievanceSubmitPresentation
