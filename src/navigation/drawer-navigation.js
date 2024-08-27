import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import HomeScreen from '../screens/app-screen/home-screen';
import {Dimensions} from 'react-native';
import DataPrivacy from '../components/data-privacy/data-privacy';

const Drawer = createDrawerNavigator();
const screenWidth = Dimensions.get('window').width;

const DrawerNavigation = () => {
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      screenOptions={{
        drawerPosition: 'right',
        headerShown: false,
        drawerStyle: {
          width: screenWidth,
        },
      }}>
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="data-use-screen" component={DataPrivacy} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigation;
