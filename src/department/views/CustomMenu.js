import React from 'react';
import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import { Menu, MenuOptions, MenuOption, MenuTrigger, MenuProvider } from 'react-native-popup-menu';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CustomMenu = ({ menustyle, isIcon, textStyle, menutext, navigation }) => {
  // Clear local storage or remove saved registration number on logout click
  const clearStorage = async () => {
    try {
      await AsyncStorage.clear(); // Clear all AsyncStorage data
      navigation.navigate('UserLoginContainer'); // Navigate after clearing storage
    } catch (error) {
      console.log('Failed to clear async storage:', error);
      Alert.alert('Error', 'Failed to log out. Please try again.'); // Show error alert
    }
  };

  return (
    <MenuProvider>
      <View style={menustyle}>
        <Menu>
          <MenuTrigger>
            {isIcon ? (
              <TouchableOpacity
                style={{ width: 15, height: 20 }}
                accessibilityLabel="Menu"
                accessibilityRole="button"
              >
                <Image
                  source={require('../assets/images/menu.png')}
                  style={{ width: 15, height: 20 }} // Adjusted to match the icon size
                />
              </TouchableOpacity>
            ) : (
              <Text style={textStyle}>{menutext}</Text>
            )}
          </MenuTrigger>
          <MenuOptions>
            <MenuOption onSelect={clearStorage}>
              <Text>Logout</Text>
            </MenuOption>
          </MenuOptions>
        </Menu>
      </View>
    </MenuProvider>
  );
};

export default CustomMenu;
