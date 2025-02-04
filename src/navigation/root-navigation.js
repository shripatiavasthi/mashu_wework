import React, {useEffect} from 'react';

// plugin
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';

// screens
import LoginScreen from '../screens/on-boarding-screen/login-screen/index';

// navigation
import {navigationRef} from './navigation-service';
import DataPrivacy from '../components/data-privacy/data-privacy';
import {MainHeader} from '../components';
import ForgotPassword from '../screens/on-boarding-screen/forgot-password';
import EmailSent from '../screens/on-boarding-screen/email-sent-screen';

const Stack = createStackNavigator();

const RootStack = props => {
  const {userName, userToken, userType, subjectMatter, gender} = props;

  useEffect(() => {}, []);

  return (
    <NavigationContainer ref={navigationRef}>
      <MainHeader />
      <Stack.Navigator initialRouteName="login-screen">
        <Stack.Screen
          name="login-screen"
          component={LoginScreen}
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
          name="forgot-screen"
          component={ForgotPassword}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="email-sent-screen"
          component={EmailSent}
          options={{
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootStack;
