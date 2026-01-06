/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */

import React, { useState, useEffect, useReducer } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  PermissionsAndroid,
  Alert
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
// import SplashScreen from 'react-native-splash-screen';

// import AppNavigator from './src/navigation/index';
import AppStack from './src/navigation/app-navigation';
import RootStack from './src/navigation/root-navigation';

// redux management
import { AuthContext, initialState, loginReducer } from './src/redux/store';

// components
import { Loader, MainHeader } from './src/components';

// utils
import { getData, storeData } from './src/utils/helper/localStorage';
//import USER_HEALTH_API from './src/utils/helper/API/USER_HEALTH_API';
import { COLORS } from './src/assets/styles/imports/variables';

// navigation

//no internet
import NoInternet from './src/components/no-internet';
import { useNetInfo } from '@react-native-community/netinfo';
import DataPrivacy from './src/components/data-privacy/data-privacy';
import { HeaderProvider } from './src/components/header/header-context';
import USER_API from './src/utils/helper/API/USER_API';
import { SafeAreaView } from 'react-native-safe-area-context';

const App = () => {
  const netInfo = useNetInfo();
  let isNetConnected = true;
  isNetConnected = netInfo.isConnected;

  const [loginState, dispatch] = useReducer(loginReducer, initialState);

  const [auth, setAuth] = useState(true);


  // async function requestUserPermission() {
  //   const authStatus = await messaging().requestPermission();
  //   const enabled =
  //     authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
  //     authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  //   if (enabled) {
  //     console.log('Authorization status:', authStatus);
  //   }
  // }

  // const getFcmToken = async () => {
  //   const fcmToken = await messaging().getToken();
  //   if (fcmToken) {
  //     Alert.alert('Your Firebase Token is:', fcmToken);
  //     console.log('Your Firebase Token is:', fcmToken);
  //   } else {
  //     console.log('Failed', 'No token received');
  //   }
  // };

  // React.useEffect(() => {
  //   const initFCM = async () => {
  //     await messaging().requestPermission();
  //     const token = await messaging().getToken();
  //     console.log('FCM TOKEN:', token);
  //   };

  //   initFCM();
  //   getFcmToken()
  //   requestUserPermission()
  // }, []);




  const msgHandler = async () => {
    // handles notification received in background.
    const saveStatusToStorage = async (key, value) => {
      try {
        await storeData(key, value);
        dispatch({ type: 'UPDATE_BADGE_STATUS', badgeStatus: value });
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

    // For android devices running android 13 or API Version 33 & android 14 or above
    if (Platform.OS === 'android' && Platform.Version >= 33)
      await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);

    const token = await messaging().getToken();
    const apnToken = await messaging().getAPNSToken();
    dispatch({ type: 'FCM_TOKEN', fcmToken: token });

    console.log('FCM TOKEN ===>', token);
    console.log('APN TOKEN ===>', apnToken);

    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Authorization status:', authStatus);
      const token = await messaging().getToken();
      console.log('FCM Token:', token);
      // You might want to send this token to your server
    }
  }

  const getDataUseStatus = async token => {
    const res = await USER_API.GET_DATA_USE_STATUS(token);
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
      const firstname = await getData('@firstname');
      const lastname = await getData('@lastname');
      if (data != null && user != null) {
        console.log('checkForAuthToken', user, data);
        dispatch({
          type: 'LOGIN',
          username: user,
          authToken: data,
          firstname: firstname,
          lastname: lastname,
        });
        getDataUseStatus(data);
      } else {
        setAuth(false);
      }
    } catch (error) {
      console.log('Error: ', error);
    }
  };

  useEffect(() => {
    // SplashScreen.hide();
    setAuth(true);
    msgHandler();
    checkForAuthToken();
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
      dispatch({ type: 'REFRESH_FCM_TOKEN', refreshFCMToken: false });
    }
  }, [loginState.refreshFCMToken]);

  // useEffect(() => {
  //   if (loginState.dataUseStatus) {
  //     setAuth(false);
  //   }
  // }, [loginState.dataUseStatus]);

  useEffect(() => {
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      console.log('A new FCM message arrived!', JSON.stringify(remoteMessage));
    });

    return unsubscribe;
  }, []);

  return (
    <>
      <StatusBar backgroundColor="#264d9b" barStyle="dark-content" />

      <SafeAreaView style={{ flex: 1, paddingTop: Platform.OS === 'ios' ? 20 : 0 }}>
        <PaperProvider>
          <React.Fragment>
            <AuthContext.Provider value={{ loginState, dispatch }}>
              <HeaderProvider>
                <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? "padding" : 'height'}>
                  {
                    // Check if user has authToken. If not then redirect to rootStack else appStack.
                    auth ? (
                      <Loader bgColor={COLORS.primaryColor} />
                    ) : loginState.username != null &&
                      loginState.authToken != null ? (
                      loginState?.dataUseStatus == false ? (
                        // <DataPrivacy status={false} label={'Acknowledge'} />
                        <></>
                      ) : (
                        <AppStack />
                      )
                    ) : (



                      <RootStack />
                    )
                  }
                  {!isNetConnected && <NoInternet />}
                </KeyboardAvoidingView>
              </HeaderProvider>
            </AuthContext.Provider>
          </React.Fragment>
        </PaperProvider>
      </SafeAreaView></>
  );
};

export default App;
