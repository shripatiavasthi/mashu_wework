import React, {useEffect} from 'react';

// plugin
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';

// screens
import LoginScreen from '../screens/on-boarding-screen/login-screen/index';

// navigation
import {navigationRef} from './navigation-service';

const Stack = createStackNavigator();

const RootStack = props => {
  const {userName, userToken, userType, subjectMatter, gender} = props;

  useEffect(() => {}, []);

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator initialRouteName="login-screen">
        <Stack.Screen
          name="login-screen"
          component={LoginScreen}
          options={{
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootStack;
