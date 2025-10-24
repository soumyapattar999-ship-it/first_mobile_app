//dependencies
import * as React from 'react';
import { Image } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

//packages within the application
import { appStyles } from '../styles/DeptPgrsStyles.js';
import DashboardContainer from '../department/components/container/DashboardContainer.js';
import GrievanceListContainer from '../department/components/container/GrievanceListContainer.js';

const Tab = createBottomTabNavigator();

function MyTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Dashboard"
      screenOptions={{
        tabBarActiveTintColor: '#e91e63',
        headerShown: false, // Disable the default Drawer header
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardContainer}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Image
              source={require('../assets/images/home.png')}
              style={appStyles.tabIconStyle}
            />
          ),
        }}
      />
      <Tab.Screen
        name="List"
        component={GrievanceListContainer}
        options={{
          tabBarLabel: 'List',
          tabBarIcon: ({ color, size }) => (
            <Image
              source={require('../assets/images/list.png')}
              style={appStyles.tabIconStyle}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return <MyTabs />;
}
