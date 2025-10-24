import * as React from 'react';
import { Image, View, Text } from 'react-native';
 
// packages within the application
import { appStyles } from '../styles/pgrsStyles.js';
 
const HeaderOptionView = () => {
  return (
    <View style={[appStyles.ArrangeRow, { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', width: '100%' }]}>
      <Text
        style={{
          textAlign: 'center',
          fontWeight: 'bold',
          fontSize: 20,
          color: '#fff',
          marginLeft:100,
          // flex: 1, // This makes the text take available space, keeping it centered
          marginTop:20
        }}
      >
        iPGRS
      </Text>
      <Image
        source={require('../assets/images/janaspandana_logo.jpeg')}
        style={{
          width: 50,
          height: 50,
          position: 'absolute', // This positions the logo independently
          right: 160, // Aligns logo to the right
          marginTop:8
        }}
      />
    </View>
  );
};
 
export default HeaderOptionView;