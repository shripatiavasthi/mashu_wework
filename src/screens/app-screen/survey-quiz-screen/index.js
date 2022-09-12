import React, {Component, useState, useContext, useEffect, useCallback} from 'react';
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
import {ProgressBar, TextInput} from 'react-native-paper';
import RenderHTML from 'react-native-render-html';
// import Slider from 'rn-range-slider';


// splash screen
// import SplashScreen from 'react-native-splash-screen';

// styles
import {COLORS} from '../../../assets/styles/imports/variables';
import {GLOBAL_STYLE} from '../../../assets/styles/global-style';
import {FORM_STYLE} from '../../../assets/styles/imports/form-style';
import THEMES from '../../../assets/styles/themes';

// images
import ArrowRightSvg from '../../../assets/images/imports/icons/arrow-right.svg';
import ArrowLeftSvg from '../../../assets/images/imports/icons/arrow-left.svg';

// components
import {
  Btn,
  RadioList,
  Loader,
  MainHeader,
  CalendarPicker,
  CheckboxList,
  Tabs,
  RangeSlider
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
import {getData, storeData} from '../../../utils/helper/localStorage';
import { GLOBAL_ICON, GLOBAL_IMAGES } from '../../../assets/images/global-images';
import RailSvg from '../../../assets/images/imports/illustration/range-rail.svg';

const SurveyQuizScreen = props => {
  const {width} = useWindowDimensions();
  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);

  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [surveyQuizList, setSurveyQuizList] = useState([]);

  useEffect(() => {
    // if currentQuiz in props.route.params
    if (props.route.params) {
      setCurrentQuiz(props.route.params.currentQuiz);
    }

    getData('@surveyJSON').then(res => {
      if (res != null) {
        setSurveyQuizList(res);
      } else {
        setSurveyQuizList(SURVEY_QUIZ);
      }
    });
  }, []);

  // previous quiz action
  const previousQuiz = () => {
    console.log(currentQuiz);
    if (currentQuiz == 0) {
      dispatch({type: 'CURRENT_QUIZ', currentQuiz: currentQuiz});
      NavigationService.navigate('survey-list-screen');
    } else {
      setCurrentQuiz(currentQuiz - 1);
      storeData('@currentQuiz', currentQuiz);
      storeData('@surveyStatus', true);
      dispatch({type: 'SURVEY_STATUS', inProgress: true});
      dispatch({type: 'CURRENT_QUIZ', currentQuiz: currentQuiz - 1});
    }
  };

  // next quiz action
  const nextQuiz = () => {
    console.log(currentQuiz);
    if (SURVEY_QUIZ.length - 1 == currentQuiz) {
      NavigationService.navigate('survey-complete-screen');
    } else {
      dispatch({type: 'SURVEY_STATUS', inProgress: true});
      dispatch({type: 'CURRENT_QUIZ', currentQuiz: currentQuiz + 1});
      storeData('@currentQuiz', currentQuiz);
      storeData('@surveyStatus', true);
      setCurrentQuiz(currentQuiz + 1);
    }
  };

  // check for selected options and mandatory questions.
  const checkForSelectedOptions = obj => {
    if (obj?.isMandatory) {
      if (obj?.options.length > 0) {
        return obj?.options.every(item => {
          if (item.isSelected === true) {
            return false;
          } else {
            return true;
          }
        });
      } else if (obj?.answer.length > 0) {
        return false;
      } else {
        return true;
      }
    } else {
      return false;
    }
  };

  // const renderThumb = useCallback(() => <Image source={GLOBAL_ICON.fillCircle} style={{width: 20, height: 20, resizeMode: 'cover'}}/>, []);
  // const renderThumb = useCallback(() => <Image source={GLOBAL_ICON.fillCircleWhite} style={{width: 32, height: 32, resizeMode: 'cover', top: -11}}/>, []);
  // const renderRail = useCallback(() => <Image source={GLOBAL_IMAGES.rangeRail} style={{width: width - 24, height: 70, marginLeft: -24, resizeMode:"stretch"}}/>, []);
  // const renderRailSelected = useCallback(() => {}, []);
  // const renderLabel = useCallback(value => <View style={{ alignItems: 'center',
  // padding: 8,
  // backgroundColor: COLORS.whiteColor,
  // borderRadius: 4}}>
  //   <Text style={{fontSize: 16,
  //   color: COLORS.textColor,}}>{value}</Text>
  // </View>, []);
  // const renderNotch = useCallback(() => <Image source={GLOBAL_ICON.fillCircle} style={{width: 20, height: 20, resizeMode: 'cover'}}/>, []);
  // const handleValueChange = useCallback((low, high) => {
  //   console.log(low, high)
  // }, []);

  return (
    <SafeAreaView style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
      <MainHeader
        statusBg={COLORS.whiteColor}
        barStyle={'dark-content'}
        homeAction={true}
        inSurvey={true}
      />
      <View style={[GLOBAL_STYLE.container]}>
        {currentQuiz != 0 && (
          <View style={[STYLE.progressWrap]}>
            <View style={[STYLE.progressTitleWrap]}>
              <Text style={[STYLE.progresstitle]}>{currentQuiz} </Text>
              <Text style={[STYLE.progressSubTitle]}>
                of {SURVEY_QUIZ.length - 1}
              </Text>
            </View>
            <ProgressBar
              progress={currentQuiz / SURVEY_QUIZ.length}
              color={COLORS.greenColor}
              style={[STYLE.progressBar]}
            />
          </View>
        )}
        <View style={[STYLE.titleWrap]}>
          <Text style={[STYLE.title]}>
            {currentQuiz != 0 && currentQuiz + '. '}
            {surveyQuizList[currentQuiz]?.question}
          </Text>
          {
            surveyQuizList[currentQuiz]?.caption != "" && (
              <View style={[STYLE.subTitleHTMLWrap]}>
                <RenderHTML
                  contentWidth={width}
                  source={{
                    html: surveyQuizList[currentQuiz]?.caption,
                  }}
                />
              </View>
            )
          }
        </View>
      </View>
      <ScrollView
        style={[GLOBAL_STYLE.safeAreaView]}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}>
        <View style={[GLOBAL_STYLE.container]}>
          
          <View style={[STYLE.quizOptionWrap]}>
            <View style={[STYLE.quizOptions]}>
              {surveyQuizList[currentQuiz]?.type == 'calendar' && (
                <CalendarPicker
                  selectedDate={(val, dateString) => {
                    console.log(val, dateString, 'selected calendar props');
                  }}
                />
              )}
            </View>
            <View style={[STYLE.quizOptions]}>
            {
              surveyQuizList[currentQuiz]?.type == 'slider' && (
                surveyQuizList[currentQuiz]?.options.map((item, index) => {
                  return (
                    <View style={[STYLE.rangeSliderWrap]} key={index}>
                      <View style={[STYLE.subTitleWrap]}>
                        <Text style={[STYLE.subTitle]}>{item.label}</Text>
                      </View>
                      <View style={[STYLE.sliderWrap]}>
                        <RangeSlider
                          min={item.min}
                          max={item.max}
                          minLabel="Very Low"
                          maxLabel="Very High"
                          onChange={(low, high) => {
                            let newQuizList = [...surveyQuizList];
                            newQuizList[currentQuiz].answer = low;
                            setSurveyQuizList(newQuizList);
                          }}
                        />
                      </View>
                    </View>
                  )
                })
              )
            }
            </View>
            <View style={[STYLE.quizOptions]}>
              {surveyQuizList[currentQuiz]?.type == 'text' && (
                <React.Fragment>
                  <TextInput
                    maxLength={2}
                    value={surveyQuizList[currentQuiz]?.answer}
                    onChangeText={value => {
                      let newQuizList = [...surveyQuizList];
                      newQuizList[currentQuiz].answer = value;
                      setSurveyQuizList(newQuizList);
                    }}
                    mode="outlined"
                    selectionColor={COLORS.primaryColor}
                    label={surveyQuizList[currentQuiz]?.placeholder}
                    keyboardType={surveyQuizList[currentQuiz]?.validations.keyboardType}
                    style={[FORM_STYLE.inputText]}
                    theme={THEMES.inputTheme}
                    outlineColor={COLORS.textBorderColor}
                    placeholder={surveyQuizList[currentQuiz]?.placeholder}
                    name="username"
                  />
                </React.Fragment>
              )}
            </View>
            <View style={[STYLE.quizOptions]}>
              {surveyQuizList[currentQuiz]?.type == 'textarea' && (
                  <React.Fragment>
                    <TextInput
                      value={surveyQuizList[currentQuiz]?.answer}
                      onChangeText={value => {
                        let newQuizList = [...surveyQuizList];
                        newQuizList[currentQuiz].answer = value;
                        setSurveyQuizList(newQuizList);
                      }}
                      multiline={true}
                      mode="outlined"
                      selectionColor={COLORS.primaryColor}
                      label={surveyQuizList[currentQuiz]?.placeholder}
                      keyboardType="default"
                      style={[FORM_STYLE.inputText]}
                      theme={THEMES.inputTheme}
                      outlineColor={COLORS.textBorderColor}
                      placeholder={surveyQuizList[currentQuiz]?.placeholder}
                      name="username"
                    />
                  </React.Fragment>
                )}
            </View>
            <View style={[STYLE.quizOptions]}>
              {surveyQuizList[currentQuiz]?.type == 'checkbox' && (
                <React.Fragment>
                  <View style={[STYLE.subTitleWrap]}>
                    <Text style={[STYLE.subTitle]}>Select all that apply</Text>
                  </View>
                  <CheckboxList
                    data={surveyQuizList[currentQuiz]?.options}
                    onChange={(value, _dataArr) => {
                      let newQuizList = [...surveyQuizList];
                      newQuizList[currentQuiz].options = _dataArr;
                      setSurveyQuizList(newQuizList);
                    }}
                  />
                </React.Fragment>
              )}
            </View>
            <View style={[STYLE.quizOptions]}>
              {surveyQuizList[currentQuiz]?.type == 'tab' && (
                <React.Fragment>
                  <Tabs
                    showLabel={false}
                    data={surveyQuizList[currentQuiz]?.options}
                    onChange={(value, _dataArr) => {
                      let newQuizList = [...surveyQuizList];
                      newQuizList[currentQuiz].options = _dataArr;
                      setSurveyQuizList(newQuizList);
                    }}
                  />
                </React.Fragment>
              )}
            </View>
            <View style={[STYLE.quizOptions]}>
              {surveyQuizList[currentQuiz]?.type == 'radio' && (
                <RadioList
                  data={surveyQuizList[currentQuiz]?.options}
                  onChange={(value, _dataArr) => {
                    console.log(_dataArr);
                    let newQuizList = [...surveyQuizList];
                    newQuizList[currentQuiz].options = _dataArr;

                    setSurveyQuizList(newQuizList);
                  }}
                />
              )}
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={[STYLE.btnWrap]}>
        <View style={[STYLE.btnContain]}>
          <Btn
            label={'Previous'}
            mode="outlined"
            color={COLORS.primaryColor}
            labelColor={COLORS.primaryDarkColor}
            size="medium"
            icon={<ArrowLeftSvg />}
            onPress={() => {
              previousQuiz();
            }}
          />
        </View>
        <View style={[STYLE.btnContain]}>
          <Btn
            disabled={checkForSelectedOptions(surveyQuizList[currentQuiz])}
            label={'Next'}
            mode="contained"
            color={COLORS.primaryColor}
            labelColor={COLORS.primaryDarkColor}
            size="medium"
            contentStyle={{flexDirection: 'row-reverse'}}
            icon={<ArrowRightSvg />}
            onPress={() => {
              nextQuiz();
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SurveyQuizScreen;
