import React, {Component, useState, useContext, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  Text,
  Image,
  ScrollView,
  StatusBar,
} from 'react-native';

// splash screen
// import SplashScreen from 'react-native-splash-screen';

// styles
import {COLORS} from '../../assets/styles/imports/variables';
import {GLOBAL_STYLE} from '../../assets/styles/global-style';

// images
import {GLOBAL_IMAGES} from '../../assets/images/global-images';

// components
import {Btn, RadioList, Loader} from '../../components/index';

// navigation
import NavigationService from '../../navigation/navigation-service';

// redux
import {AuthContext} from '../../redux/store';

// navigation
import {useIsFocused} from '@react-navigation/native';
import {getData, storeData} from '../../utils/helper/localStorage';

const LanguageSelectionScreen = () => {
  const isFocused = useIsFocused();
  
  const [loading, setLoading] = useState(true);

  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);

  useEffect(() => {
    setTimeout(() => {
      setLoading(true);
    }, 2900);
  }, []);

  return (
    <SafeAreaView
      style={[GLOBAL_STYLE.safeAreaView]}>
      {isFocused && (
        <View
          style={{
            backgroundColor: COLORS.tertiaryColor,
            height: StatusBar.currentHeight,
          }}>
          <SafeAreaView>
            <StatusBar
              translucent
              backgroundColor={COLORS.tertiaryColor}
              barStyle={'dark-content'}
            />
          </SafeAreaView>
        </View>
      )}
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}>
        <View style={[GLOBAL_STYLE.container]}>
          
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LanguageSelectionScreen;
