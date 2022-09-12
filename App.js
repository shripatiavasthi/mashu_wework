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


const App = () => {
  const [loginState, dispatch] = useReducer(loginReducer, initialState);

  const [auth, setAuth] = useState(false);

  


  return (
    <PaperProvider>
      <React.Fragment>
        <AuthContext.Provider value={{loginState, dispatch}}>
          {loginState.username != null ? (
            auth ? (
              <Loader />
            ) : (
              <AppStack/>
            )
          ) : (
            <RootStack/>
          )}
        </AuthContext.Provider>
        {/* {isNetConnected ?
          
          :
          <NoInternet />} */}
      </React.Fragment>
    </PaperProvider>
  )
};


export default App;
