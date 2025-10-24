import React from 'react';
import {  Text, KeyboardAvoidingView } from 'react-native';
import { appStyles } from '../styles/pgrsStyles.js';

const FooterView = () => {
  return (
    <KeyboardAvoidingView style={appStyles.footerView}>
      <Text style={appStyles.footerText}>{global.stringsToRender.footerLineOne}</Text>
      <Text style={appStyles.footerText}>{global.stringsToRender.application_sub_title}</Text>
      <Text style={appStyles.footerText}>{global.stringsToRender.footerLineTwo}</Text>
    </KeyboardAvoidingView>
  );
};

export default FooterView;
