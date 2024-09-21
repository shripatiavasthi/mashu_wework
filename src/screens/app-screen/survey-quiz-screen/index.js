import React, {
  Component,
  useState,
  useContext,
  useEffect,
  useCallback,
} from 'react';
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
import {
  HelperText,
  Paragraph,
  ProgressBar,
  TextInput,
} from 'react-native-paper';
import RenderHTML from 'react-native-render-html';
import moment from 'moment/moment';
import {Formik} from 'formik';

// styles
import {COLORS} from '../../../assets/styles/imports/variables';
import {GLOBAL_STYLE} from '../../../assets/styles/global-style';
import {FORM_STYLE} from '../../../assets/styles/imports/form-style';
import THEMES from '../../../assets/styles/themes';
import {STYLE} from './style';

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
  RangeSlider,
  ScrollDownIndicator,
  SessionModal,
} from '../../../components/index';

// navigation
import NavigationService from '../../../navigation/navigation-service';

// redux
import {AuthContext} from '../../../redux/store';

// navigation
import {useFocusEffect, useIsFocused} from '@react-navigation/native';

// services
import {SURVEY_QUIZ} from '../../../services/service';

// utils
import {
  getData,
  removeData,
  storeData,
} from '../../../utils/helper/localStorage';
import SURVEY_QUESTION_API from '../../../utils/helper/API/SURVEY_QUESTION_API';
import {ONLY_NUMBER_REGEX} from '../../../utils/helper/regex';
import ANSWER_API from '../../../utils/helper/API/ANSWER_API';
import CACHE_DATAAPI from '../../../utils/helper/API/CACHE_DATA_API';
import CACHE_DATA_API from '../../../utils/helper/API/CACHE_DATA_API';
import {LOADER_STYLE} from '../../../components/loader/loader-style';
import {useHeader} from '../../../components/header/header-context';
import SURVEY_API from '../../../utils/helper/API/SURVEY_API';

