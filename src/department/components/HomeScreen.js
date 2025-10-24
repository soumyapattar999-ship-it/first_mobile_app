//dependencies
import * as React from 'react';
import { Image } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

//packages within the application
import { appStyles} from '../styles/pgrsStyles.js';
import DashboardContainer from './container/DashboardContainer.js';
import GrievanceListContainer from './container/GrievanceListContainer.js'
import { MenuProvider } from 'react-native-popup-menu';

const Tab = createBottomTabNavigator();

function MyTabs() {
  return (
    <Tab.Navigator
      initialRouteName="DashboardContainer"
      tabBarOptions={{
        activeTintColor: '#e91e63'}}
        screenOptions={{
          headerShown: false, // Disable the default Drawer header
        }}>
      <Tab.Screen
        name="DashboardContainer"
        component={DashboardContainer}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({icon, color, size }) => (<Image
            source={require('../assets/images/home.png')}
            style={appStyles.tabIconStyle}/>)}}/>
      <Tab.Screen
        name="List"
        component={GrievanceListContainer}
        options={{
          tabBarLabel: 'List',
          tabBarIcon: ({icon, color, size }) => (
          <Image
            source={require('../assets/images/list.png')}
            style={appStyles.tabIconStyle}/>
            )}}/>
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <>
    <MyTabs />
    </>
       
   
   
  );
}
