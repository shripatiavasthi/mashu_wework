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
import {useIsFocused} from '@react-navigation/native';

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

  const fetchQuestions = async surveyId => {
    const res = await SURVEY_QUESTION_API.SURVEY_QUESTION(
      surveyId,
      loginState.authToken,
    );

    if (res != null) {
      // console.log(res.data);

      let data = res.data;
      console.log("survey ques",data);
      let tempList = data?.list?.map(item => {
        if (item.question_type === 'checkbox') {
          return {...item, answer: []};
        } else {
          return {...item, answer: ''};
        }
      });

      // console.log('tempList', tempList);
      setSurveyQuizList(tempList);
      dispatch({type: 'SURVEY_LENGTH', surveyLength: tempList.length});
      storeData('@surveyLength', tempList.length);
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    console.log(
      '      setButtonLabel Finish',
      surveyQuizList.length - 1,
      surveyQuizList.length,
    );

    console.log(
      'QuizScreen',
      'currentQuiz',
      loginState.currentQuiz,
      '|',
      'quizCount',
      loginState.quizCount,
    );
    if (props.route.params.id) {
      console.log('NEW SURVEY');
      let surveyId = props.route.params.id;
      fetchQuestions(surveyId);
    } else {
      let surveyId = props.route.params.surveyId;
      let quiz = props.route.params.currentQuiz;
      console.log('RESUME SURVEY', quiz, surveyId);
      getData('@currentSurveyJSON')
        .then(res => {
          if (res != null) {
            console.log(
              'SURVEY QUIZ LIST FOUND FROM LOCAL-STORAGE.. LOADING...',
            );
            setSurveyQuizList(res);
            setCurrentQuiz(quiz);
            setLoading(false);
          } else {
            console.log(
              'SURVEY QUIZ LIST NOT FOUND FROM LOCAL-STORAGE..FETCHING DATA FROM CACHE-DATA',
            );
            fetchCachedData();
          }
        })
        .catch(err => console.log('Error:', err));

      const fetchCachedData = async () => {
        let data = {
          username: loginState.username,
          surveyId: surveyId,
        };

        // console.log(data);
        const res = await CACHE_DATA_API.GET_DATA(
          data.username,
          data.surveyId,
          loginState.authToken,
        );

        let _data = res.data;
        console.log('CACHED DATA FOUND ✅', _data);

        if (_data.status === 'success') {
          setSurveyQuizList(_data.list);
          storeData('@currentSurveyJSON', _data.list);
          dispatch({type: 'SURVEY_LENGTH', surveyLength: _data.list.length});
          storeData('@surveyLength', _data.list.length);
          console.log('CachedDataListLength: ', _data.list.length);
          setCurrentQuiz(quiz);
          setLoading(false);
          // dispatch({type: 'QUIZ_COUNT', quizCount: quiz});
          // storeData('@quizCount', quiz);
          dispatch({type: 'CACHE_DATA_ID', cacheDataId: _data.dataId});
          dispatch({type: 'RESUME_SURVEY_DATE', resumeSurveyDate: _data.date});
          storeData('@cacheDataId', _data.dataId);
          storeData('@surveyStatus', true);
          storeData('@resumeSurveyDate', _data.date);
        }
      };
    }

    console.log(loginState.answerId, ' <- ANSWER ID');
  }, []);

  useEffect(() => {
    if (surveyQuizList.length - 1 == currentQuiz) {
      console.log('====================================');
      console.log('      setButtonLabel Finish');
      console.log('====================================');
      setButtonLabel('Finish');
    } else {
      setButtonLabel('Next');
    }
  }, [currentQuiz]);

  // useEffect(() => {
  // console.log('⚠️SETERROR STATUS: ', error);
  // check scroll indicator on sliderGroup
  /* if (surveyQuizList[currentQuiz]?.question_type == 'slider_group') {
      setScrollDownIndicatorStatus(true);
    } else {
      setScrollDownIndicatorStatus(false);
    } */
  // if (
  //   surveyQuizList[currentQuiz]?.question_type === 'text' &&
  //   surveyQuizList[currentQuiz]?.answer.length > 1
  // ) {
  //   console.log('Inside latest condition 🎉');
  //   setError(false);
  // } else {
  //   setError(true);
  // }
  // }, [currentQuiz]);

  // Store surveyList in db surveyId, username, date
  const storeSurveyList = async () => {
    console.log('storeSurveyList', loginState.cacheDataId);
    if (loginState.cacheDataId != null) {
      let data = {
        dataId: loginState.cacheDataId,
        list: surveyQuizList,
        date: Date.now(),
        currentQuiz: loginState.quizCount, //! quizCount
      };
      console.log(data);
      const res = await CACHE_DATA_API.UPDATE_DATA(data, loginState.authToken);
      let _data = res.data;
      console.log(_data);
    } else {
      let data = {
        list: surveyQuizList,
        surveyId: loginState.currentSurveyId,
        username: loginState.username,
        date: Date.now(),
        currentQuiz: loginState.quizCount, //! quizCount
      };
      const res = await CACHE_DATA_API.POST_DATA(data, loginState.authToken);

      let _data = res.data;
      console.log('NEW CACHE CREATED', _data);
      if (_data.status === 'success') {
        storeData('@cacheDataId', _data.dataId);
        dispatch({type: 'CACHE_DATA_ID', cacheDataId: _data.dataId});
      }
    }
    if (surveyQuizList.length - 1 == currentQuiz) {
      if (loginState.cacheDataId) {
        console.log('CACHE DATA ID: ', loginState.cacheDataId);
        const res = await CACHE_DATA_API.DELETE_DATA(
          loginState.cacheDataId,
          loginState.authToken,
        );

        let data = res.data;
        console.log(data);
        removeData('@cacheDataId');
        dispatch({type: 'CACHE_DATA_ID', cacheDataId: null});
      }
    }
  };

  // previous quiz action
  const previousQuiz = () => {
    console.log(
      'currentQuiz, loginState.quizCount',
      currentQuiz,
      loginState.quizCount,
    );
    if (currentQuiz == 0) {
      dispatch({type: 'CURRENT_QUIZ', currentQuiz: loginState.quizCount});
      NavigationService.navigate('home-screen');
    } else {
      setCurrentQuiz(currentQuiz - 1);
      storeData('@currentQuiz', currentQuiz);
      storeData('@surveyStatus', true);
      dispatch({type: 'SURVEY_STATUS', inProgress: true});
      //! dispatch({type: 'CURRENT_QUIZ', currentQuiz: currentQuiz - 1});
      dispatch({type: 'CURRENT_QUIZ', currentQuiz: loginState.quizCount});
      dispatch({
        type: 'RESUME_SURVEY_DATE',
        resumeSurveyDate: Date.now(),
      });
      storeData('@resumeSurveyDate', Date.now());
      setError(false);
    }
  };

  // next quiz action
  const nextQuiz = async () => {
    if (surveyQuizList[currentQuiz].question_type === 'slider_group') {
      console.log('tempArr.length', tempArr.length, tempArr);
      if (tempArr.length == 0) {
        setQuizModal(false);
        await postAnswerDB();
        setCurrentQuiz(currentQuiz + 1);
        currentQuiz >= loginState.quizCount &&
          dispatch({type: 'QUIZ_COUNT', quizCount: currentQuiz + 1}); //! quizCount
      } else setQuizModal(true);
    }
    if (surveyQuizList.length - 1 == currentQuiz) {
      setButtonLabel('Finish');
      setSurveyModal(true);

      // dispatch({type: 'SURVEY_COMPLETE_STATUS', isCompleted: true});
      // postAnswerDB();
      // storeSurveyList();
      // removeData('@currentSurveyJSON');
      // removeData('@cacheDataId');
      // removeData('@cacheSurveyListDate');
      // removeData('@currentSurveyId');
      // NavigationService.navigate('survey-complete-screen');
    } else {
      if (surveyQuizList[currentQuiz].question_type !== 'slider_group') {
        storeSurveyList();
        await postAnswerDB();
        dispatch({type: 'SURVEY_STATUS', inProgress: true});
        dispatch({type: 'CURRENT_QUIZ', currentQuiz: currentQuiz + 1});
        currentQuiz >= loginState.quizCount &&
          dispatch({type: 'QUIZ_COUNT', quizCount: currentQuiz + 1}); //! quizCount

        currentQuiz >= loginState.quizCount &&
          storeData('@currentQuiz', currentQuiz);
        currentQuiz >= loginState.quizCount &&
          storeData('@quizCount', currentQuiz); //! quizCount
        storeData('@surveyStatus', true);
        storeData('@currentSurveyJSON', surveyQuizList);
        dispatch({type: 'RESUME_SURVEY_DATE', resumeSurveyDate: Date.now()});
        storeData('@resumeSurveyDate', Date.now());

        setError(true);
        setCurrentQuiz(currentQuiz + 1);
        dispatch({type: 'RESUME_SURVEY_DATE', resumeSurveyDate: Date.now()});
        storeData('@resumeSurveyDate', Date.now());
      }
    }
  };

  let tempArr = [];
  // check for selected options and mandatory questions.
  const checkForSelectedOptions = obj => {
    if (obj?.question_type === 'text') {
      return;
    } else if (obj?.question_type === 'slider_group') {
      return obj?.options.forEach(item => {
        if (item.isSelected) {
          return false;
        } else {
          console.log(item.question_title);
          tempArr.push(item.question_title);
          [...new Set(tempArr)];
          // setModalArray(current => [...current, item.question_title]);
          return true;
        }
      });
    } else {
      if (obj?.is_mandatory) {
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
    }
  };

  // useEffect(() => {
  //   if(tempArr.length == 0) {
  //     console.log("tempArr modalfalse")
  //     setQuizModal(false)
  //   }
  // }, [tempArr])

  const postAnswerDB = async () => {
    try {
      setServerResponse(true);
      let is_completed = false;
      if (surveyQuizList.length - 1 === currentQuiz) {
        is_completed = true;
      }
      if (loginState.answerId != null) {
        // if answerId is not null, then update answer
        console.log('ANSWER ID FOUND ~ 🚀 Line 201');
        if (surveyQuizList[currentQuiz].question_type === 'checkbox') {
          const filteredArr = surveyQuizList[currentQuiz]?.options
            ?.filter(item => item.isSelected === true)
            .map(item => item.option_text);

          let dataString = filteredArr.toString();
          console.log('DataArr Checkbox:', dataString);

          const dataArr = [
            {
              ans: dataString,
              ansCode: surveyQuizList[currentQuiz].ans_code,
            },
          ];

          const res = await ANSWER_API.UPDATE_ANSWER(
            loginState.answerId,
            is_completed,
            dataArr,
            loginState.authToken,
          );

          let _data = res.data;
          console.log(_data);
          setServerResponse(false);
        } else if (
          surveyQuizList[currentQuiz].question_type === 'slider_group'
        ) {
          const filteredArr = surveyQuizList[currentQuiz]?.options?.map(
            item => item.answer,
          );

          let dataArr = filteredArr.map((item, index) => {
            return {
              // ...item,
              ans: item,
              ansCode: surveyQuizList[currentQuiz]?.options[index].ans_code,
            };
          });
          console.log('DataArr', dataArr);
          const res = await ANSWER_API.UPDATE_ANSWER(
            loginState.answerId,
            is_completed,
            dataArr,
            loginState.authToken,
          );

          let _data = res.data;
          console.log(_data);
          setServerResponse(false);
        } else {
          console.log('IS_COMPLETE _STATUS:', is_completed);

          let data = [
            {
              ans:
                surveyQuizList[currentQuiz].question_type === 'calendar'
                  ? moment(surveyQuizList[currentQuiz].answer).format(
                      'MM-DD-YYYY',
                    )
                  : surveyQuizList[currentQuiz].answer,
              ansCode: surveyQuizList[currentQuiz].ans_code,
            },
          ];
          const res = await ANSWER_API.UPDATE_ANSWER(
            loginState.answerId,
            is_completed,
            data,
            loginState.authToken,
          );

          let _data = res.data;
          console.log(_data);
          setServerResponse(false);
        }
      } else {
        // If answerId is null then post answer
        console.log('NO ANSWER ID FOUND ~ 🚀 Line 262');

        let username = loginState.username;
        let surveyId = loginState.currentSurveyId;
        let date = Date.now();

        const res = await ANSWER_API.GET_ANSWER(
          username,
          surveyId,
          date,
          loginState.authToken,
        );

        console.log(
          'NO ANS ID FOUND .. CHECKING DATABASE FOR ANY GIVEN SURVEY...',
          res.data,
          loginState.authToken,
        );
        let _data = res.data;
        if (_data.answerId == null) {
          if (surveyQuizList[currentQuiz].question_type === 'checkbox') {
            const filteredArr = surveyQuizList[currentQuiz].options
              .filter(item => item.isSelected === true)
              .map(item => item.option_text);

            console.log('FilteredArr', filteredArr);
            const dataString = filteredArr.toString();

            console.log('DataString', dataString);
            let data = {
              surveyId: loginState.surveyId,
              username: loginState.username,
              ans_code: surveyQuizList[currentQuiz].ans_code,
              ans: dataString,
            };
            const response = await ANSWER_API.POST_ANSWER(data, authToken);
            let _res = response.data;
            dispatch({type: 'ANSWER_ID', answerId: _res.answer_id});
            storeData('@answerId', _res.answer_id);
            setServerResponse(false);
          } else if (
            surveyQuizList[currentQuiz].question_type === 'slider_group'
          ) {
            let arr = surveyQuizList[currentQuiz].options;

            let ansId = '';

            for (let index = 0; index < arr.length; index++) {
              let data = {
                surveyId: loginState.surveyId,
                username: loginState.username,
                ans_code: surveyQuizList[currentQuiz].options[index].ans_code,
                ans: surveyQuizList[currentQuiz].options[index].answer,
              };
              const response = await ANSWER_API.POST_ANSWER(
                data,
                loginState.authToken,
              );
              let _data = response.data;
              ansId = _data.answer_id;
            }
            dispatch({type: 'ANSWER_ID', answerId: ansId});
            storeData('@answerId', ansId);
            setServerResponse(false);
          } else {
            let data = {
              surveyId: loginState.currentSurveyId,
              username: loginState.username,
              ans_code: surveyQuizList[currentQuiz].ans_code,
              ans:
                surveyQuizList[currentQuiz].question_type === 'calendar'
                  ? moment(surveyQuizList[currentQuiz].answer).format(
                      'MM-DD-YYYY',
                    )
                  : surveyQuizList[currentQuiz].answer,
            };
            const response = await ANSWER_API.POST_ANSWER(
              data,
              loginState.authToken,
            );

            console.log('Text, Calendar, tab : ', response.data);
            let _data = response.data;
            dispatch({type: 'ANSWER_ID', answerId: _data.answer_id});
            storeData('@answerId', _data.answer_id);
            setServerResponse(false);
          }
        }
      }
    } catch (error) {
      console.log('Error: ', error);
      setServerResponse(false);
    }
  };

  // check scrollView reach bottom
  const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
    const paddingToBottom = 150;
    // console.log(layoutMeasurement.height , contentOffset.y , contentSize.height , paddingToBottom, "scrolltest calc")
    // console.log(layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom, "scrolltest")
    // console.log(Math.ceil(contentSize.height) , Math.ceil(layoutMeasurement.height), Math.ceil(contentOffset.y), "calc")
    // console.log((Math.ceil(contentSize.height) - Math.ceil(layoutMeasurement.height)) == Math.ceil(contentOffset.y), "calc")
    // setShowScrollDownBtn(!(layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom))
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

    // if(layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom) {
    //   console.log("reached bottom")
    // } else {
    //   console.log("not reached bottom")
    // }
    // return (layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom);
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

  return (
    <SafeAreaView style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
      {loading ? (
        <Loader />
      ) : (
        <React.Fragment>
          {/* <MainHeader
            statusBg={COLORS.whiteColor}
            barStyle={'dark-content'}
            homeAction={true}
            inSurvey={true}
          /> */}
          <View style={[GLOBAL_STYLE.container]}>
            {currentQuiz != 0 && (
              <View style={[STYLE.progressWrap]}>
                <View style={[STYLE.progressTitleWrap]}>
                  <Text style={[STYLE.progresstitle]}>{currentQuiz} </Text>
                  <Text style={[STYLE.progressSubTitle]}>
                    of {surveyQuizList.length - 1}
                  </Text>
                </View>
                <ProgressBar
                  progress={currentQuiz / surveyQuizList.length}
                  color={COLORS.redColor}
                  style={[STYLE.progressBar]}
                />
              </View>
            )}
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
                          surveyQuizList[currentQuiz].answer === ''
                            ? ''
                            : moment(surveyQuizList[currentQuiz].answer).format(
                                'YYYY-MM-DD',
                              )
                        }
                        selectedDate={(val, dateString) => {
                          console.log(
                            val,
                            dateString.timestamp,
                            'selected calendar props',
                          );
                          let newQuizList = [...surveyQuizList];
                          newQuizList[currentQuiz].answer = moment
                            .utc(dateString.timestamp)
                            .format('YYYY-MM-DD');

                          setSurveyQuizList(newQuizList);
                          setAnswer(dateString.timestamp);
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
                                  max={item?.max_value}
                                  minLabel={item?.min_text}
                                  maxLabel={item?.max_text}
                                  onChange={(low, high) => {
                                    let newQuizList = [...surveyQuizList];
                                    newQuizList[currentQuiz].options[
                                      index
                                    ].answer = low;
                                    setSurveyQuizList(newQuizList);
                                  }}
                                  onTouch={val => {
                                    console.log('onTouch', val);
                                    surveyQuizList[currentQuiz].options[
                                      index
                                    ].isSelected = val;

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
                          if (!values.text) {
                            setError(true);
                            errors.text = 'Required';
                          } else if (
                            values.text > surveyQuizList[currentQuiz].max_value
                          ) {
                            setError(true);
                            errors.text = `Maximum ${surveyQuizList[currentQuiz].max_value} only`;
                          } else if (
                            surveyQuizList[currentQuiz].keyboard_type ===
                              'number-pad' &&
                            !ONLY_NUMBER_REGEX.test(values.text)
                          ) {
                            setError(true);
                            errors.text = 'Only digit required';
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
                                surveyQuizList[currentQuiz]?.keyboard_type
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
                                handleChange('text');
                                setFieldValue('text', value);
                                let newQuizList = [...surveyQuizList];
                                newQuizList[currentQuiz].answer = value;
                                setSurveyQuizList(newQuizList);
                                console.log('Text Input', value);
                                console.log('setFieldValueFunction');
                              }}
                            />
                            {errors.text && touched.text && errors.text && (
                              <HelperText
                                type="error"
                                visible={errors.text}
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
                          mode="outlined"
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
                    {surveyQuizList[currentQuiz]?.question_type ==
                      'checkbox' && (
                      <React.Fragment>
                        <View style={[STYLE.subTitleWrap]}>
                          <Text style={[STYLE.subTitle]}>
                            Select all that apply
                          </Text>
                        </View>
                        <CheckboxList
                          data={surveyQuizList[currentQuiz]?.options}
                          onChange={(value, _dataArr) => {
                            let newQuizList = [...surveyQuizList];
                            newQuizList[currentQuiz].options = _dataArr;
                            setSurveyQuizList(newQuizList);
                            setCheckboxAnswer(current => [...current, value]);
                            console.log(_dataArr);
                          }}
                        />
                      </React.Fragment>
                    )}
                  </View>
                  <View style={[STYLE.quizOptions]}>
                    {surveyQuizList[currentQuiz]?.question_type == 'tab' && (
                      <React.Fragment>
                        <Tabs
                          showLabel={false}
                          data={surveyQuizList[currentQuiz]?.options}
                          onChange={(value, _dataArr) => {
                            let newQuizList = [...surveyQuizList];
                            newQuizList[currentQuiz].answer = value;
                            setSurveyQuizList(newQuizList);
                            // setAnswer(value);
                          }}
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
                          // setAnswer(value);
                        }}
                      />
                    )}
                  </View>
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
          {/* {console.log(
            showScrollIndicator,
            showScrollDownBtn,
            'scrolltest console',
          )} */}
          {/* {showScrollIndicator && showScrollDownBtn && ( */}
          {/* // <View style={[GLOBAL_STYLE.scrollDownBtnWrap]}> */}
          {/* <ScrollDownIndicator trigger={scrollDownIndicatorStatus} /> */}
          {/* </View> */}
          {/* // )} */}
          {/* {
            surveyQuizList[currentQuiz]?.question_type == "slider_group" && (
              <View
                style={[
                  GLOBAL_STYLE.scrollDownBtnWrap,
                  {
                    opacity:
                      scrollDownIndicatorStatus && !showScrollDownBtn ? 1 : 0,
                  },
                ]}>
                <ScrollDownIndicator trigger={scrollDownIndicatorStatus} />
              </View>
            )
          } */}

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
            storeSurveyList();
            await postAnswerDB();
            setCurrentQuiz(currentQuiz + 1);
            currentQuiz >= loginState.quizCount &&
              dispatch({type: 'QUIZ_COUNT', quizCount: currentQuiz + 1});

            dispatch({type: 'SURVEY_STATUS', inProgress: true});
            dispatch({type: 'CURRENT_QUIZ', currentQuiz: currentQuiz + 1});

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
        isModalOpen={surveyModal}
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
          storeSurveyList();
          await postAnswerDB();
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
