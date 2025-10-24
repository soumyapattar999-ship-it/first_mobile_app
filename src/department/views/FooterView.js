import React from 'react';
import { KeyboardAvoidingView, Text } from 'react-native';
import { appStyles } from '../styles/pgrsStyles.js';

const FooterView = () => {
  return (
    <KeyboardAvoidingView style={appStyles.footerView}>
      <Text style={appStyles.footerText}>
        Content and Data Owned & Maintained by : iPGRS (Services), Government of Karnataka
      </Text>
      <Text style={appStyles.footerText}>Copyright © 2021. All Rights Reserved.</Text>
      <Text style={appStyles.footerText}>
        Designed and Developed by : Centre for Smart Governance (CSG)
      </Text>
    </KeyboardAvoidingView>
  );
};

export default FooterView;
