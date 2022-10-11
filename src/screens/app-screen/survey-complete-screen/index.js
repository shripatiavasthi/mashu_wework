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
import ArrowLeftSvg from '../../../assets/images/imports/icons/arrow-left-white.svg';
import SuccessSvg from '../../../assets/images/imports/illustration/success.svg';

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

// services
import {SURVEY_QUIZ} from '../../../services/service';

// utils
import {removeData, storeData} from '../../../utils/helper/localStorage';

const SurveyCompleteScreen = () => {
  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);

  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [surveyQuizList, setSurveyQuizList] = useState(SURVEY_QUIZ);

  useEffect(() => {}, []);

  return (
    <SafeAreaView style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
      <MainHeader statusBg={COLORS.whiteColor} barStyle={'dark-content'} />
      <ScrollView
        style={[GLOBAL_STYLE.safeAreaView]}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
      >
        <View style={[GLOBAL_STYLE.container]}>
          <View style={[STYLE.successCardWrap]}>
            <View style={[STYLE.imgWrap]}>
              <SuccessSvg />
            </View>
            <View style={[STYLE.textWrap]}>
              <Text style={[STYLE.title]}>Congratulations</Text>
              <Text style={[STYLE.subTitle]}>
                Your survey has been successfully submitted
              </Text>
            </View>
            <View style={[STYLE.btnWrap]}>
              <Btn
                label="Back to the home"
                mode="contained"
                color={COLORS.primaryColor}
                labelColor={COLORS.whiteColor}
                size="default"
                icon={<ArrowLeftSvg style={{marginLeft: 20}} />}
                onPress={() => {
                  dispatch({type: 'SURVEY_COMPLETE_STATUS', isCompleted: true});
                  dispatch({type: 'SURVEY_STATUS', inProgress: false});
                  storeData('@surveyCompleteStatus', true);
                  storeData('@surveyStatus', false);
                  removeData('@answerId')
                    .then(res =>
                      console.log('AnswerId removed from local-storage'),
                    )
                    .catch(error => console.log(error));
                  dispatch({
                    type: 'ANSWER_ID',
                    answerId: null,
                  });

                  NavigationService.navigate('home-screen');
                }}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SurveyCompleteScreen;
