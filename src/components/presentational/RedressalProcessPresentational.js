//dependencies
import * as React from 'react';
import { View, Text, Button, Image, Dimensions } from 'react-native';

//packages within the application
import { appStyles } from '../../styles/pgrsStyles.js';
import HeaderDrawerView from '../../views/HeaderDrawerView';
import FooterView from '../../views/FooterView';


//Grievance Feedback ui
const RedressalProcessPresentational = (props) => {
  const width = Dimensions.get('window').width
  const [languageUpdated, setLanguageUpdated] = useState(true);

  const updateHandler = () => {
    // This will force a re-render when the language is updated
    setLanguageUpdated(!languageUpdated);
  };

  return (
    <View style={{ flex: 1 }}>
      <HeaderDrawerView
        navigation={props.navigation}
        updateHandler={updateHandler}></HeaderDrawerView>
      <View style={appStyles.layoutSubHeader} >
        <Text style={appStyles.subTextStyle}>{global.stringsToRender.grievance_redressal_process}</Text>
      </View>
      <View style={{ flex: 1, jsutifyContentCenter: 'center', alignItem: 'center' }} >
        <View style={{ flex: 0.20, jsutifyContentCenter: 'center', alignItem: 'center' }} >
        </View>
        <Image
          style={{ width: width - 20, height: (width + 20) / 2, alignSelf: 'center' }}
          source={require('../../assets/images/redressal_process.png')} />
      </View>
      <FooterView></FooterView>
    </View>
  )
}
export default RedressalProcessPresentational
