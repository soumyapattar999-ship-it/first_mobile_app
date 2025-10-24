import React from 'react';
import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import { 
  MenuProvider, 
  Menu, 
  MenuOptions, 
  MenuOption, 
  MenuTrigger 
} from 'react-native-popup-menu';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CustomMenu = ({ menustyle, isIcon, textStyle, menutext, navigation }) => {
  const clearStorage = async () => {
    try {
      await AsyncStorage.clear();
      navigation.navigate('UserLoginContainer');
    } catch (error) {
      console.log('Failed to clear async storage:', error);
      Alert.alert('Error', 'Failed to log out. Please try again.');
    }
  };

//   console.log('MenuProvider:', MenuProvider);
// console.log('Menu:', Menu);
// console.log('MenuOptions:', MenuOptions);
// console.log('MenuOption:', MenuOption);
// console.log('MenuTrigger:', MenuTrigger);

  return (
  //   <MenuProvider>
  //     <View style={menustyle}>
  //       <Menu>
  //         <MenuTrigger>
  //           {isIcon ? (
  //             <TouchableOpacity 
  //               style={{ width: 15, height: 20 }} 
  //               accessibilityLabel="Menu"
  //               accessibilityRole="button"
  //             >
  //               <Image
  //                 source={require('../assets/images/menu.png')}
  //                 style={{ width: 15, height: 20 }} // Adjust size as needed
  //               />
  //             </TouchableOpacity>
  //           ) : (
  //             <Text style={textStyle}>{menutext}</Text>
  //           )}
  //         </MenuTrigger>
  //         <MenuOptions>
  //           <MenuOption onSelect={clearStorage} customStyles={{
  //   optionWrapper: {
  //     backgroundColor: '#5851DB', // Set your desired background color here
  //     // padding: 10, // Optional: add padding for a better look
  //   },
  //   optionText: {
  //     color: 'white', // Set the text color to white (or another color)
  //     fontWeight: 'bold', // Optional: make the text bold
      
  //   },
  // }}>
  //             <Text>Logout</Text>
  //           </MenuOption>
  //         </MenuOptions>
  //       </Menu>
  //     </View>
  //   </MenuProvider>

  <View style={menustyle}>
  <TouchableOpacity
    style={{
      backgroundColor: '#5851DB',
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 4,
    }}
    onPress={clearStorage}
  >
    <Text style={[textStyle, { color: 'white', fontWeight: 'bold',marginBottom:10 }]}>
      Logout
    </Text>
  </TouchableOpacity>
</View>
  );
};

export default CustomMenu;
