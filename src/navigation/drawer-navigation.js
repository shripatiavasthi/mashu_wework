import React from 'react';
import HomeScreen from '../screens/app-screen/home-screen';
import DataPrivacy from '../components/data-privacy/data-privacy';
import {createStackNavigator} from '@react-navigation/stack';
import DrawerScreen from '../screens/app-screen/drawer-screen';

const Stack = createStackNavigator();

const DrawerNavigation = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="DrawerScreen"
        component={DrawerScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="data-use-screen"
        component={DataPrivacy}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default DrawerNavigation;
