/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */

import React, {useState, useEffect, useReducer} from 'react';
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import GoogleFit, {Scopes} from 'react-native-google-fit';

import {
  Provider as PaperProvider,
  configureFonts,
  DarkTheme as PaperDarkTheme,
  DefaultTheme as PaperDefaultTheme,
} from 'react-native-paper';
import {
  DefaultTheme as NavigationDefaultTheme,
  DarkTheme as NavigationDarkTheme,
} from '@react-navigation/native';
import messaging from '@react-native-firebase/messaging';

import {
  Colors,
  DebugInstructions,
  Header,
  LearnMoreLinks,
  ReloadInstructions,
} from 'react-native/Libraries/NewAppScreen';

// import AppNavigator from './src/navigation/index';
import AppStack from './src/navigation/app-navigation';
import RootStack from './src/navigation/root-navigation';

// redux management
import {AuthContext, initialState, loginReducer} from './src/redux/store';

// components
import {Loader} from './src/components';

// utils
import {getData} from './src/utils/helper/localStorage';

const App = () => {
  const [loginState, dispatch] = useReducer(loginReducer, initialState);

  // const [auth, setAuth] = useState(false);
  async function requestUserPermission() {
    const authStatus = await messaging().requestPermission();
    const token = await messaging().getToken();
    console.log(token);
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Authorization status:', authStatus);
    }
  }

  const androidHealthCheck = () => {
    const options = {
      scopes: [Scopes.FITNESS_ACTIVITY_READ, Scopes.FITNESS_SLEEP_READ],
    };
    GoogleFit.authorize(options)
      .then(authResult => {
        if (authResult.success) {
          // dispatch('AUTH_SUCCESS');
          console.log('Auth Success');
          dispatch({type: 'HEALTH_CHECK_PERMISSIONS', permissions: true});
          var today = new Date();
          var lastWeekDate = new Date(
            today.getFullYear(),
            today.getMonth(),
            today.getDate() - 7,
          );
          const opt = {
            startDate: lastWeekDate.toISOString(), // required ISO8601Timestamp
            endDate: today.toISOString(), // required ISO8601Timestamp
            bucketUnit: 'DAY', // optional - default "DAY". Valid values: "NANOSECOND" | "MICROSECOND" | "MILLISECOND" | "SECOND" | "MINUTE" | "HOUR" | "DAY"
            bucketInterval: 1, // optional - default 1.
          };
          let fetchStepsData = async opt => {
            // const res = await GoogleFit.getDailySteps(opt);
            // console.log('RESPONSE', res);
            const res = await GoogleFit.getDailyStepCountSamples(opt);
            if (res.length !== 0) {
              for (var i = 0; i < res.length; i++) {
                if (
                  res[i].source === 'com.google.android.gms:estimated_steps'
                ) {
                  let data = res[i].steps.reverse();

                  console.log('Daily Steps: ', data[0].value);
                  dispatch({type: 'SET_STEPS_COUNT', steps: data[0].value});
                  // setdailySteps(data[0].value);
                }
              }
            } else {
              console.log('Not Found');
            }
          };
          // call fetchSteps
          fetchStepsData(opt);

          let fetchSleepData = async opt => {
            var midnight = new Date();
            midnight.setHours(0, 0, 0, 0);
            let sleepTotal = 0;
            const res = await GoogleFit.getSleepSamples(opt);
            console.log(res);
            // res.length > 0
            //   ? console.log('RAW SLEEP DATA 💤 :', res)
            //   : console.log('NO SLEEP DATA ☹️');
            console.log(res);

            for (var i = 0; i < res.length; i++) {
              console.log(new Date(res[i].endDate) > Date.parse(midnight));
              if (new Date(res[i].endDate) > Date.parse(midnight)) {
                if (new Date(res[i].startDate) > Date.parse(midnight)) {
                  sleepTotal +=
                    Date.parse(res[i].endDate) - Date.parse(res[i].startDate);
                } else {
                  sleepTotal +=
                    Date.parse(res[i].endDate) - Date.parse(midnight);
                }
                if (
                  i + 1 < res.length &&
                  Date.parse(res[i].startDate) < Date.parse(res[i + 1].endDate)
                ) {
                  sleepTotal -=
                    Date.parse(res[i + 1].endDate) -
                    Date.parse(res[i].startDate);
                }
              }
            }

            console.log(
              Math.round((sleepTotal / (1000 * 60 * 60)) * 100) / 100,
              'SLEEP TOTAL',
            );

            let sleepCount =
              Math.round((sleepTotal / (1000 * 60 * 60)) * 100) / 100;

            dispatch({type: 'SET_SLEEP_COUNT', sleep: sleepTotal});
          };

          fetchSleepData(opt);
          // if successfully authorized, fetch data
        } else {
          console.log('AUTH DENIED', authResult.message);
          dispatch({type: 'HEALTH_CHECK_PERMISSIONS', permissions: false});
          // dispatch('AUTH_DENIED', authResult.message);
        }
      })
      .catch(() => {
        // dispatch('AUTH_ERROR');
        console.log('AUTH ERROR');
      });
  };

  // function to check if user has authToken or not.
  const checkForAuthToken = async () => {
    try {
      const data = await getData('@authToken');
      const user = await getData('@username');
      if (data != null && user != null) {
        dispatch({type: 'LOGIN', username: user, authToken: data});
      }
    } catch (error) {
      console.log('Error: ', error);
    }
  };

  useEffect(() => {
    Platform.OS === 'android' && androidHealthCheck();
    Platform.OS === 'android' && requestUserPermission();
    checkForAuthToken();
  }, []);

  return (
    <PaperProvider>
      <React.Fragment>
        <AuthContext.Provider value={{loginState, dispatch}}>
          {
            // Check if user has authToken. If not then redirect to rootStack else appStack.
            loginState.username != null && loginState.authToken != null ? (
              <AppStack />
            ) : (
              <RootStack />
            )
          }
        </AuthContext.Provider>
        {/* {isNetConnected ?
          
          :
          <NoInternet />} */}
      </React.Fragment>
    </PaperProvider>
  );
};

export default App;
