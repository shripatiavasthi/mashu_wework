/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */

import React, {useState, useEffect, useReducer} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';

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
