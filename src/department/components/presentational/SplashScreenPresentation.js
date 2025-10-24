//dependencies
import React from 'react';
import { StatusBar, View, Image} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

//packages within the application
import TitleView from '../../views/TitleView';
import FooterView from '../../views/FooterView';
import { appStyles} from '../../styles/pgrsStyles.js';

//department SplashScreen ui
const SplashScreenPresentation = (props) => {

  return (
    <View  behavior="padding" style={appStyles.container}>
    <StatusBar hidden = {true}/>
      <LinearGradient
        style={[appStyles.ImageBackgroundStyle, {flex:1}]}
        start={{ x: 0, y: 0 }}
        end={{x: 1, y: 1 }}
        colors={[ '#C13584','#5851DB', '#f79463']}>
        <View style={{flex: 1,justifyContent:'center'}}>
          <TitleView ></TitleView>
          <Image
            style={{ width:75, height:75, justifyContent:'center',alignSelf:'center'}}
            source={require('../../assets/images/janaspandana_logo.jpeg')}/>
        </View >
        <FooterView></FooterView>
      </LinearGradient>
    </View >
  )
 }
 export default SplashScreenPresentation
