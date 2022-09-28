import React, {useState, useEffect} from 'react';
import {
  SafeAreaView,
  Text,
  View,
  ScrollView,
  ImageBackground,
  Dimensions,
} from 'react-native';
import {ActivityIndicator} from 'react-native-paper';
import NetInfo from '@react-native-community/netinfo';
import {useNetInfo} from '@react-native-community/netinfo';

// styles
import {NO_INTERNET_STYLE} from './no-internet-style';
import {GLOBAL_ICON} from '../../assets/images/global-images';
import {COLORS} from '../../assets/styles/imports/variables';

// components
import {Btn} from '../../components';

const NoInternet = () => {
  const netInfo = useNetInfo();
  const checkInternet = () => {
    alert('Please check your internet connection');
  };

  return (
    <SafeAreaView style={[NO_INTERNET_STYLE.safeAreaView]}>
      <View style={[NO_INTERNET_STYLE.upperContentWrap]}></View>
      <View style={[NO_INTERNET_STYLE.alertWrap]}>
        <ImageBackground
          source={GLOBAL_ICON.noInternet}
          style={[NO_INTERNET_STYLE.imageWrap]}
        />
        <View style={[NO_INTERNET_STYLE.textWrapContainer]}>
          <Text style={[NO_INTERNET_STYLE.text]}>
            Oops! Looks like your device is not connected to the internet
          </Text>
        </View>
        <View style={[NO_INTERNET_STYLE.btnWrap]}>
            <Btn
                label="Retry"
                mode="contained"
                color={COLORS.primaryColor}
                labelColor={COLORS.primaryDarkColor}
                size="default"
                onPress={() => {
                    checkInternet();
                }}
            />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default NoInternet;
