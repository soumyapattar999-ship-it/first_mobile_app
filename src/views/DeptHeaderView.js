import React from 'react';
import { View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import { styles } from '../styles/HeaderViewStyles.js'; // Adjust path as necessary
import strings from '../res/strings'; // Adjust path as necessary

const HeaderView = () => {
  return (
    <View style={styles.linearGradient}>
      <View style={styles.title}>
        <LinearGradient
          style={[styles.linearGradient]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          colors={['#5851DB', '#5851DB', '#F77737', '#f79463']}
        >
          <Text style={styles.titleText}>
            {strings.application_title_1} {strings.application_title_2}
          </Text>
          <Text style={styles.subTitleText}>
            {strings.application_sub_title}
          </Text>
        </LinearGradient>
      </View>
    </View>
  );
};

export default HeaderView;
