import React from 'react';
import {View, Text, Dimensions } from 'react-native';
import { styles } from '../styles/titleViewStyles.js';

const TitleView = () => {
  return (
    <View style={styles.linearGradient}>
      <View style={[styles.title, { width: Dimensions.get("window").width, justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={styles.titleText}>{global.stringsToRender.application_title_1}</Text>
        <Text style={styles.titleText}>{global.stringsToRender.application_title_2}</Text>
        <Text style={styles.subTitleText}>{global.stringsToRender.application_sub_title}</Text>
      </View>
    </View>
  );
};

export default TitleView;