const SurveyQuizScreen = props => {
  const {width} = useWindowDimensions();
  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);

  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [surveyQuizList, setSurveyQuizList] = useState([]);

  const [checkboxAnswer, setCheckboxAnswer] = useState([]);
  const [answer, setAnswer] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(true);

  const [quizModal, setQuizModal] = useState(false);

  const [surveyModal, setSurveyModal] = useState(false);

  const [buttonLabel, setButtonLabel] = useState('Next');

  const [serverResponse, setServerResponse] = useState(false);

  const {setHeaderConfig} = useHeader();

  const [answerList, setAnswerList] = useState([]);

  const totalQuizCount = props.route.params.totalQuizCount;

  useFocusEffect(
    React.useCallback(() => {
      setHeaderConfig(prevConfig => ({
        ...prevConfig,
        inSurvey: true,
        showLogo: true,
        showNotifyAction: true,
        showBack: false,
        headerTitle: '',
        showMenu: true,
        isDrawerOpen: false,
      }));
    }, [setHeaderConfig]),
  );

  let tempList;

  const fetchQuestions = async surveyId => {
    try {
      const res = await SURVEY_QUESTION_API.SURVEY_QUESTION(
        surveyId,
        loginState.authToken,
      );
      if (res != null) {
        let data = res.data;
        tempList = data?.list?.map(item => ({
          ...item,
          answer: item.question_type === 'checkbox' ? [] : '',
          options:
            item.question_type === 'slider_group'
              ? item.options.map(option => ({...option, answer: ''}))
              : item.options,
        }));

        await fetchAnswers(surveyId);
      }
    } catch (error) {
      console.error('Error fetching questions:', error);
      setLoading(false);
    }
  };

  const fetchAnswers = async surveyId => {
    try {
      const res = await ANSWER_API.GET_ANSWER(surveyId, loginState.authToken);
      if (res != null) {
        let data = res.data;

        // Combine answers with questions in tempList
        const newAnswerList = [];
        tempList = tempList.map(question => {
          const answer = data?.answers.find(item => item._id === question._id);
          if (answer) {
            newAnswerList.push(answer);

            console.log('answer.......................', answer.answer);

            const selectedAnswers =
              question.question_type === 'checkbox' && answer.answer
                ? answer.answer.split(',')
                : [];

            const updatedOptions = question.options.map(option => {
              if (question.question_type === 'slider_group') {
                const sliderAnswer = answer.options.find(
                  opt => opt._id === option._id,
                );

                return {
                  ...option,
                  isSelected:
                    parseInt(sliderAnswer?.answer) > option.min_value
                      ? true
                      : false,
                  answer: sliderAnswer ? sliderAnswer.answer : '',
                };
              } else if (question.question_type === 'checkbox') {
                return {
                  ...option,
                  isSelected: selectedAnswers.includes(option.option_value),
                };
              } else {
                return {
                  ...option,
                  isSelected:
                    option.option_value === answer.answer ? true : false,
                };
              }
            });

            return {
              ...question,
              answer: answer.answer
                ? answer.question_type === 'checkbox'
                  ? answer.answer.split(',')
                  : answer.answer
                : '',
              options: updatedOptions,
            };
          }
          return question;
        });

        setAnswerList(prev => [...prev, ...newAnswerList]);

        console.log('templist..........', tempList.length);
        const activeQuestions = tempList.filter(question => question.is_active);
        console.log('activeQuestions..........', activeQuestions);
        // Update state and UI
        setSurveyQuizList(activeQuestions);

        dispatch({type: 'SURVEY_LENGTH', surveyLength: activeQuestions.length});
        storeData('@surveyLength', activeQuestions.length);
        setLoading(false);
      }
    } catch (error) {
      console.error('Error fetching answers:', error);
      setLoading(false);
    }
  };

  const markSurveycomplete = async surveyId => {
    const data = await SURVEY_API.MARK_SURVEY_COMPLETED(
      surveyId,
      loginState.authToken,
    );
  };

  // console.log('all answers', answerList);
  useEffect(() => {
    setLoading(true);

    let surveyId = props.route.params.surveyId;
    dispatch({type: 'CURRENT_SURVEY_ID', currentSurveyId: surveyId});
    let quiz = props.route.params.currentQuiz;
    console.log('RESUME SURVEY', quiz, surveyId);
    dispatch({type: 'CURRENT_QUIZ', currentQuiz: quiz});
    fetchQuestions(surveyId);
    if (quiz >= totalQuizCount)
      setCurrentQuiz(Math.min(totalQuizCount - 1, quiz - 1));
    else setCurrentQuiz(quiz);
  }, [props.route.params, totalQuizCount]);

  useEffect(() => {
    if (totalQuizCount - 1 === currentQuiz) {
      setButtonLabel('Finish');
    } else {
      setButtonLabel('Next');
    }
  }, [currentQuiz]);

  console.log('current ques', surveyQuizList[currentQuiz]);

  // const storeSurveyList = async () => {
  //   console.log('storeSurveyList', loginState.cacheDataId);
  //   if (loginState.cacheDataId != null) {
  //     let data = {
  //       dataId: loginState.cacheDataId,
  //       list: surveyQuizList,
  //       date: Date.now(),
  //       currentQuiz: loginState.quizCount,
  //     };
  //     console.log(data);
  //     const res = await CACHE_DATA_API.UPDATE_DATA(data, loginState.authToken);
  //     let _data = res.data;
  //     console.log(_data);
  //   } else {
  //     let data = {
  //       list: surveyQuizList,
  //       surveyId: loginState.currentSurveyId,
  //       username: loginState.username,
  //       date: Date.now(),
  //       currentQuiz: loginState.quizCount,
  //     };
  //     const res = await CACHE_DATA_API.POST_DATA(data, loginState.authToken);

  //     let _data = res.data;
  //     console.log('NEW CACHE CREATED', _data);
  //     if (_data.status === 'success') {
  //       storeData('@cacheDataId', _data.dataId);
  //       dispatch({type: 'CACHE_DATA_ID', cacheDataId: _data.dataId});
  //     }
  //   }
  //   if (surveyQuizList.length - 1 == currentQuiz) {
  //     if (loginState.cacheDataId) {
  //       console.log('CACHE DATA ID: ', loginState.cacheDataId);
  //       const res = await CACHE_DATA_API.DELETE_DATA(
  //         loginState.cacheDataId,
  //         loginState.authToken,
  //       );

  //       let data = res.data;
  //       console.log(data);
  //       removeData('@cacheDataId');
  //       dispatch({type: 'CACHE_DATA_ID', cacheDataId: null});
  //     }
  //   }
  // };

  // previous quiz action
  const previousQuiz = () => {
    if (currentQuiz == 0) {
      dispatch({type: 'CURRENT_QUIZ', currentQuiz: currentQuiz});
      NavigationService.navigate('home-screen');
    } else {
      setCurrentQuiz(currentQuiz - 1);
      dispatch({type: 'CURRENT_QUIZ', currentQuiz: currentQuiz - 1});
      storeData('@currentQuiz', currentQuiz);
      setError(false);
    }
  };

  // next quiz action
  const nextQuiz = async () => {
    if (surveyQuizList.length - 1 === currentQuiz) {
      setButtonLabel('Finish');
      setSurveyModal(true);
    }

    if (surveyQuizList[currentQuiz].question_type !== 'slider_group') {
      await postAnswerDB();
      dispatch({type: 'SURVEY_STATUS', inProgress: true});

      // Only increment currentQuiz if it's not the last one
      if (surveyQuizList.length - 1 !== currentQuiz) {
        dispatch({
          type: 'CURRENT_QUIZ',
          currentQuiz: Math.min(totalQuizCount - 1, currentQuiz + 1),
        });
        setError(true);
        setCurrentQuiz(Math.min(totalQuizCount - 1, currentQuiz + 1));
      }
    } else {
      console.log('tempArr.length', tempArr.length, tempArr);
      if (tempArr.length == 0) {
        setQuizModal(false);
        await postAnswerDB();
        console.log('tempArr.length', currentQuiz);
        setCurrentQuiz(Math.min(totalQuizCount - 1, currentQuiz + 1));
        dispatch({
          type: 'QUIZ_COUNT',
          quizCount: Math.min(totalQuizCount - 1, currentQuiz + 1),
        });
      } else {
        setQuizModal(true);
      }
    }
  };

  let tempArr = [];

  // check for selected options and mandatory questions.
  const checkForSelectedOptions = obj => {
    if (obj?.question_type === 'text') {
      return; // Text type doesn't require validation
    }

    if (obj?.question_type === 'slider_group') {
      // if (!obj?.is_mandatory) return false;
      // Check for slider group options
      obj?.options.forEach(item => {
        if (!item.isSelected) {
          console.log(item.question_title);
          if (!tempArr.includes(item.question_title)) {
            tempArr.push(item.question_title); // Ensure no duplicates
          }
        }
      });
      return false; // Return true if there are unselected items
    }

    // Check for mandatory questions
    if (obj?.is_mandatory) {
      if (obj?.options.length > 0) {
        // Return true if no option is selected
        return obj?.options.every(item => !item.isSelected);
      } else if (obj?.answer.length > 0) {
        return false; // Answer provided, validation passes
      } else {
        return true; // No answer or option selected, validation fails
      }
    }

    return false; // Non-mandatory questions pass by default
  };

  const postAnswerDB = async () => {
    try {
      setServerResponse(true);
      let is_completed = false;
      if (surveyQuizList.length - 1 === currentQuiz) {
        is_completed = true;
      }

      let authToken = loginState.authToken;

      const existingAnswer = answerList.find(
        answer => answer._id === surveyQuizList[currentQuiz]._id,
      );

      if (existingAnswer) console.log('anwer is present 👍👍');
      else console.log('anwer is not present 👍👍');

      if (surveyQuizList[currentQuiz].question_type === 'checkbox') {
        const filteredArr = surveyQuizList[currentQuiz].options
          .filter(item => item.isSelected === true)
          .map(item => item.option_text);

        console.log('FilteredArr', filteredArr);
        const dataString = filteredArr.toString();

        console.log('DataString', dataString);
        let data = {
          username: loginState.username,
          surveyId: loginState.currentSurveyId,
          questionId: surveyQuizList[currentQuiz]._id,
          is_complete: is_completed,
          answer: dataString,
        };

        if (existingAnswer) {
          const response = await ANSWER_API.UPDATE_ANSWER(data, authToken);
          console.log('Update Answer:', response);
        } else {
          const response = await ANSWER_API.POST_ANSWER(data, authToken);
          console.log('Post Answer:', response);
        }
        setServerResponse(false);
      } else if (surveyQuizList[currentQuiz].question_type === 'slider_group') {
        let arr = surveyQuizList[currentQuiz].options;

        for (let index = 0; index < arr.length; index++) {
          let data = {
            username: loginState.username,
            surveyId: loginState.currentSurveyId,
            questionId: surveyQuizList[currentQuiz].options[index]._id,
            is_complete: is_completed,
            answer: surveyQuizList[currentQuiz].options[index].answer || '',
          };

          const answerExists = answerList.some(answer =>
            answer.options.some(
              option =>
                option._id === surveyQuizList[currentQuiz].options[index]._id,
            ),
          );

          if (answerExists) {
            const response = await ANSWER_API.UPDATE_ANSWER(data, authToken);
            console.log('Update Slider Answer:', response.data);
          } else {
            const response = await ANSWER_API.POST_ANSWER(data, authToken);
            console.log('Post Slider Answer:', response.data);
          }
        }
        setServerResponse(false);
      } else {
        let data = {
          username: loginState.username,
          surveyId: loginState.currentSurveyId,
          questionId: surveyQuizList[currentQuiz]._id,
          is_complete: is_completed,
          answer:
            surveyQuizList[currentQuiz].question_type === 'calendar' &&
            surveyQuizList[currentQuiz].answer.length > 1
              ? moment(surveyQuizList[currentQuiz].answer, 'YYYY-MM-DD').format(
                  'YYYY-MM-DD',
                )
              : surveyQuizList[currentQuiz].answer,
        };
        if (existingAnswer) {
          const response = await ANSWER_API.UPDATE_ANSWER(data, authToken);
          console.log('Update Calendar Answer:', response.data);
        } else {
          const response = await ANSWER_API.POST_ANSWER(data, authToken);
          console.log('Post Calendar Answer:', response.data);
        }
        setServerResponse(false);
      }
    } catch (error) {
      console.log('Error: ', error);
      setServerResponse(false);
    }
  };
  console.log('login state', loginState);

  // check scrollView reach bottom
  const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
    const paddingToBottom = 150;

    if (
      Math.ceil(contentSize.height) - Math.ceil(layoutMeasurement.height) ==
      Math.ceil(contentOffset.y)
    ) {
      console.log('reached bottom calc');
      setShowScrollDownBtn(false);
    } else {
      console.log('not reached bottom calc');
      setShowScrollDownBtn(true);
    }
  };

  const scrollElementHeightPercent = 45;

  const [contentOffset, setContentOffset] = React.useState({x: 0, y: 0});
  const [contentSize, setContentSize] = React.useState(0);
  const [scrollViewHeight, setScrollViewHeight] = React.useState(0);
  const [showScrollIndicator, setShowScrollIndicator] = React.useState(false);
  const [scrollDownIndicatorStatus, setScrollDownIndicatorStatus] =
    React.useState(false);
  const [showScrollDownBtn, setShowScrollDownBtn] = React.useState(false);

  const scrollPerc =
    (contentOffset.y / (contentSize - scrollViewHeight)) *
    (100 - scrollElementHeightPercent);

  useEffect(() => {
    if (contentSize > scrollViewHeight) {
      console.log('scrolltest showIndicator');
      setShowScrollDownBtn(true);
      setShowScrollIndicator(true);
    } else {
      console.log('scrolltest hideIndicator');
      setShowScrollDownBtn(false);
      setShowScrollIndicator(false);
    }
  }, [contentSize, scrollViewHeight]);

  // console.log(
  //   'slider',
  //   (currentQuiz + 1) / loginState.surveyLength,
  //   currentQuiz + 1,
  //   loginState.surveyLength,
  // );

  return (
    <SafeAreaView style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
      {loading ? (
        <Loader />
      ) : (
        <React.Fragment>
          <View style={[GLOBAL_STYLE.container]}>
            <View style={[STYLE.progressWrap]}>
              <View style={[STYLE.progressTitleWrap]}>
                <Text style={[STYLE.progresstitle]}>{currentQuiz + 1}</Text>
                <Text style={[STYLE.progressSubTitle]}>
                  of {loginState.surveyLength}
                </Text>
              </View>
              <ProgressBar
                progress={(currentQuiz + 1) / loginState.surveyLength}
                color={COLORS.redColor}
                style={[STYLE.progressBar]}
              />
            </View>

            <View style={[STYLE.titleWrap]}>
              <Text style={[STYLE.title]}>
                {/* {currentQuiz != 0 && currentQuiz + '. '}{' '} */}
                {surveyQuizList[currentQuiz]?.question_title}
              </Text>
              {surveyQuizList[currentQuiz]?.caption != '' && (
                <View style={[STYLE.subTitleHTMLWrap]}>
                  <RenderHTML
                    contentWidth={width}
                    source={{
                      html: surveyQuizList[currentQuiz]?.caption,
                    }}
                  />
                </View>
              )}
            </View>
          </View>
          <View style={{position: 'relative', flex: 1}}>
            <ScrollView
              style={[GLOBAL_STYLE.safeAreaView]}
              contentInsetAdjustmentBehavior="automatic"
              showsVerticalScrollIndicator={false}
              onScroll={({nativeEvent}) => {
                // console.log(nativeEvent.contentOffset, 'height 1');
                isCloseToBottom(nativeEvent);
                setContentOffset(nativeEvent.contentOffset);
              }}
              onContentSizeChange={(_, height) => {
                // console.log(height, 'height2');
                setContentSize(height);
              }}
              onLayout={e => {
                // console.log(e.nativeEvent.layout.height, 'height3');
                setScrollViewHeight(e.nativeEvent.layout.height);
              }}
              scrollEventThrottle={400}>
              <View style={[GLOBAL_STYLE.container]}>
                <View style={[STYLE.quizOptionWrap]}>
                  <View style={[STYLE.quizOptions]}>
                    {surveyQuizList[currentQuiz]?.question_type ==
                      'calendar' && (
                      <CalendarPicker
                        initialDate={
                          surveyQuizList[currentQuiz].answer
                            ? moment(
                                surveyQuizList[currentQuiz].answer,
                                'YYYY-MM-DD',
                              ).format('YYYY-MM-DD')
                            : ''
                        }
                        selectedDate={(val, dateString) => {
                          console.log(
                            val,
                            dateString.timestamp,
                            'selected calendar props',
                          );
                          let newQuizList = [...surveyQuizList];
                          newQuizList[currentQuiz].answer = moment
                            .utc(val)
                            .format('YYYY-MM-DD');

                          setSurveyQuizList(newQuizList);
                          setAnswer(moment.utc(val).format('YYYY-MM-DD'));
                        }}
                      />
                    )}
                  </View>
                  <View style={[STYLE.quizOptions]}>
                    {surveyQuizList[currentQuiz]?.question_type ==
                      'slider_group' &&
                      surveyQuizList[currentQuiz]?.options.map(
                        (item, index) => {
                          return (
                            <View style={[STYLE.rangeSliderWrap]} key={index}>
                              <View style={[STYLE.subTitleWrap]}>
                                <Text style={[STYLE.subTitle]}>
                                  {item.question_title}
                                </Text>
                              </View>
                              <View style={[STYLE.sliderWrap]}>
                                <RangeSlider
                                  isSelected={item?.isSelected}
                                  value={item?.answer}
                                  min={item?.min_value}
                                  max={
                                    item?.max_value === item?.min_value
                                      ? item?.max_value + 1
                                      : item?.max_value
                                  }
                                  minLabel={item?.min_text}
                                  maxLabel={item?.max_text}
                                  onChange={(low, high) => {
                                    let newQuizList = [...surveyQuizList];
                                    newQuizList[currentQuiz].options[
                                      index
                                    ].answer = low;

                                    if (item?.answer > item?.min_value) {
                                      newQuizList[currentQuiz].options[
                                        index
                                      ].isSelected = true;
                                    } else {
                                      newQuizList[currentQuiz].options[
                                        index
                                      ].isSelected = false;
                                    }

                                    setSurveyQuizList(newQuizList);
                                  }}
                                  onTouch={val => {
                                    console.log('onTouch', val);
                                    surveyQuizList[currentQuiz].options[
                                      index
                                    ].isSelected = true;

                                    console.log(
                                      'surveyQuizListSlider',
                                      surveyQuizList[currentQuiz].options[
                                        index
                                      ],
                                    );
                                  }}
                                />
                              </View>
                            </View>
                          );
                        },
                      )}
                  </View>
                  <View style={[STYLE.quizOptions]}>
                    {surveyQuizList[currentQuiz]?.question_type == 'text' && (
                      <Formik
                        enableReinitialize
                        validateOnMount
                        initialValues={{
                          text: surveyQuizList[currentQuiz].answer,
                        }}
                        validate={values => {
                          const errors = {};
                          if (
                            !values.text &&
                            surveyQuizList[currentQuiz].is_mandatory
                          ) {
                            setError(true);
                            errors.text = 'Required';
                          } else if (
                            values.text > surveyQuizList[currentQuiz].max_value
                          ) {
                            setError(true);
                            errors.text = `Maximum ${surveyQuizList[currentQuiz].max_value} only`;
                          } else if (
                            (surveyQuizList[currentQuiz].keyboard_type ===
                              'number-pad' ||
                              surveyQuizList[currentQuiz].is_numeric) &&
                            !ONLY_NUMBER_REGEX.test(values.text)
                          ) {
                            setError(true);
                            errors.text = 'Only digit required';
                          } else if (
                            (surveyQuizList[currentQuiz].keyboard_type ===
                              'number-pad' ||
                              surveyQuizList[currentQuiz].is_numeric) &&
                            values.text &&
                            values.text <= 0
                          ) {
                            setError(true);
                            errors.text = 'value must be greater than zero';
                          } else {
                            setError(false);
                          }

                          return errors;
                        }}
                        onSubmit={values => console.log('Values:', values)}>
                        {({
                          handleChange,
                          handleBlur,
                          handleSubmit,
                          setFieldValue,
                          values,
                          errors,
                          touched,
                        }) => (
                          <React.Fragment>
                            <TextInput
                              maxLength={surveyQuizList[currentQuiz].max_length}
                              value={surveyQuizList[currentQuiz]?.answer}
                              mode="outlined"
                              selectionColor={COLORS.primaryColor}
                              label={surveyQuizList[currentQuiz]?.placeholder}
                              keyboardType={
                                surveyQuizList[currentQuiz].is_numeric
                                  ? 'number-pad'
                                  : surveyQuizList[currentQuiz]?.keyboard_type
                              }
                              returnKeyType={'done'}
                              style={[FORM_STYLE.inputText]}
                              theme={THEMES.inputTheme}
                              outlineColor={COLORS.textBorderColor}
                              placeholder={
                                surveyQuizList[currentQuiz]?.placeholder
                              }
                              name="text"
                              onBlur={handleBlur('text')}
                              error={errors.text && touched.text && errors.text}
                              onChangeText={value => {
                                handleChange('text', value);
                                setFieldValue('text', value);
                                let newQuizList = [...surveyQuizList];
                                newQuizList[currentQuiz].answer = value;
                                setSurveyQuizList(newQuizList);
                                console.log('Text Input', value);
                                console.log('setFieldValueFunction');
                              }}
                            />
                            {errors.text && (
                              <HelperText
                                type="error"
                                visible={!!errors.text}
                                style={{color: COLORS.redColor}}>
                                {errors.text}
                              </HelperText>
                            )}
                          </React.Fragment>
                        )}
                      </Formik>
                    )}
                  </View>
                  <View style={[STYLE.quizOptions]}>
                    {surveyQuizList[currentQuiz]?.question_type ==
                      'textarea' && (
                      <React.Fragment>
                        <TextInput
                          value={surveyQuizList[currentQuiz]?.answer}
                          onChangeText={value => {
                            console.log(value);
                            let newQuizList = [...surveyQuizList];
                            newQuizList[currentQuiz].answer = value;
                            setSurveyQuizList(newQuizList);
                            setAnswer(value);
                          }}
                          // multiline={true}
                          mode="filled"
                          selectionColor={COLORS.primaryColor}
                          label={surveyQuizList[currentQuiz]?.placeholder}
                          keyboardType={
                            surveyQuizList[currentQuiz].keyboard_type
                          }
                          returnKeyType={'done'}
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
                    {surveyQuizList[currentQuiz]?.question_type ===
                      'checkbox' && (
                      <CheckboxList
                        data={surveyQuizList[currentQuiz]?.options}
                        onChange={updatedOptions => {
                          // Update the state with new options and answers
                          let newQuizList = [...surveyQuizList];
                          newQuizList[currentQuiz].options = updatedOptions;

                          // Optional: Update the answer array based on selected checkboxes
                          newQuizList[currentQuiz].answer = updatedOptions
                            .filter(item => item.isSelected)
                            .map(item => item.option_text);

                          setSurveyQuizList(newQuizList);
                        }}
                      />
                    )}
                  </View>
                  <View style={[STYLE.quizOptions]}>
                    {surveyQuizList[currentQuiz]?.question_type == 'tab' && (
                      <React.Fragment>
                        {console.log(
                          'options',
                          surveyQuizList[currentQuiz]?.options,
                        )}
                        <Tabs
                          showLabel={true}
                          data={surveyQuizList[currentQuiz]?.options}
                          onChange={(value, _dataArr) => {
                            let newQuizList = [...surveyQuizList];
                            newQuizList[currentQuiz].options = _dataArr;
                            newQuizList[currentQuiz].answer = value;
                            setSurveyQuizList(newQuizList);
                            // setAnswer("Email");
                          }}
                          defaultSelected={surveyQuizList[currentQuiz]?.answer}
                        />
                      </React.Fragment>
                    )}
                  </View>

                  <View style={[STYLE.quizOptions]}>
                    {surveyQuizList[currentQuiz]?.question_type == 'radio' && (
                      <RadioList
                        data={surveyQuizList[currentQuiz]?.options}
                        onChange={(value, _dataArr) => {
                          console.log(_dataArr);
                          let newQuizList = [...surveyQuizList];
                          newQuizList[currentQuiz].options = _dataArr;
                          newQuizList[currentQuiz].answer = value;
                          setSurveyQuizList(newQuizList);
                        }}
                        defaultValue={surveyQuizList[currentQuiz]?.answer}
                      />
                    )}
                  </View>

                  {surveyQuizList[currentQuiz]?.is_mandatory &&
                    ((surveyQuizList[currentQuiz].question_type ===
                      'slider_group' &&
                      !surveyQuizList[currentQuiz].options.some(
                        option => option.isSelected,
                      )) ||
                      (surveyQuizList[currentQuiz].question_type !==
                        'slider_group' &&
                        !surveyQuizList[currentQuiz].answer.length > 0 &&
                        surveyQuizList[currentQuiz]?.question_type !==
                          'text')) && (
                      <View style={{paddingVertical: 10}}>
                        <HelperText
                          type="error"
                          visible={true}
                          style={{color: COLORS.redColor}}>
                          {'Required'}
                        </HelperText>
                      </View>
                    )}
                </View>
              </View>
            </ScrollView>
            {showScrollIndicator && (
              <View
                style={{
                  height: '100%',
                  backgroundColor: COLORS.lightGreyColor,
                  width: 8,
                  position: 'absolute',
                  top: 0,
                  right: 0,
                }}>
                <View
                  style={{
                    backgroundColor: COLORS.redColor,
                    // position: "absolute",
                    top: `${Number(scrollPerc || 0).toFixed(0)}%`,
                    height: `${scrollElementHeightPercent}%`,
                    borderRadius: 8,
                  }}
                />
              </View>
            )}
          </View>

          <View style={[STYLE.btnWrap]}>
            <View style={[STYLE.btnContain]}>
              <Btn
                label={'Previous'}
                mode="outlined"
                color={COLORS.primaryColor}
                labelColor={COLORS.primaryColor}
                size="medium"
                icon={<ArrowLeftSvg />}
                onPress={() => {
                  previousQuiz();
                }}
              />
            </View>
            <View style={[STYLE.btnContain]}>
              <Btn
                disabled={
                  surveyQuizList[currentQuiz]?.question_type === 'text'
                    ? error
                    : checkForSelectedOptions(surveyQuizList[currentQuiz])
                }
                label={buttonLabel}
                mode="contained"
                color={COLORS.primaryColor}
                labelColor={COLORS.whiteColor}
                size="medium"
                contentStyle={{flexDirection: 'row-reverse'}}
                icon={<ArrowRightSvg />}
                onPress={() => {
                  nextQuiz();
                }}
              />
            </View>
          </View>

          {serverResponse && (
            <Loader text="Saving your response..." isOverlay={true} />
          )}
        </React.Fragment>
      )}
      <SessionModal
        isModalOpen={quizModal}
        isModalClose={val => {
          setQuizModal(val);
        }}
        title={
          'Oops! It looks like you have not answered these questions that are still gray…'
        }
        description={
          <React.Fragment>
            <View style={[STYLE.modalDescriptionWrap]}>
              {tempArr.map((item, index) => (
                <Text style={[STYLE.modalDescription]} key={index}>
                  {index + 1}: {'' + item} {'\n'}
                </Text>
              ))}
            </View>
            <Text style={[STYLE.modalText]}>
              Are you sure you want to proceed?
            </Text>
          </React.Fragment>
        }
        btnLeftLabel="No"
        btnRightLabel="Yes"
        isSingleBtn={false}
        btnLeftOnPress={() => {
          setQuizModal(false);
        }}
        btnRightOnPress={async () => {
          setQuizModal(false);
          if (tempArr.length > 0) {
            await postAnswerDB();
            setCurrentQuiz(Math.min(currentQuiz + 1, totalQuizCount - 1));
            dispatch({type: 'SURVEY_STATUS', inProgress: true});
            dispatch({
              type: 'CURRENT_QUIZ',
              currentQuiz: Math.min(currentQuiz + 1, totalQuizCount - 1),
            });

            currentQuiz >= loginState.quizCount &&
              storeData('@currentQuiz', currentQuiz);
            currentQuiz >= loginState.quizCount &&
              storeData('@quizCount', currentQuiz); //! quizCount
            storeData('@surveyStatus', true);
            storeData('@currentSurveyJSON', surveyQuizList);
            dispatch({
              type: 'RESUME_SURVEY_DATE',
              resumeSurveyDate: Date.now(),
            });
            storeData('@resumeSurveyDate', Date.now());

            setError(true);
          } else {
            await postAnswerDB(); // ! issue persist then uncomment this
            setQuizModal(false);
          }
          dispatch({type: 'RESUME_SURVEY_DATE', resumeSurveyDate: Date.now()});
          storeData('@resumeSurveyDate', Date.now());
          // NavigationService.navigate('home-screen');
        }}
      />
      <SessionModal
        isModalOpen={!quizModal && !serverResponse && surveyModal}
        isModalClose={val => {
          setSurveyModal(val);
        }}
        title="Are you sure you want to submit the survey?"
        btnLeftLabel="No"
        btnRightLabel="Yes"
        isSingleBtn={false}
        btnLeftOnPress={() => {
          setSurveyModal(false);
        }}
        btnRightOnPress={async () => {
          setSurveyModal(false);
          markSurveycomplete(props.route.params.surveyId);
          dispatch({type: 'SURVEY_COMPLETE_STATUS', isCompleted: true});
          dispatch({type: 'QUIZ_COUNT', quizCount: 0});
          dispatch({type: 'SURVEY_STATUS', inProgress: false});
          dispatch({
            type: 'ANSWER_ID',
            answerId: null,
          });
          dispatch({
            type: 'CURRENT_QUIZ',
            currentQuiz: 0,
          });
          dispatch({
            type: 'CURRENT_SURVEY_ID',
            currentSurveyId: null,
          });
          dispatch({
            type: 'ANSWER_ID',
            answerId: null,
          });
          dispatch({
            type: 'SURVEY_LENGTH',
            surveyLength: 20,
          });
          dispatch({
            type: 'CACHE_DATA_ID',
            cacheDataId: null,
          });
          dispatch({type: 'CACHE_DATA_DATE', cacheSListDate: null});
          dispatch({type: 'RESUME_SURVEY_DATE', resumeSurveyDate: null});

          removeData('@currentSurveyJSON');
          removeData('@cacheDataId');
          removeData('@cacheSurveyListDate');
          removeData('@currentSurveyId');
          removeData('@surveyLength');
          removeData('@resumeSurveyDate');
          removeData('@quizCount');
          removeData('@currentSurveyId');
          removeData('@answerId')
            .then(res => console.log('AnswerId removed from local-storage'))
            .catch(error => console.log(error));

          storeData('@surveyCompleteStatus', true);
          storeData('@surveyStatus', false);
          NavigationService.navigate('survey-complete-screen');
        }}
      />
    </SafeAreaView>
  );
};

export default SurveyQuizScreen;
