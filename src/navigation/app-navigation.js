import React, {useEffect} from 'react';

// plugin
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';

// screens
import HomeScreen from '../screens/app-screen/home-screen';
import SurveyListScreen from '../screens/app-screen/survey-list-screen';
import SurveyQuizScreen from '../screens/app-screen/survey-quiz-screen';
import SurveyCompleteScreen from '../screens/app-screen/survey-complete-screen';
import NotificationListScreen from '../screens/app-screen/notification-screen/notification-list';
import NotificationDetailsScreen from '../screens/app-screen/notification-screen/notification-detail';

// navigation
import {navigationRef} from './navigation-service';
import DataPrivacy from '../components/data-privacy/data-privacy';
import DrawerNavigation from './drawer-navigation';
import {MainHeader} from '../components';
import Notification from '../components/local-notification/notification';

const Stack = createStackNavigator();

const AppStack = props => {
  const {userName, userToken, userType, subjectMatter, gender} = props;

  useEffect(() => {}, []);
  return (
    <NavigationContainer ref={navigationRef}>
      <MainHeader />
      <Stack.Navigator initialRouteName="home-screen">
        <Stack.Screen
          name="home-screen"
          component={HomeScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Drawer"
          component={DrawerNavigation}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="survey-list-screen"
          component={SurveyListScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="survey-quiz-screen"
          component={SurveyQuizScreen}
          options={{
            headerShown: false,
            gestureEnabled: false,
          }}
        />
        <Stack.Screen
          name="survey-complete-screen"
          component={SurveyCompleteScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="notify-list-screen"
          component={NotificationListScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="notify-details-screen"
          component={NotificationDetailsScreen}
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
      <Notification />
    </NavigationContainer>
  );
};

export default AppStack;
