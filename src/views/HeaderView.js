import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import { styles } from '../styles/HeaderViewStyles.js';
import { appStyles } from '../styles/pgrsStyles.js';
import Strings from '../res/Stringindex';

const HeaderView = (props) => {

  // Function to change language to Kannada
  const changeLanguageKan = () => {
    global.stringsToRender = Strings['string_kn'];  // Updating the global strings for Kannada
    props.updateHandler();  // Trigger the handler to update the UI
  };

  // Function to change language to English
  const changeLanguageEng = () => {
    global.stringsToRender = Strings['strings'];  // Updating the global strings for English
    props.updateHandler();  // Trigger the handler to update the UI
  };

  return (
    <View style={styles.linearGradient}>
      <View style={styles.title}>
        <LinearGradient
          style={[styles.linearGradient]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1.5 }}
          colors={[ '#000080','#5851DB', '#F77737', '#f79463']}
        >
          {/* Language Change Buttons */}
          <View style={[appStyles.ArrangeRow, { width: '100%', alignItems: 'flex-end', justifyContent: 'flex-end' }]}>
            <TouchableOpacity onPress={changeLanguageKan}>
              <Text style={{ color: 'white', paddingRight: 10 }}>ಕನ್ನಡ</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={changeLanguageEng}>
              <Text style={{ color: 'white' }}>English</Text>
            </TouchableOpacity>
          </View>

          {/* Displaying the title and subtitle */}
          <Text style={styles.titleText}>{global.stringsToRender.application_title_1}</Text>
          <Text style={styles.titleText}>{global.stringsToRender.application_title_2}</Text>
          <Text style={styles.subTitleText}>{global.stringsToRender.application_sub_title}</Text>

        </LinearGradient>
      </View>
    </View>
  );
};

export default HeaderView;
