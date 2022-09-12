import React, {Component, useState, useContext, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  Text,
  Image,
  ScrollView,
  StatusBar,
  useWindowDimensions,
} from 'react-native';
import {Svg, Image as ImageSvg, SvgUri} from 'react-native-svg';
import {TextInput, Button, IconButton} from 'react-native-paper';
import RenderHTML from 'react-native-render-html';

// splash screen
// import SplashScreen from 'react-native-splash-screen';

// styles
import {COLORS} from '../../../assets/styles/imports/variables';
import {GLOBAL_STYLE} from '../../../assets/styles/global-style';
import {FORM_STYLE} from '../../../assets/styles/imports/form-style';
import THEMES from '../../../assets/styles/themes';

// images

import SurveySvg from '../../../assets/images/imports/illustration/survey.svg';
import {
  GLOBAL_IMAGES,
  GLOBAL_ILLUSTRATION,
} from '../../../assets/images/global-images';
import ArrowRightSvg from '../../../assets/images/imports/icons/arrow-right.svg';
import SurveyListSvg from '../../../assets/images/imports/illustration/survey-list.svg';

// components
import {
  Btn,
  RadioList,
  Loader,
  MainHeader,
  InfoCard,
} from '../../../components/index';

// navigation
import NavigationService from '../../../navigation/navigation-service';

// redux
import {AuthContext} from '../../../redux/store';

// navigation
import {useIsFocused} from '@react-navigation/native';
import {STYLE} from './style';

const SurveyListScreen = () => {
  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);

  useEffect(() => {}, []);

  return (
    <SafeAreaView style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
      <MainHeader
        statusBg={COLORS.whiteColor}
        barStyle={'dark-content'}
        homeAction={true}
      />
      <ScrollView
        style={[GLOBAL_STYLE.safeAreaView]}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}>
        <View style={[GLOBAL_STYLE.container]}>
          <View style={[STYLE.cardBlankWrap]}>
            <InfoCard
              image={<SurveySvg />}
              title="Workforce survey"
              btn={
                <View style={[STYLE.btnWrap]}>
                  <Btn
                    label=""
                    mode="contained"
                    color={COLORS.primaryColor}
                    labelColor={COLORS.primaryDarkColor}
                    size="default"
                    icon={<ArrowRightSvg style={{marginLeft: 20}} />}
                    onPress={() => {
                      NavigationService.navigate('survey-quiz-screen');
                    }}
                    // onPress={() => {}}
                  />
                </View>
              }
            />
          </View>
        </View>
        <View style={{height: 100}}></View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SurveyListScreen;
