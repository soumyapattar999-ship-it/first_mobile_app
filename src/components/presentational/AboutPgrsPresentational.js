//dependencies
import React, { useState } from 'react';
import { View, Text, Button, Image, Dimensions, ScrollView } from 'react-native';

//packages within the application
import { appStyles } from '../../styles/pgrsStyles.js';
import HeaderDrawerView from '../../views/HeaderDrawerView';
import FooterView from '../../views/FooterView';

const AboutPgrsPresentational = (props) => {
  const width = Dimensions.get('window').width
  const [languageUpdated, setLanguageUpdated] = useState(true);

  const updateHandler = () => {
    setLanguageUpdated(!languageUpdated);
  };
  return (
    <View style={{ flex: 1 }}>
      <HeaderDrawerView
        navigation={props.navigation}
        updateHandler={updateHandler}></HeaderDrawerView>
      <View style={appStyles.layoutSubHeader} >
        <Text style={appStyles.subTextStyle}>{global.stringsToRender.about_iPGRS}</Text>
      </View>
      <ScrollView style={{ marginBottom: 50 }}>
        <View style={{ marginLeft: 8, flex: 1, jsutifyContentCenter: 'center', alignItem: 'center' }} >
          <Text style={{ flexShrink: 1, flexWrap: 'wrap', color: "#000" }}>{global.stringsToRender.about_iPGRS_l1}</Text>
          <Text style={{ flexShrink: 1, flexWrap: 'wrap', color: "#000" }}>{global.stringsToRender.about_iPGRS_l2}</Text>
          <Text style={{ flexShrink: 1, flexWrap: 'wrap', color: "#000" }}>{global.stringsToRender.about_iPGRS_l3}</Text>
          <Text style={{ flexShrink: 1, flexWrap: 'wrap', color: "#000" }}>{global.stringsToRender.about_iPGRS_l4}</Text>
          <Text style={{ flexShrink: 1, flexWrap: 'wrap', color: "#000" }}>{global.stringsToRender.about_iPGRS_l5}</Text>
          <Text style={{ flexShrink: 1, flexWrap: 'wrap', color: "#000" }}>{global.stringsToRender.about_iPGRS_l6}</Text>
          <Text style={{ flexShrink: 1, flexWrap: 'wrap', color: "#000" }}>{global.stringsToRender.about_iPGRS_l7}</Text>
          <Text style={{ flexShrink: 1, flexWrap: 'wrap', color: "#000" }}>{global.stringsToRender.about_iPGRS_l8}</Text>
          <Text style={{ flexShrink: 1, flexWrap: 'wrap', color: "#000" }}>{global.stringsToRender.about_iPGRS_l9}</Text>
          <Text style={{ flexShrink: 1, flexWrap: 'wrap', color: "#000" }}>{global.stringsToRender.about_iPGRS_l10}</Text>
          <Text style={{ flexShrink: 1, flexWrap: 'wrap', color: "#000" }}>{global.stringsToRender.about_iPGRS_l11}</Text>
          <Text style={{ flexShrink: 1, flexWrap: 'wrap', color: "#000" }}>{global.stringsToRender.about_iPGRS_l12}</Text>
          <Text style={{ flexShrink: 1, flexWrap: 'wrap', color: "#000" }}>{global.stringsToRender.about_iPGRS_l13}</Text>
          <Text style={{ flexShrink: 1, flexWrap: 'wrap', color: "#000" }}>{global.stringsToRender.about_iPGRS_l14}</Text>
          <Text style={{ flexShrink: 1, flexWrap: 'wrap', color: "#000" }}>{global.stringsToRender.about_iPGRS_l15}</Text>
          <Text style={{ flexShrink: 1, flexWrap: 'wrap', color: "#000" }}>{global.stringsToRender.about_iPGRS_l16}</Text>
          <Text style={{ flexShrink: 1, flexWrap: 'wrap', color: "#000" }}>{global.stringsToRender.about_iPGRS_l17}</Text>
        </View>
      </ScrollView>
      <FooterView></FooterView>
    </View>
  )
}
export default AboutPgrsPresentational
