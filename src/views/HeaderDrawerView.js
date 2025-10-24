import * as React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { styles } from '../styles/HeaderViewStyles.js';
import { appStyles } from '../styles/pgrsStyles.js';
import Strings from '../res/Stringindex';

const HeaderDrawerView = (props) => {

  const changeLanguageKan = () => {
    global.stringsToRender = Strings['string_kn']; // Updating global strings for Kannada
    props.updateHandler(); // Trigger the handler to update the UI
  };

  const changeLanguageEng = () => {
    global.stringsToRender = Strings['strings']; // Updating global strings for English
    props.updateHandler(); // Trigger the handler to update the UI
  };

  return (
    <View style={styles.linearGradientDrawer}>
      <View style={styles.title}>
        <LinearGradient
          style={styles.linearGradientDrawer}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1.5 }}
          colors={[ '#000080','#5851DB', '#F77737', '#f79463']}
        >
          <View style={[appStyles.ArrangeRowinside, { width: '100%', alignItems: 'flex-end', justifyContent: 'flex-end', marginTop: '4%' }]}>
            <TouchableOpacity onPress={changeLanguageKan}>
              <Text style={{ color: 'white', paddingRight: 13,}}>ಕನ್ನಡ</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={changeLanguageEng}>
              <Text style={{ color: 'white', paddingRight: 13 }}>English</Text>
            </TouchableOpacity>
          </View>
          <View style={[appStyles.ArrangeRow, { alignSelf: 'center' }]}>
            <Icon name="bars" color="#ffffff" size={25} style={{ alignSelf: 'center' }} onPress={() => props.navigation.toggleDrawer()} />
            <View style={[styles.linearGradient, { flex: 0.9 }]}>
              <Text style={styles.titleText}>{global.stringsToRender.application_title_1}</Text>
              <Text style={styles.titleText}>{global.stringsToRender.application_title_2}</Text>
              <Text style={styles.subTitleText}>{global.stringsToRender.application_sub_title}</Text>
            </View>
          </View>
        </LinearGradient>
      </View>
    </View>
  );
};

export default HeaderDrawerView;
