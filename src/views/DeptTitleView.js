import * as React from 'react';
import { View, Text, Image } from 'react-native';
import { styles } from '../styles/DeptTitleViewStyles.js';
import strings from '../res/strings';

const DeptTitleView = () => {
  return (
    <View style={styles.linearGradient}>
      <View style={styles.title}>
        <Image
          style={{ height: 50, width: 50, justifyContent: 'center', alignItems: 'center' }}
          source={require('../assets/images/janaspandana_logo.jpeg')}
        />
        <Text style={styles.titleText}>{strings.application_title_1}</Text>
        <Text style={styles.titleText}>{strings.application_title_2}</Text>
        <Text style={styles.subTitleText}>{strings.application_sub_title}</Text>
      </View>
    </View>
  );
};

export default DeptTitleView;
