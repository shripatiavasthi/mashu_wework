import React from 'react';
import DataPrivacy from '../components/data-privacy/data-privacy';
import {createStackNavigator} from '@react-navigation/stack';
import DrawerScreen from '../screens/app-screen/drawer-screen';
import CompletedSurveys from '../screens/app-screen/completed-surveys-list-screen/completed-surveys';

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
      <Stack.Screen
        name="completed-survey-list-screen"
        component={CompletedSurveys}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default DrawerNavigation;
