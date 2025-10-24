//dependencies
import * as React from 'react';
import {Image, View, Text} from 'react-native';

//packages within the application
import { appStyles} from '../styles/pgrsStyles.js';

const HeaderOptionsView = () => {
    return (
      <View style={[appStyles.ArrangeRow, {flex:1}]}>
      <Image
        source={require('../assets/images/janaspandana_logo.png')}
        style={{ width: 50, height: 500 }}/>
      <Text style={{ flex: 0.9, textAlign: 'center',alignSelf:'center', fontWeight:'bold', fontSize:20, color:'#fff'}} >iPGRS</Text>
      </View>
    );
  }
  export default HeaderOptionsView

