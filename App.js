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
// import GoogleFit, {Scopes} from 'react-native-google-fit';
// import AppleHealthKit, {
//   HealthValue,
//   HealthKitPermissions,
// } from 'react-native-health';

import {
  Provider as PaperProvider,
  configureFonts,
  DarkTheme as PaperDarkTheme,
  DefaultTheme as PaperDefaultTheme,
} from 'react-native-paper';

import messaging from '@react-native-firebase/messaging';

// splash screen
import SplashScreen from 'react-native-splash-screen';

// import AppNavigator from './src/navigation/index';
import AppStack from './src/navigation/app-navigation';
import RootStack from './src/navigation/root-navigation';

// redux management
import {AuthContext, initialState, loginReducer} from './src/redux/store';

// components
import {Loader} from './src/components';

// utils
import {getData, storeData} from './src/utils/helper/localStorage';
//import USER_HEALTH_API from './src/utils/helper/API/USER_HEALTH_API';
import {COLORS} from './src/assets/styles/imports/variables';

// navigation

//no internet
import NoInternet from './src/components/no-internet';
import {useNetInfo} from '@react-native-community/netinfo';
import DataPrivacy from './src/components/data-privacy/data-privacy';

import {PermissionsAndroid} from 'react-native';

const App = () => {
  const netInfo = useNetInfo();
  let isNetConnected = true;
  isNetConnected = netInfo.isConnected;

  const [loginState, dispatch] = useReducer(loginReducer, initialState);

  const [auth, setAuth] = useState(true);

  const msgHandler = async () => {
    // handles notification received in background.
    const saveStatusToStorage = async (key, value) => {
      try {
        await storeData(key, value);
        dispatch({type: 'UPDATE_BADGE_STATUS', badgeStatus: value});
        console.log(
          'Data set in local-storage & redux action has been dispatched!',
        );
      } catch (err) {
        console.log(err);
      }
    };

    messaging().setBackgroundMessageHandler(async msg => {
      console.log('****SET_BACKGROUND_MESSAGE_HANDLER INVOKED****');

      dispatch({
        type: 'NOTIFICATION_UPDATE',
        notificationUpdate: new Date(Date.now()),
      });

      saveStatusToStorage('@badgeStatus', true).then(res =>
        console.log('SUCCESS'),
      );
    });

    // handles notification received in foreground.
    messaging().onMessage(async msg => {
      console.log('SET_BACKGROUND_MESSAGE_HANDLER INVOKED');

      dispatch({
        type: 'NOTIFICATION_UPDATE',
        notificationUpdate: new Date(Date.now()),
      });

      saveStatusToStorage('@badgeStatus', true).then(res =>
        console.log('SUCCESS'),
      );
    });
  };

  async function requestUserPermission() {
    const authStatus = await messaging().requestPermission();

    // For android devices running android 13 or API Version 33
    if (Platform.OS === 'android' && Platform.Version === 33)
      PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );

    console.log('PERMISSIONS', PermissionsAndroid.PERMISSIONS);
    const token = await messaging().getToken();
    const apnToken = await messaging().getAPNSToken();
    dispatch({type: 'FCM_TOKEN', fcmToken: token});

    console.log('FCM TOKEN ===>', token);
    console.log('APN TOKEN ===>', apnToken);

    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Authorization status:', authStatus);
    }

    console.log('loginState.fcmToken', loginState.fcmToken);
  }

  // const iOSHealthCheck = () => {
  //   const permissions = {
  //     permissions: {
  //       read: [
  //         AppleHealthKit.Constants.Permissions.StepCount,
  //         AppleHealthKit.Constants.Permissions.SleepAnalysis,
  //       ],
  //     },
  //   };
  //   AppleHealthKit.initHealthKit(permissions, error => {
  //     /* Called after we receive a response from the system */
  //     console.log('Success!');

  //     if (error) {
  //       console.log(error);
  //       dispatch({
  //         type: 'HEALTH_CHECK_PERMISSIONS',
  //         permissions: false,
  //       });
  //       console.log('[ERROR] Cannot grant permissions!');
  //     }

  //     var today = new Date();
  //     var lastWeekDate = new Date(
  //       today.getFullYear(),
  //       today.getMonth(),
  //       today.getDate() - 1,
  //     );
  //     const options = {
  //       startDate: lastWeekDate.toISOString(),
  //       endDate: today.toISOString(),
  //       period: 140,
  //       limit: 10,
  //     };

  //     AppleHealthKit.getSleepSamples(options, (err, res) => {
  //       console.log('RUNNING SLEEP FUNCTION');
  //       if (err) {
  //         return;
  //       }
  //       console.log('SLEEP DATA: ', res);
  //       var midnight = new Date();
  //       midnight.setHours(0, 0, 0, 0);
  //       var sleepTotal = 0;
  //       for (var i = 0; i < res.length; i++) {
  //         let endDateResult = `${res[i].endDate.slice(0, -5)}Z`;
  //         let startDateResult = `${res[i].startDate.slice(0, -5)}Z`;
  //         let parseEndDateResult = Date.parse(endDateResult);
  //         let parseStartDateResult = Date.parse(startDateResult);

  //         console.log('Hie', parseEndDateResult > Date.parse(midnight));
  //         if (parseEndDateResult > Date.parse(midnight)) {
  //           console.log('in 0');
  //           if (parseStartDateResult > Date.parse(midnight)) {
  //             sleepTotal += parseEndDateResult - parseStartDateResult;
  //             console.log('in 1');
  //           } else {
  //             sleepTotal += parseEndDateResult - Date.parse(midnight);
  //             console.log('in 2');
  //           }
  //           if (
  //             i + 1 < res.length &&
  //             parseStartDateResult <
  //               Date.parse(`${res[i + 1].endDate.slice(0, -5)}Z`)
  //           ) {
  //             console.log('in 3');
  //             sleepTotal -=
  //               Date.parse(`${res[i + 1].endDate.slice(0, -5)}Z`) -
  //               parseStartDateResult;
  //           }
  //         } else {
  //           console.log('no data found.');
  //         }
  //       }

  //       //setSleep(Math.round((sleepTotal / (1000 * 60 * 60)) * 100) / 100);
  //       console.log('sleepTotal', sleepTotal);
  //       dispatch({type: 'SET_SLEEP_COUNT', sleep: sleepTotal});
  //     });

  //     AppleHealthKit.getDailyStepCountSamples(options, (err, results) => {
  //       if (err) {
  //         dispatch({
  //           type: 'HEALTH_CHECK_PERMISSIONS',
  //           permissions: false,
  //         });

  //         return;
  //       }

  //       console.log(results);

  //       for (let index = 0; index < results.length; index++) {
  //         let data = results[0];
  //         console.log('Total yesterdays steps: ', data.value);
  //         dispatch({
  //           type: 'SET_STEPS_COUNT',
  //           steps: data.value,
  //         });
  //       }
  //     });
  //   });
  // };

  // const androidHealthCheck = () => {
  //   const options = {
  //     scopes: [Scopes.FITNESS_ACTIVITY_READ, Scopes.FITNESS_SLEEP_READ],
  //   };
  //   GoogleFit.authorize(options)
  //     .then(authResult => {
  //       if (authResult.success) {
  //         // dispatch('AUTH_SUCCESS');
  //         console.log('Auth Success');
  //         dispatch({type: 'HEALTH_CHECK_PERMISSIONS', permissions: true});
  //         var today = new Date();
  //         var lastWeekDate = new Date(
  //           today.getFullYear(),
  //           today.getMonth(),
  //           today.getDate() - 7,
  //         );
  //         const opt = {
  //           startDate: lastWeekDate.toISOString(), // required ISO8601Timestamp
  //           endDate: today.toISOString(), // required ISO8601Timestamp
  //           bucketUnit: 'DAY', // optional - default "DAY". Valid values: "NANOSECOND" | "MICROSECOND" | "MILLISECOND" | "SECOND" | "MINUTE" | "HOUR" | "DAY"
  //           bucketInterval: 1, // optional - default 1.
  //         };
  //         let fetchStepsData = async opt => {
  //           // const res = await GoogleFit.getDailySteps(opt);
  //           // console.log('RESPONSE', res);
  //           const res = await GoogleFit.getDailyStepCountSamples(opt);
  //           if (res.length !== 0) {
  //             for (var i = 0; i < res.length; i++) {
  //               if (
  //                 res[i].source === 'com.google.android.gms:estimated_steps'
  //               ) {
  //                 let data = res[i].steps.reverse();

  //                 console.log('Daily Steps: ', data[0].value);
  //                 dispatch({type: 'SET_STEPS_COUNT', steps: data[0]?.value});
  //                 console.log('Done setting steps in redux');
  //                 // setdailySteps(data[0].value);
  //               }
  //             }
  //           } else {
  //             console.log('Not Found');
  //           }
  //         };
  //         // call fetchSteps
  //         fetchStepsData(opt);

  //         let fetchSleepData = async opt => {
  //           var midnight = new Date();
  //           midnight.setHours(0, 0, 0, 0);
  //           let sleepTotal = 0;
  //           const res = await GoogleFit.getSleepSamples(opt);
  //           console.log(res);
  //           // res.length > 0
  //           //   ? console.log('RAW SLEEP DATA 💤 :', res)
  //           //   : console.log('NO SLEEP DATA ☹️');
  //           console.log(res);

  //           for (var i = 0; i < res.length; i++) {
  //             console.log(new Date(res[i].endDate) > Date.parse(midnight));
  //             if (new Date(res[i].endDate) > Date.parse(midnight)) {
  //               if (new Date(res[i].startDate) > Date.parse(midnight)) {
  //                 sleepTotal +=
  //                   Date.parse(res[i].endDate) - Date.parse(res[i].startDate);
  //               } else {
  //                 sleepTotal +=
  //                   Date.parse(res[i].endDate) - Date.parse(midnight);
  //               }
  //               if (
  //                 i + 1 < res.length &&
  //                 Date.parse(res[i].startDate) < Date.parse(res[i + 1].endDate)
  //               ) {
  //                 sleepTotal -=
  //                   Date.parse(res[i + 1].endDate) -
  //                   Date.parse(res[i].startDate);
  //               }
  //             }
  //           }

  //           console.log(
  //             Math.round((sleepTotal / (1000 * 60 * 60)) * 100) / 100,
  //             'SLEEP TOTAL',
  //           );

  //           let sleepCount =
  //             Math.round((sleepTotal / (1000 * 60 * 60)) * 100) / 100;

  //           dispatch({type: 'SET_SLEEP_COUNT', sleep: sleepTotal});
  //         };

  //         fetchSleepData(opt);
  //         // if successfully authorized, fetch data
  //       } else {
  //         console.log('AUTH DENIED', authResult.message);
  //         dispatch({type: 'HEALTH_CHECK_PERMISSIONS', permissions: false});
  //         // dispatch('AUTH_DENIED', authResult.message);
  //       }
  //     })
  //     .catch(() => {
  //       // dispatch('AUTH_ERROR');
  //       dispatch({
  //         type: 'HEALTH_CHECK_PERMISSIONS',
  //         permissions: false,
  //       });

  //       console.log('AUTH ERROR');
  //     });
  // };
  const getDataUseStatus = async token => {
    const res = await USER_API.GET_DATA_USE_STATUS(token);
    console.log('USER_API.GET_DATA_USE_STATUS checkForAuthToken', token, res);
    if (res) {
      let dataUseResponse = res.data;

      console.log('checkForDataUseStatus:', dataUseResponse);
      if (dataUseResponse.status === 'success') {
        dispatch({
          type: 'DATA_USE_STATUS',
          dataUseStatus: dataUseResponse.data_status,
        });
        setAuth(false);
        storeData('@dataUseStatus', dataUseResponse?.data_status);
      }
    }
  };

  // function to check if user has authToken or not.
  const checkForAuthToken = async () => {
    try {
      const data = await getData('@authToken');
      const user = await getData('@username');
      if (data != null && user != null) {
        console.log('checkForAuthToken', user, data);
        dispatch({type: 'LOGIN', username: user, authToken: data});
        getDataUseStatus(data);
      } else {
        setAuth(false);
      }
    } catch (error) {
      console.log('Error: ', error);
    }
  };

  useEffect(() => {
    SplashScreen.hide();
    setAuth(true);
    msgHandler();
    checkForAuthToken();
    // Platform.OS === 'android' ? androidHealthCheck() : iOSHealthCheck();
    requestUserPermission();
    // getData('@healthPermissions')
    //   .then(res => {
    //     if (res == null) {
    //       res = false;
    //     }
    //     dispatch({type: 'HEALTH_CHECK_PERMISSIONS', permissions: res});
    //   })
    //   .catch(err => console.log('Error: ', err));
  }, []);

  useEffect(() => {
    console.log('Inside refreshFCMToken useEffect');
    if (loginState.refreshFCMToken) {
      console.log(loginState.refreshFCMToken, 'loginState.refreshFCMToken');
      console.log('Inside refreshFCMToken if condition');
      requestUserPermission();
      dispatch({type: 'REFRESH_FCM_TOKEN', refreshFCMToken: false});
    }
  }, [loginState.refreshFCMToken]);

  // useEffect(() => {
  //   if (loginState.dataUseStatus) {
  //     setAuth(false);
  //   }
  // }, [loginState.dataUseStatus]);

  return (
    <PaperProvider>
      <React.Fragment>
        <AuthContext.Provider value={{loginState, dispatch}}>
          {
            // Check if user has authToken. If not then redirect to rootStack else appStack.
            auth ? (
              <Loader bgColor={COLORS.primaryColor} />
            ) : loginState.username != null && loginState.authToken != null ? (
              loginState?.dataUseStatus == false ? (
                <DataPrivacy status={false} label={'Acknowledge'} />
              ) : (
                <AppStack />
              )
            ) : (
              <RootStack />
            )
          }
          {!isNetConnected && <NoInternet />}
        </AuthContext.Provider>
      </React.Fragment>
    </PaperProvider>
  );
};

export default App;
