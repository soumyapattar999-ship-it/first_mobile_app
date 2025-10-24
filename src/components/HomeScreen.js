//dependencies
import * as React from 'react';
import { View, Text, SafeAreaView, TouchableOpacity, StatusBar, Image, Switch } from 'react-native';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/FontAwesome';

//packages within the application
import GrievanceSubmission from './container/GrievanceSubmission.js';
import AboutPgrs from './container/AboutPgrs.js';
import GrievanceList from './container/GrievanceList.js';
import GrievanceFeedbackContainer from './container/GrievanceFeedbackContainer.js';
import DashboardContainer from './container/DashboardContainer.js';
import MyProfile from './MyProfile.js';
import DeRegister from './container/DeRegister.js';

// Custom Drawer Content with memoization to prevent unnecessary re-renders
const CustomDrawerContent = React.memo((props) => {
  const navigation = props.navigation;
  // Logout function
  const logoutClick = async (navigation) => {
    try {
      await AsyncStorage.clear();
    } catch (e) {
    }
    navigation.navigate('LoginPage');
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          padding: 15,
          paddingTop:'15%',
          backgroundColor: '#f0f0f0',
          // marginBottom:'10%'
        }}>
        <Image
          source={require('../assets/images/janaspandana_logo.jpeg')}
          style={{ width: 30, height: 30, marginRight: 10 }}
        />
        <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#000080' }}>
          {global.stringsToRender.welcome_note}
        </Text>
      </View>

      {/* Drawer Items */}
      <DrawerContentScrollView {...props}>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      {/* Logout Button */}
      <View
        style={{
          // backgroundColor: '#f0f0f0',
        }}>
           <TouchableOpacity
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          width: '90%',
          alignSelf: 'center',
          padding: 10,
          marginVertical: 15,
          borderRadius: 5,
          marginBottom:150,
          //   borderTopWidth: 2,
          // borderTopColor: '#eee',
        }}
        onPress={() => logoutClick(navigation)}>
        <Icon name="sign-out" size={20} color="black" />
        <Text style={{ color: 'black', marginLeft: 10, fontSize: 16 }}>
          {global.stringsToRender.logout}
        </Text>
      </TouchableOpacity>
      </View>
     
    </SafeAreaView>
  );
});

// List of Drawer items
const Drawer = createDrawerNavigator();

function MyDrawer() {

    const getScreenOptions = (label) => ({
    drawerLabel: () => (
      <Text style={{fontWeight:'500' }}>
        {global.stringsToRender?.[label] || label}
      </Text>
    ),
  });

  return (

        <Drawer.Navigator
      screenOptions={{
        headerShown: false,
      }}
      drawerContent={props => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen 
        name="Home" 
        component={DashboardContainer} 
        options={getScreenOptions('home')} 
      />
      <Drawer.Screen 
        name="MyGrievance" 
        component={GrievanceList} 
        options={getScreenOptions('my_grievance')} 
      />
      <Drawer.Screen 
        name="GrievanceFeedback" 
        component={GrievanceFeedbackContainer} 
        options={getScreenOptions('grievance_feedback')} 
      />
      <Drawer.Screen 
        name="MyProfile" 
        component={MyProfile} 
        options={getScreenOptions('my_profile')} 
      />
      <Drawer.Screen 
        name="NewGrievance" 
        component={GrievanceSubmission} 
        options={getScreenOptions('new_grievance_registration')} 
      />
      <Drawer.Screen 
        name="AboutPgrs" 
        component={AboutPgrs} 
        options={getScreenOptions('about_iPGRS')} 
      />
      <Drawer.Screen 
        name="DeRegister" 
        component={DeRegister} 
        options={getScreenOptions('deRegister')} 
      />
    </Drawer.Navigator>
    // <Drawer.Navigator
    //   screenOptions={{
    //     headerShown: false
    //   }}
    //   openByDefault={false}
    //   drawerContent={props => <CustomDrawerContent {...props} />}>
    //   <Drawer.Screen  name="Home"
    //     component={DashboardContainer}
    //     options={{ drawerLabel: global.stringsToRender.home }} />
    //   <Drawer.Screen name={global.stringsToRender.my_grievance} component={GrievanceList} />
    //   <Drawer.Screen name={global.stringsToRender.grievance_feedback} component={GrievanceFeedbackContainer} />
    //   <Drawer.Screen name={global.stringsToRender.my_profile} component={MyProfile} />
    //   <Drawer.Screen name={global.stringsToRender.new_grievance_registration} component={GrievanceSubmission} />
    //   <Drawer.Screen name={global.stringsToRender.about_iPGRS} component={AboutPgrs} />
    //   <Drawer.Screen name={global.stringsToRender.deRegister} component={DeRegister} />
    // </Drawer.Navigator>
  );
}

// Home Screen component
const HomeScreen = () => {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#000" />
      <MyDrawer />
    </>
  );
};

export default HomeScreen;
