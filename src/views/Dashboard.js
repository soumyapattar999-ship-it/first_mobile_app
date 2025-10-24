import React, { useState, useRef, useEffect } from 'react';
import { Text, View, StyleSheet, Dimensions, Platform, TouchableNativeFeedback, Animated } from 'react-native';
import { FlatGrid } from 'react-native-super-grid';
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

  // Animated values for each item
  const animationValues = useRef(data.map(() => new Animated.Value(0))).current;

  // Trigger animations when the component mounts
  useEffect(() => {
    Animated.stagger(100, animationValues.map((anim, index) => 
      Animated.timing(anim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      })
    )).start();
  }, []);

  const dim = widthDevice / column - 50;

  return (
    <View onLayout={onLayout} style={{ flex: 1 }}>
      <FlatGrid
        itemDimension={dim}
        data={data}
        style={styles.gridView}
        renderItem={({ item, index }) => {
          // Interpolate the animation values to create a left/right animation
          const translateX = animationValues[index].interpolate({
            inputRange: [0, 1],
            outputRange: [index % 2 === 0 ? -width : width, 0], // Left for even index, right for odd
          });

          return (
            <Animated.View style={{ transform: [{ translateX }] }}>
              <TouchableNativeFeedback
                onPress={() => {
                  card(item);
                }}
                delayPressIn={0}
                delayPressOut={0}
                useForeground={true}
                background={RippleColor('#eef0d5')}
              >
                <LinearGradient
                  start={{ x: 1, y: 0 }}
                  end={{ x: 0, y: 1 }}
                  colors={['#ff8c00', '#9bab07']} 
                  locations={[0,1]}
                  style={[styles.itemContainer, { height: dim }]}
                >
                  <Text
                    style={[
                      styles.itemNumber,
                      {
                        color: item.nameColor || (!item.background || !background ? '#000' : '#fff'),
                      },
                      item.styleName,
                    ]}
                  >
                    {item.icon}
                  </Text>
                  <Text
                    style={[
                      styles.itemName,
                      {
                        color: item.nameColor || (!item.background || !background ? '#000' : '#fff'),
                      },
                      item.styleName,
                    ]}
                  >
                    {item.name}
                  </Text>
                </LinearGradient>
              </TouchableNativeFeedback>
            </Animated.View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  gridView: {
    flex: 1,
    width: width,
  },
  itemContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    elevation: 10, // Android
    shadowColor: 'rgba(0,0,0, .4)', // IOS
    shadowOffset: { height: 1, width: 1 }, // IOS
    shadowOpacity: 1, // IOS
    shadowRadius: 1, // IOS
    margin: 10,
  },
  itemName: {
    textAlign: 'center',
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
