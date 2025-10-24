import React, { useState } from 'react';
import {Text, View, StyleSheet, Dimensions, Platform, TouchableNativeFeedback} from 'react-native';
import { FlatGrid } from 'react-native-super-grid';
import Icon from 'react-native-vector-icons/FontAwesome';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

const RippleColor = (...args) =>
  Platform.Version >= 21 ? TouchableNativeFeedback.Ripple(...args) : null;

export default function Dashboard({
  column = 2,
  data = [],
  card = () => {},
  background,
}) {
  const [state, setState] = useState({
    widthDevice: width,
  });

  const { widthDevice } = state;

  const onLayout = (e) => {
    const { width: widthDevice } = Dimensions.get('window');
    setState((prev) => ({ ...prev, widthDevice }));
  };
// var widthDim = width/ 2 - 75;
  var dim = widthDevice / column -50;
  return (
    <View onLayout={onLayout} style={{ flex: 1 }}>
      <FlatGrid
        itemDimension={dim}
        data={data}
        style={styles.gridView}
        renderItem={({ item }) => (
          <TouchableNativeFeedback
            onPress={() => {
              card(item);
            }}
            delayPressIn={0}
            delayPressOut={0}
            useForeground={true}
            background={RippleColor('#eef0d5')}>

            <LinearGradient
            start={{ x: 1, y: 0 }}
            end={{x: 0, y: 1 }}
            colors={['#ff8c00', '#9bab07']}
            locations={[0, 1]}
              style={[
                styles.itemContainer,{height: dim}]}>
              <Text
                style={[
                  styles.itemNumber,
                  {
                    color: item.nameColor || (!item.background || !background ? '#000' : '#fff'),
                  },
                  item.styleName,
                ]}>
                {item.icon}
              </Text>
              <Text
                style={[
                  styles.itemName,
                  {
                    color:
                      item.nameColor ||
                      (!item.background || !background ? '#000' : '#fff'),
                  },
                  item.styleName,
                ]}>
                {item.name}
              </Text>
            </LinearGradient>

          </TouchableNativeFeedback>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  gridView: {
    flex: 1,
    width:width,
    
  },
  itemContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    elevation: 10, // Android
    shadowColor: 'rgba(0,0,0, .4)', // IOS
    shadowOffset: { height: 1, width: 1 }, // IOS
    shadowOpacity: 1, // IOS
    shadowRadius: 1, //IOS
    margin:10,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '500',
    paddingTop: 5,
  },
  itemNumber: {
    fontSize: 25,
    fontWeight: '200',
    paddingTop: 5,
  },
});
