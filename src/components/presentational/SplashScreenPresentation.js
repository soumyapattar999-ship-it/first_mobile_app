import React, { useEffect, useRef } from 'react';
import { StatusBar, Text, View, Image, Dimensions, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// Packages within the application
import FooterView from '../../views/FooterView';
import { appStyles } from '../../styles/pgrsStyles.js';
import { styles } from '../../styles/titleViewStyles';

const SplashScreenPresentation = (props) => {
  const windowWidth = Dimensions.get('window').width;
  const windowHeight = Dimensions.get('window').height;

  // Animations for elements
  const imageAnim = useRef(new Animated.Value(-100)).current;
  const textLine1Anim = useRef(new Animated.Value(-windowWidth)).current;
  const textLine2Anim = useRef(new Animated.Value(windowWidth)).current;
  const textLine3Anim = useRef(new Animated.Value(windowHeight)).current;
  const backgroundScaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Logo animation
    Animated.timing(imageAnim, {
      toValue: 0,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Staggered text animations
    Animated.stagger(500, [
      Animated.timing(textLine1Anim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(textLine2Anim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(textLine3Anim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Background expansion animation
    Animated.timing(backgroundScaleAnim, {
      toValue: 3,
      duration: 1200,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={[appStyles.container, { width: windowWidth, height: windowHeight }]}>
      <StatusBar hidden={true} />

      {/* Expanding Circular Background */}
      <Animated.View
        style={{
          position: 'absolute',
          top: windowHeight / 2,
          left: windowWidth / 2,
          width: windowWidth,
          height: windowWidth,
          transform: [
            { translateX: -windowWidth / 2 },
            { translateY: -windowWidth / 2 },
            { scale: backgroundScaleAnim },
          ],
          borderRadius: windowWidth / 2,
          overflow: 'hidden',
        }}>
        <LinearGradient
          style={{ flex: 1 }}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          // colors={['#32447c','#1989ad','#32447c']} //updated
          colors={['#000080', '#5851DB', '#f79463']}
        />
      </Animated.View>

      <View style={{ flex: 1, justifyContent: 'center' }}>
          <Animated.View style={{ transform: [{ translateY: imageAnim }] }}>
            <Image
              style={{
                width: 100,
                height: 80,
                justifyContent: 'center',
                alignSelf: 'center',
                borderColor: 'green',
                borderWidth: 1,
                // transform: [{ scaleX: 2 }],
                borderRadius:3
              }}
              source={require('../../assets/images/janaspandana_logo.jpeg')}
            />
          </Animated.View>

          {/* Text animation */}
          <View style={{ marginTop: 10 }}>
            <Animated.Text
              style={{
                transform: [{ translateX: textLine1Anim }],
                fontSize: 20,
                textAlign: 'center',
                color: '#000',
              }}>
          <Text style={styles.titleText}>{global.stringsToRender.application_title_1}</Text>
            </Animated.Text>

            <Animated.Text
              style={{
                transform: [{ translateX: textLine2Anim }],
                fontSize: 20,
                textAlign: 'center',
                color: '#fff',
                marginTop: 10,
              }}>
             <Text style={styles.titleText}>{global.stringsToRender.application_title_2}</Text>
            </Animated.Text>

            <Animated.Text
              style={{
                transform: [{ translateY: textLine3Anim }],
                fontSize: 20,
                textAlign: 'center',
                color: '#fff',
                marginTop: 10,
              }}>
             <Text style={styles.subTitleText}>{global.stringsToRender.application_sub_title}</Text>
            </Animated.Text>
          </View>
        </View>
      <FooterView />
    </View>
  );
};

export default SplashScreenPresentation;

