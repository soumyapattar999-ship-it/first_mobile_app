//dependencies
import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { appStyles } from '../../styles/pgrsStyles.js';
import HeaderDrawerView from '../../views/HeaderDrawerView';
import DeRegisterModal from '../../views/DeRegisterModal';
//AboutPgrs ui
const DeRegisterPresentational = (props) => {
  const [languageUpdated, setLanguageUpdated] = useState(true);

  const updateHandler = () => {
    setLanguageUpdated(!languageUpdated);
  };

  return (
    <View style={appStyles.container}>
      <HeaderDrawerView
        navigation={props.navigation}
        updateHandler={updateHandler}></HeaderDrawerView>
      <View style={appStyles.layoutSubHeader} >
        <Text style={appStyles.subTextStyle}>{global.stringsToRender.deRegister}</Text>
      </View>
{props.showDeRegisterDisclaimer && (
 <DeRegisterModal
        showDeRegisterDisclaimer={props.showDeRegisterDisclaimer}
        setShowDeRegisterDisclaimer={props.setShowDeRegisterDisclaimer}
        mobileNumber={props.mobileNumber}
        disclaimerDeRegisteredClicked={props.disclaimerDeRegisteredClicked}
        disclaimerCancelClicked={props.disclaimerCancelClicked}

      ></DeRegisterModal>
)}
     
    </View>
  )
}
export default DeRegisterPresentational;