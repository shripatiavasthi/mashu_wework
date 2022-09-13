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
import moment from 'moment/moment';
import RenderHTML from 'react-native-render-html';

// splash screen
// import SplashScreen from 'react-native-splash-screen';

// styles
import {COLORS} from '../../../assets/styles/imports/variables';
import {GLOBAL_STYLE} from '../../../assets/styles/global-style';
import {STYLE} from './style';

// images
import ArrowRightSvg from '../../../assets/images/imports/icons/arrow-right.svg';

// components
import {
  Btn,
  MainHeader,
  HealthCheckStep,
  HealthCheckSleep,
  SurveyPendingCard,
  SurveyStatusCard,
} from '../../../components/index';

// navigation
import NavigationService from '../../../navigation/navigation-service';

// redux
import {AuthContext} from '../../../redux/store';

// navigation
import {useIsFocused} from '@react-navigation/native';

// utils
import {getData, storeData} from '../../../utils/helper/localStorage';
import {SURVEY_QUIZ} from '../../../services/service';

const HomeScreen = () => {
  const {width} = useWindowDimensions();

  const isFocused = useIsFocused();

  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);

  useEffect(() => {
    storeData('@surveyJSON', SURVEY_QUIZ).then(res => console.log('DATA SET'));

    getData('@surveyStatus')
      .then(res => {
        if (res == null) {
          res = false;
        }
        dispatch({type: 'SURVEY_STATUS', inProgress: res});
      })
      .catch(err => console.log('Error: ', err));

    getData('@currentQuiz')
      .then(res => {
        if (res == null) {
          res = 0;
        }
        dispatch({type: 'CURRENT_QUIZ', currentQuiz: res});
      })
      .catch(err => console.log('Error: ', err));

    getData('@surveyCompleteStatus')
      .then(res => {
        if (res == null) {
          res = false;
        }
        dispatch({type: 'SURVEY_COMPLETE_STATUS', isCompleted: res});
      })
      .catch(err => console.log('Error: ', err));
  }, []);

  return (
    <SafeAreaView style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
      <MainHeader
        statusBg={COLORS.whiteColor}
        barStyle={'dark-content'}
        homeAction={false}
      />
      <ScrollView
        style={[GLOBAL_STYLE.safeAreaView]}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}>
        <View style={[GLOBAL_STYLE.container, STYLE.divider]}>
          <View style={[STYLE.titleWrap]}>
            <View style={[STYLE.titleWelcomeWrap]}>
              <Text style={[STYLE.titleLight]}>Welcome </Text>
              <Text style={[STYLE.title]}>{loginState.username}</Text>
            </View>
            <Text style={[STYLE.subTitle]}>
              {moment(new Date()).format('dddd, MMM D, YYYY')}
            </Text>
          </View>
          <View style={[STYLE.titleWrap]}>
            <Text style={[STYLE.title]}>Today</Text>
          </View>
          {!loginState.permissions ? (
            <View style={[STYLE.healthCheckWrap]}>
              <View style={[STYLE.healthCheckPermissionWrap]}>
                <RenderHTML
                  contentWidth={width}
                  source={{
                    html: "<p style='color: #000000; font-size: 16px; font-weight: 400; font-family: 'Poppins-Regular''>You have not given permissions to capture the health information, please visit the <span style='font-weight: 800;'>settings of your device</span> and provide the permissions</p>",
                  }}
                />
              </View>
            </View>
          ) : (
            <View style={[STYLE.healthCheckWrap]}>
              <HealthCheckStep stepCount={800} />
              <HealthCheckSleep hour={7} minute={30} sleepHour={24} />
            </View>
          )}
        </View>
        <View style={[GLOBAL_STYLE.container]}>
          {loginState.inProgress === false ? (
            <React.Fragment>
              {loginState.isCompleted && (
                <View style={[STYLE.surveyWrap]}>
                  <SurveyStatusCard />
                </View>
              )}
            </React.Fragment>
          ) : (
            <View style={[STYLE.surveyWrap]}>
              <SurveyPendingCard />
            </View>
          )}
        </View>
        <View style={{height: 100}}></View>
      </ScrollView>
      {loginState.inProgress === true ? (
        <View style={[STYLE.btnWrap]}>
          <Btn
            label="   RESUME SURVEY   "
            mode="contained"
            color={COLORS.primaryColor}
            labelColor={COLORS.primaryDarkColor}
            size="default"
            contentStyle={{flexDirection: 'row-reverse'}}
            icon={<ArrowRightSvg />}
            onPress={() => {
              NavigationService.navigate('survey-quiz-screen', {
                currentQuiz: loginState.currentQuiz,
              });
            }}
          />
        </View>
      ) : (
        <View style={[STYLE.btnWrap]}>
          <Btn
            label="    START SURVEY    "
            mode="contained"
            color={COLORS.primaryColor}
            labelColor={COLORS.primaryDarkColor}
            size="default"
            contentStyle={{flexDirection: 'row-reverse'}}
            icon={<ArrowRightSvg />}
            onPress={() => {
              NavigationService.navigate('survey-list-screen');
            }}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

export default HomeScreen;
