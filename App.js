//dependencies
import * as React from 'react';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import 'react-native-gesture-handler';

//packages within the application
import store from './src/stores/Store'
import SplashScreenContainer from './src/components/container/SplashScreenContainer.js'
import LoginPage from './src/components/container/LoginPage.js'
import HomeScreen from './src/components/HomeScreen.js'
import DeptHomeScreen from './src/components/DeptHomeScreen.js'
import RegistrationPage from './src/components/RegistrationPage.js'
import CitizenInformation from './src/components/container/CitizenInformation.js'
import UserLoginContainer from './src/components/container/UserLoginContainer.js'
import HeaderOptionsView from './src/views/HeaderOptionsView.js'
import CustomMenu from './src/views/CustomMenu';
import { MenuProvider } from 'react-native-popup-menu';

const Stack = createStackNavigator();

export default function App() {
  return (
    <MenuProvider>
      <Provider store={store}>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={({ route, navigation }) => ({
              // headerShown: true,
              headerBackVisible: false,
              headerRight: () => (
                <CustomMenu
                  menutext="Menu"
                  menustyle={{ marginRight: 18, marginTop: 10 }}
                  textStyle={{ color: 'white' }}
                  navigation={navigation}
                  route={route}
                  isIcon={false}
                />
              ),
            })}
          >
            <Stack.Screen name="SplashScreenContainer" component={SplashScreenContainer} options={{ headerShown: false }} />
            <Stack.Screen name="HomeScreen" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="DeptHomeScreen" component={DeptHomeScreen} options={{
              headerShown: true,
              headerLeft: null,
              headerTitle: () => <HeaderOptionsView />,
              headerStyle: {
                backgroundColor: '#5851DB'
              },
              headerTitleStyle: { alignSelf: 'center', justifyContent: 'center' }
            }} />
            <Stack.Screen name="RegistrationPage" component={RegistrationPage} options={{ headerShown: false }} />
            <Stack.Screen name="LoginPage" component={LoginPage} options={{ headerShown: false }} />
            <Stack.Screen name="CitizenInformation" component={CitizenInformation} options={{ headerShown: false }} />
            <Stack.Screen name="UserLoginContainer" component={UserLoginContainer} options={{
              headerShown: false
            }} />
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
    </MenuProvider>

  );
}
