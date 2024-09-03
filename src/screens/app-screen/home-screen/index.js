import React, {Component, useState, useContext, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  Text,
  Image,
  ScrollView,
  StatusBar,
  useWindowDimensions,
  Platform,
  TouchableOpacity,
  Linking,
  ToastAndroid,
  RefreshControl,
  AppState,
  StyleSheet,
} from 'react-native';
import {Svg, Image as ImageSvg, SvgUri} from 'react-native-svg';
import {TextInput, Button, IconButton} from 'react-native-paper';
import moment from 'moment-timezone';
import RenderHTML from 'react-native-render-html';
import messaging from '@react-native-firebase/messaging';
// import GoogleFit, {Scopes} from 'react-native-google-fit';
// import AppleHealthKit, {
//   HealthValue,
//   HealthKitPermissions,
// } from 'react-native-health';

// splash screen
// import SplashScreen from 'react-native-splash-screen';

// styles
import {COLORS} from '../../../assets/styles/imports/variables';
import {GLOBAL_STYLE} from '../../../assets/styles/global-style';
import {STYLE} from './style';

// images
import ArrowRightSvg from '../../../assets/images/imports/icons/arrow-right.svg';
import InfoSvg from '../../../assets/images/imports/icons/info.svg';

// components
import {
  Btn,
  MainHeader,
  HealthCheckStep,
  HealthCheckSleep,
  SurveyPendingCard,
  SurveyStatusCard,
  SessionModal,
  Loader,
} from '../../../components/index';

// navigation
import NavigationService from '../../../navigation/navigation-service';

// redux
import {AuthContext} from '../../../redux/store';

// navigation
import {
  useFocusEffect,
  useIsFocused,
  useNavigation,
} from '@react-navigation/native';

// utils
import {getData, storeData} from '../../../utils/helper/localStorage';
import {SURVEY_QUIZ} from '../../../services/service';
import ANSWER_API from '../../../utils/helper/API/ANSWER_API';
import SURVEY_API from '../../../utils/helper/API/SURVEY_API';
import SURVEY_QUESTION_API from '../../../utils/helper/API/SURVEY_QUESTION_API';
import USER_HEALTH_API from '../../../utils/helper/API/USER_HEALTH_API';
import EmptySurveyIcon from '../../../assets/images/imports/icons/Emptysurvey.svg';

const HomeScreen = () => {
  const navigation = useNavigation();
  const {width} = useWindowDimensions();

  const isFocused = useIsFocused();

  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);

  const [date, setDate] = useState(null);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);

  const [isLoading, setIsLoading] = useState(true);
  const {setHeaderConfig} = useHeader();

  useFocusEffect(
    React.useCallback(() => {
      setHeaderConfig(prevConfig => ({
        ...prevConfig,
        showNotifyAction: true,
        showMenu: true,
        showLogo: true,
        showBack: false,
        isDrawerOpen: false,
        headerTitle: '',
      }));
    }, [setHeaderConfig]),
  );
  // const [healthModal, setHealthModal] = useState(false);

  // const [steps, setSteps] = useState(0);

  // const [stepsData, setStepsData] = useState([]);

  // const [iosHealthkitInfoModal, setIosHealthkitInfoModal] = useState(false);
  // const [androidInfoModal, setAndroidInfoModal] = useState(false);
  // const [androidModalButton, setAndroidModalButton] = useState(true);

  // const [appState, setAppState] = useState(AppState.currentState);

  const [refreshing, setRefreshing] = useState(false);

  // function msToTime(duration) {
  //   var milliseconds = Math.floor((duration % 1000) / 100),
  //     second = Math.floor((duration / 1000) % 60),
  //     minute = Math.floor((duration / (1000 * 60)) % 60),
  //     hour = Math.floor((duration / (1000 * 60 * 60)) % 24);

  //   hour = hour < 10 ? '0' + hour : hour;
  //   minute = minute < 10 ? '0' + minute : minute;
  //   second = second < 10 ? '0' + second : second;

  //   setHours(hour);
  //   setMinutes(minute);
  // }

  // const iOSHealthCheck = () => {
  //   const permissions = {
  //     permissions: {
  //       read: [
  //         AppleHealthKit.Constants.Permissions.StepCount,
  //         AppleHealthKit.Constants.Permissions.SleepAnalysis,
  //       ],
  //     },
  //   };
  //   AppleHealthKit.initHealthKit(permissions, error => {
  //     /* Called after we receive a response from the system */
  //     console.log('Success!');

  //     if (error) {
  //       console.log(error);
  //       dispatch({
  //         type: 'HEALTH_CHECK_PERMISSIONS',
  //         permissions: false,
  //       });
  //       storeData('@healthPermissions', false);
  //       console.log('[ERROR] Cannot grant permissions!');
  //     }

  //     var today = new Date();
  //     var lastWeekDate = new Date(
  //       today.getFullYear(),
  //       today.getMonth(),
  //       today.getDate() - 1,
  //     );
  //     const options = {
  //       startDate: lastWeekDate.toISOString(),
  //       endDate: today.toISOString(),
  //       period: 140,
  //       limit: 10,
  //     };
  //     AppleHealthKit.getDailyStepCountSamples(options, (err, results) => {
  //       if (err) {
  //         dispatch({
  //           type: 'HEALTH_CHECK_PERMISSIONS',
  //           permissions: false,
  //         });
  //         storeData('@healthPermissions', false);

  //         return;
  //       }

  //       console.log(results);
  //       setStepsData(results);
  //       setSteps(results[0]?.value);

  //       for (let index = 0; index < results.length; index++) {
  //         let data = results[0];

  //         if (
  //           data.endDate.substring(0, 10) ===
  //           new Date().toISOString().substring(0, 10)
  //         ) {
  //           dispatch({
  //             type: 'SET_STEPS_COUNT',
  //             steps: Math.round(data.value),
  //           });
  //         } else {
  //           dispatch({
  //             type: 'SET_STEPS_COUNT',
  //             steps: 0,
  //           });
  //         }
  //       }
  //     });

  //     AppleHealthKit.getSleepSamples(options, (err, res) => {
  //       console.log('RUNNING SLEEP FUNCTION');
  //       if (err) {
  //         dispatch({
  //           type: 'HEALTH_CHECK_PERMISSIONS',
  //           permissions: false,
  //         });
  //         storeData('@healthPermissions', false);
  //         return;
  //       }
  //       console.log('sleepData: ', res);
  //       var midnight = new Date();
  //       midnight.setHours(0, 0, 0, 0);
  //       var sleepTotal = 0;
  //       for (var i = 0; i < res.length; i++) {
  //         let endDateResult = `${res[i].endDate.slice(0, -5)}Z`;
  //         let startDateResult = `${res[i].startDate.slice(0, -5)}Z`;
  //         let parseEndDateResult = Date.parse(endDateResult);
  //         let parseStartDateResult = Date.parse(startDateResult);

  //         console.log('Hie', parseEndDateResult > Date.parse(midnight));
  //         if (parseEndDateResult > Date.parse(midnight)) {
  //           console.log('in 0');
  //           if (parseStartDateResult > Date.parse(midnight)) {
  //             sleepTotal += parseEndDateResult - parseStartDateResult;
  //             console.log('in 1');
  //           } else {
  //             sleepTotal += parseEndDateResult - Date.parse(midnight);
  //             console.log('in 2');
  //           }
  //           if (
  //             i + 1 < res.length &&
  //             parseStartDateResult <
  //               Date.parse(`${res[i + 1].endDate.slice(0, -5)}Z`)
  //           ) {
  //             console.log('in 3');
  //             sleepTotal -=
  //               Date.parse(`${res[i + 1].endDate.slice(0, -5)}Z`) -
  //               parseStartDateResult;
  //           }
  //         } else {
  //           console.log('no data found.');
  //         }
  //       }

  //       //setSleep(Math.round((sleepTotal / (1000 * 60 * 60)) * 100) / 100);
  //       console.log('sleepTotal', sleepTotal);

  //       msToTime(sleepTotal);

  //       dispatch({type: 'SET_SLEEP_COUNT', sleep: sleepTotal});
  //       dispatch({
  //         type: 'HEALTH_CHECK_PERMISSIONS',
  //         permissions: true,
  //       });
  //       storeData('@healthPermissions', true);
  //       setIsLoading(false);
  //       setRefreshing(false);
  //     });
  //   });
  // };

  // const androidHealthCheck = () => {
  //   const options = {
  //     scopes: [Scopes.FITNESS_ACTIVITY_READ, Scopes.FITNESS_SLEEP_READ],
  //   };
  //   GoogleFit.authorize(options)
  //     .then(authResult => {
  //       if (authResult.success) {
  //         // dispatch('AUTH_SUCCESS');
  //         console.log('Auth Success');
  //         dispatch({type: 'HEALTH_CHECK_PERMISSIONS', permissions: true});
  //         storeData('@healthPermissions', true);

  //         var today = new Date();
  //         var lastWeekDate = new Date(
  //           today.getFullYear(),
  //           today.getMonth(),
  //           today.getDate() - 7,
  //         );
  //         const opt = {
  //           startDate: lastWeekDate.toISOString(), // required ISO8601Timestamp
  //           endDate: today.toISOString(), // required ISO8601Timestamp
  //           bucketUnit: 'DAY', // optional - default "DAY". Valid values: "NANOSECOND" | "MICROSECOND" | "MILLISECOND" | "SECOND" | "MINUTE" | "HOUR" | "DAY"
  //           bucketInterval: 1, // optional - default 1.
  //         };
  //         let fetchStepsData = async opt => {
  //           // const res = await GoogleFit.getDailySteps(opt);
  //           // console.log('RESPONSE', res);
  //           const res = await GoogleFit.getDailyStepCountSamples(opt);
  //           console.log('androidHealthCheck', res[2]?.steps, res[2].steps);
  //           setStepsData(res[2].steps);
  //           console.log(res[2].steps.length, '***********************');
  //           res[2].steps.length > 1 && setSteps(1);

  //           if (res.length !== 0) {
  //             for (var i = 0; i < res.length; i++) {
  //               if (
  //                 res[i].source === 'com.google.android.gms:estimated_steps'
  //               ) {
  //                 let data = res[i].steps.reverse();

  //                 console.log('Daily Steps: ', data[0]?.value);
  //                 dispatch({
  //                   type: 'SET_STEPS_COUNT',
  //                   steps: data[0]?.value != undefined ? data[0]?.value : 0,
  //                 });
  //                 console.log('Done setting steps in redux');
  //                 // setdailySteps(data[0].value);
  //               }
  //             }
  //           } else {
  //             console.log('Not Found');
  //           }
  //         };
  //         // call fetchSteps
  //         fetchStepsData(opt);

  //         let fetchSleepData = async opt => {
  //           var midnight = new Date();
  //           midnight.setHours(0, 0, 0, 0);
  //           let sleepTotal = 0;
  //           const res = await GoogleFit.getSleepSamples(opt);
  //           console.log(res);
  //           // res.length > 0
  //           //   ? console.log('RAW SLEEP DATA 💤 :', res)
  //           //   : console.log('NO SLEEP DATA ☹️');
  //           console.log(res);

  //           for (var i = 0; i < res.length; i++) {
  //             console.log(new Date(res[i].endDate) > Date.parse(midnight));
  //             if (new Date(res[i].endDate) > Date.parse(midnight)) {
  //               if (new Date(res[i].startDate) > Date.parse(midnight)) {
  //                 sleepTotal +=
  //                   Date.parse(res[i].endDate) - Date.parse(res[i].startDate);
  //               } else {
  //                 sleepTotal +=
  //                   Date.parse(res[i].endDate) - Date.parse(midnight);
  //               }
  //               if (
  //                 i + 1 < res.length &&
  //                 Date.parse(res[i].startDate) < Date.parse(res[i + 1].endDate)
  //               ) {
  //                 sleepTotal -=
  //                   Date.parse(res[i + 1].endDate) -
  //                   Date.parse(res[i].startDate);
  //               }
  //             }
  //           }

  //           console.log(
  //             Math.round((sleepTotal / (1000 * 60 * 60)) * 100) / 100,
  //             'SLEEP TOTAL',
  //           );

  //           let sleepCount =
  //             Math.round((sleepTotal / (1000 * 60 * 60)) * 100) / 100;

  //           msToTime(sleepTotal);

  //           dispatch({type: 'SET_SLEEP_COUNT', sleep: sleepTotal});
  //           setIsLoading(false);
  //           setRefreshing(false);
  //         };

  //         fetchSleepData(opt);

  //         // if successfully authorized, fetch data
  //       } else {
  //         console.log('AUTH DENIED', authResult.message);
  //         dispatch({type: 'HEALTH_CHECK_PERMISSIONS', permissions: false});
  //         storeData('@healthPermissions', false);
  //         setIsLoading(false);
  //         // dispatch('AUTH_DENIED', authResult.message);
  //       }
  //     })
  //     .catch(() => {
  //       // dispatch('AUTH_ERROR');
  //       setIsLoading(false);

  //       dispatch({
  //         type: 'HEALTH_CHECK_PERMISSIONS',
  //         permissions: false,
  //       });
  //       storeData('@healthPermissions', false);

  //       console.log('AUTH ERROR');
  //     });
  // };

  // const healthDataSetup = async () => {
  //   setIsLoading(true);
  //   if (loginState.permissions) {
  //     setIsLoading(true);
  //     Platform.OS === 'android' ? androidHealthCheck() : iOSHealthCheck();
  //   } else {
  //     setHealthModal(true);
  //   }
  // };

  // Fetch last submitted survey
  const fetchDate = async () => {
    console.log('FetchDate running once again');
    try {
      const res = await ANSWER_API.GET_LAST_SUBMITTED_SURVEY(
        loginState.username,
        loginState.authToken,
      );
      let data = res.data;

      if (data.status === 'success') {
        if (data.date != null) {
          dispatch({
            type: 'LAST_SUBMITTED_SURVEY',
            lastSubmittedSurvey: data.date,
          });
          storeData('@lastSubmittedSurveyDate', data.date);
        } else {
          dispatch({
            type: 'LAST_SUBMITTED_SURVEY',
            lastSubmittedSurvey: null,
          });
        }
      } else {
        dispatch({
          type: 'LAST_SUBMITTED_SURVEY',
          lastSubmittedSurvey: null,
        });
      }

      setRefreshing(false);
    } catch (error) {
      console.log(error);
    }
  };

  // Post health data to db
  // const postHealthData = async () => {
  //   try {
  //     const res = await USER_HEALTH_API.GET_HEALTH_DATA(
  //       loginState.username,
  //       loginState.authToken,
  //     );
  //     let _data = res.data;

  //     console.log('GET DATA FROM USERHEALTH DB RESPONSE: ', _data);
  //     let _id = null;
  //     if (_data.status === 'success') {
  //       _id = _data.id;
  //       storeData('@userHealthId', _data.id);
  //       dispatch({type: 'USER_HEALTH_ID', userHealthId: _data.id});
  //     } else {
  //       _id = null;
  //     }

  //     if (_id == null) {
  //       console.log('NO ID GOT FROM DATABASE FOR HEALTH', _data);
  //       let obj = {
  //         noOfSteps: loginState.steps,
  //         hoursOfSleep: `${hours}h ${minutes}m`,
  //         username: loginState.username,
  //       };
  //       const res = await USER_HEALTH_API.POST_HEALTH_DATA(
  //         obj,
  //         loginState.authToken,
  //       );

  //       let _data = res.data;
  //       console.log('NEW ENTRY CREATED: ', _data);
  //       if (_data.status === 'success') {
  //         storeData('@userHealthId', _data.id);
  //         dispatch({type: 'USER_HEALTH_ID', userHealthId: _data.id});
  //       }
  //     } else {
  //       let obj = {
  //         dataId: loginState.userHealthId,
  //         noOfSteps: loginState.steps,
  //         hoursOfSleep: `${hours}h ${minutes}m`,
  //       };
  //       const res = await USER_HEALTH_API.UPDATE_HEALTH_DATA(
  //         obj,
  //         loginState.authToken,
  //       );
  //       let _data = res.data;

  //       console.log(_data.status, _data);
  //     }
  //     setRefreshing(false);
  //   } catch (error) {}
  // };

  // Fetch pending survey's from database
  const fetchPendingSurveys = async () => {
    try {
      const res = await ANSWER_API.GET_PENDING_SURVEYS(
        loginState.username,
        loginState.authToken,
      );

      let data = res.data;
      console.log('data ********', data);
      if (data.status === 'success') {
        if (data.list?.length > 0) {
          console.log('Pending survey found. Resuming survey....');
          console.log(
            'DATE TAKEN FROM PENDING SURVEY FOR CACHE DATE',
            data,
            data.list[0].created_at,
            data.currentQuiz,
          );
          setDate(data.list[0].created_at);

          dispatch({
            type: 'RESUME_SURVEY_DATE',
            resumeSurveyDate: data.list[0].created_at,
          });
          storeData('@resumeSurveyDate', data.list[0].created_at);

          // ! Important
          dispatch({type: 'QUIZ_COUNT', quizCount: data.currentQuiz + 1});
          storeData('@quizCount', data.currentQuiz);
          dispatch({type: 'CURRENT_QUIZ', currentQuiz: data.currentQuiz + 1});
          storeData('@currentQuiz', data.currentQuiz);

          // Setting survey status to pending
          dispatch({type: 'SURVEY_STATUS', inProgress: true});
          storeData('@surveyStatus', true);

          let surveyId = data?.list[0].survey_id;
          console.log('SURVEY_ID', surveyId);

          // Store surveyId in local-storage & dispatch currentSurveyId
          storeData('@currentSurveyId', surveyId);
          dispatch({type: 'CURRENT_SURVEY_ID', currentSurveyId: surveyId});

          let ansId = data?.list[0]._id;
          dispatch({type: 'ANSWER_ID', answerId: ansId});
          storeData('@answerId', ansId);

          // const obj = data.list[0];

          // const keyList = Object.keys(obj);

          // console.log('*** KEYLIST ***', keyList);

          // let count = 0;
          // for (let index = 0; index < keyList.length; index++) {
          //   if (keyList.includes(`ans_code_${index}`)) {
          //     count = count + 1;
          //   }
          // }

          // console.log('COUNT', count);
          // dispatch({type: 'CURRENT_QUIZ', currentQuiz: count});
          const response = await SURVEY_QUESTION_API.SURVEY_QUESTION(
            surveyId,
            loginState.authToken,
          );
          const _data = response.data;

          console.log('SURVEY_QUESTION_API.SURVEY_QUESTION', _data);

          if (_data.status === 'success') {
            dispatch({type: 'SURVEY_LENGTH', surveyLength: _data.list.length});
          }
        } else {
          console.log('No pending survey found 👍');
        }
      }
    } catch (error) {
      console.log(error);
    }
  };
  const [surveyList, setSurveyList] = useState([]);
  const [fetching, setFetching] = useState(false);

  const fetchSurvey = async token => {
    try {
      setFetching(true);
      console.log('fetchSurvey Inside');
      const res = await SURVEY_API.SURVEY(token);
      let _data = res.data;

      if (_data != null) {
        console.log('fetchSurvey Inside #2', _data.list[0]);
        setSurveyList(_data.list); // Store the survey list in state
        console.log('api', token);
        storeData('@currentSurveyId', _data?.list[0]?._id);
        dispatch({
          type: 'CURRENT_SURVEY_ID',
          currentSurveyId: _data?.list[0]?._id,
        });
      }
      setFetching(false);
    } catch (error) {
      setFetching(false);
      console.log(error);
    }
  };
  useEffect(() => {
    console.log('****', 'date', date, '****');
    // healthDataSetup();
    fetchDate();
  }, []);

  useEffect(() => {
    fetchSurvey(loginState.authToken);
    fetchDate();
  }, [loginState.fetchLastSubmitted]);

  useEffect(() => {
    // storeData('@surveyJSON', SURVEY_QUIZ).then(res => console.log('DATA SET'));
    getData('@currentSurveyId')
      .then(res => {
        if (res == null) {
          res = '';
        }

        console.log('CURRENT SURVEY ID FROM LOCAL-STORAGE', res);
        dispatch({type: 'CURRENT_SURVEY_ID', currentSurveyId: res});
      })
      .catch(err => console.log('Error: ', err));
    getData('@answerId')
      .then(res => {
        if (res == null) {
          res = null;
        }

        console.log('CURRENT ANSWER ID FROM LOCAL-STORAGE', res);
        dispatch({type: 'ANSWER_ID', answerId: res});
      })
      .catch(err => console.log('Error: ', err));

    getData('@surveyStatus')
      .then(res => {
        if (res == null) {
          res = false;
        }
        dispatch({type: 'SURVEY_STATUS', inProgress: res});
      })
      .catch(err => console.log('Error: ', err));

    getData('@quizCount')
      .then(res => {
        if (res == null) {
          res = 0;
        }

        console.log('====================================');
        console.log('@quizCount currentQuiz:', res);
        console.log('====================================');
        dispatch({type: 'CURRENT_QUIZ', currentQuiz: res + 1});
      })
      .catch(err => console.log('Error: ', err));

    getData('@quizCount')
      .then(res => {
        if (res == null) {
          res = 0;
        }

        console.log('====================================');
        console.log('@quizCount quizCount:', res);
        console.log('====================================');
        dispatch({type: 'QUIZ_COUNT', quizCount: res + 1}); //! quizCount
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

    getData('@lastSubmittedSurveyDate')
      .then(res => {
        if (res == null) {
          res = null;
        }
        dispatch({type: 'LAST_SUBMITTED_SURVEY', lastSubmittedSurvey: res});
      })
      .catch(err => console.log('Error: ', err));

    getData('@surveyLength')
      .then(res => {
        console.log('SURVEY LENGTH: ', res, loginState.currentQuiz);
        if (res == null) {
          res = 20;
        }
        dispatch({type: 'SURVEY_LENGTH', surveyLength: res});
      })
      .catch(err => console.log('Error: ', err));

    getData('@cacheDataId')
      .then(res => {
        if (res == null) {
          res = null;
        }
        dispatch({type: 'CACHE_DATA_ID', cacheDataId: res});
      })
      .catch(err => console.log('Error: ', err));

    getData('@cacheSurveyListDate')
      .then(res => {
        if (res == null) {
          res = null;
        }
        dispatch({type: 'CACHE_DATA_DATE', cacheSListDate: res});
      })
      .catch(err => console.log('Error: ', err));

    getData('@badgeStatus')
      .then(res => {
        if (res == null) {
          res = false;
        }
        dispatch({type: 'UPDATE_BADGE_STATUS', badgeStatus: res});
      })
      .catch(err => console.log('Error: ', err));

    // getData('@userHealthId')
    //   .then(res => {
    //     if (res == null) {
    //       res = null;
    //     }
    //     dispatch({type: 'USER_HEALTH_ID', userHealthId: res});
    //   })
    //   .catch(err => console.log('Error: ', err));

    getData('@resumeSurveyDate')
      .then(res => {
        if (res == null) {
          res = null;
        }
        dispatch({type: 'RESUME_SURVEY_DATE', resumeSurveyDate: res});
      })
      .catch(err => console.log('Error: ', err));

    getData('@currentSurveyJSON')
      .then(res => {
        if (res == null) {
          console.log(
            'NO SURVEY JSON FOUND FROM LOCAL STORAGE...NOW RUNNING FUNCTION TO FETCH PENDING SURVEYS FROM CACHE DB',
          );
          fetchPendingSurveys();
        } else {
          console.log('SURVEY QUIZ LIST FOUND FROM LOCAL-STORAGE');
        }
      })
      .catch(err => console.log('Error:', err));
    setIsLoading(false);
  }, []);

  useEffect(() => {
    // const appStateListener = AppState.addEventListener(
    //   'change',
    //   nextAppState => {
    //     console.log('Next AppState is: ', nextAppState);
    //     if (nextAppState === 'active') {
    //       if (loginState.permissions) {
    //         console.log(
    //           'Permission has been granted. Running healthCheck in background',
    //           nextAppState,
    //         );
    //         Platform.OS === 'android' ? androidHealthCheck() : iOSHealthCheck();
    //         postHealthData();
    //       }
    //     }
    //     setAppState(nextAppState);
    //   },
    // );
    // return () => {
    //   appStateListener?.remove();
    // };
  }, []);
  const FBnotify = () => {
    messaging().onNotificationOpenedApp(msg => {
      if (msg) {
        navigation.navigate('notify-details-screen', {
          data: msg,
          isRedirectFrom: 'notification-invoked',
        });
      }
    });

    messaging()
      .getInitialNotification()
      .then(res => {
        if (res) {
          navigation.navigate('notify-details-screen', {
            data: res,
            isRedirectFrom: 'notification-invoked',
          });
        }
      })
      .catch(err => console.error('getInitialNotifiation() failed', err));
  };

  useEffect(() => {
    FBnotify();

    // Function to update data in db
    // setIsLoading(false);
    // loginState.permissions && postHealthData();
    // {
    //   console.log(
    //     'HomeScreen',
    //     'currentQuiz',
    //     loginState.currentQuiz,
    //     '|',
    //     'quizCount',
    //     loginState.quizCount,
    //     loginState.cacheDataId,
    //   );
    // }
    // }, [loginState.sleep, loginState.steps]);
  }, []);

  useEffect(() => {
    console.log('Changing Date');
    setDate(loginState.resumeSurveyDate);
  }, [loginState.resumeSurveyDate]);
  // const navigateToSettings = async() => {
  // Linking.openURL('App-Prefs:Privacy&path=HEALTH')
  // const healthAppUrl = 'x-apple-health://'
  // const canOpenHealthApp = await Linking.canOpenURL(healthAppUrl)
  // if (canOpenHealthApp) {
  //   Linking.openURL(healthAppUrl)
  // } else {
  //   Linking.openURL('app-settings:')
  // }
  // }
  const onRefresh = React.useCallback(async () => {
    console.log('refresh start');
    setRefreshing(true);

    // Platform.OS === 'android' ? androidHealthCheck() : iOSHealthCheck();
    // postHealthData();
    await fetchDate();
  }, []);



  return (
    <SafeAreaView style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
      {isLoading ? (
        <Loader />
      ) : // <>
      //   <MainHeader
      //     statusBg={COLORS.whiteColor}
      //     barStyle={'dark-content'}
      //     homeAction={false}
      //   />
      //   <React.Fragment>
      //     <ScrollView
      //       style={[GLOBAL_STYLE.safeAreaView]}
      //       contentInsetAdjustmentBehavior="automatic"
      //       showsVerticalScrollIndicator={false}
      //       refreshControl={
      //         <RefreshControl
      //           refreshing={refreshing}
      //           onRefresh={() => {
      //             onRefresh();
      //           }}
      //           colors={[COLORS.primaryColor]}
      //         />
      //       }>
      //       {/* <View style={[GLOBAL_STYLE.container, STYLE.divider]}> */}
      //       <View style={[GLOBAL_STYLE.container]}>
      //         <View style={[STYLE.titleWrap]}>
      //           <View style={[STYLE.titleWelcomeWrap]}>
      //             <Text style={[STYLE.titleLight]}>Welcome </Text>
      //             <Text style={[STYLE.title]}> {loginState.username}</Text>
      //           </View>
      //           <Text style={[STYLE.subTitle]}>
      //             {/* {moment(new Date()).format('dddd, MMM D, YYYY')} */}
      //             {moment
      //               .tz(new Date(), 'US/Mountain')
      //               .format('dddd, MMM D, YYYY')}
      //           </Text>
      //         </View>
      //         {/* <View style={[STYLE.titleWrap, STYLE.titleInfo]}> */}
      //         {/* {console.log(
      //           'InfoModal Test: ',
      //           steps < 1 || stepsData.length < 1,
      //           steps,
      //           stepsData.length,
      //         )} */}
      //         {/* <Text style={[STYLE.title]}>Today</Text> */}
      //         {/* {(steps < 1 || stepsData.length < 1) && (
      //             <IconButton
      //               icon={({color, size}) => (
      //                 <InfoSvg width={size} height={size} />
      //               )}
      //               size={20}
      //               onPress={() => {
      //                 Platform.OS === 'android'
      //                   ? setAndroidInfoModal(true)
      //                   : setIosHealthkitInfoModal(true);
      //               }}
      //             />
      //           )} */}
      //         {/* </View> */}
      //       </View>
      //       <View style={[GLOBAL_STYLE.container]}>
      //         {loginState.inProgress && (
      //           <View style={[STYLE.surveyWrap]}>
      //             {(date || loginState.resumeSurveyDate) && (
      //               <TouchableOpacity
      //                 activeOpacity={0.5}
      //                 onPress={() => {
      //                   console.log();
      //                   NavigationService.navigate('survey-quiz-screen', {
      //                     currentQuiz: loginState.quizCount,
      //                     surveyId: loginState.currentSurveyId,
      //                   });
      //                 }}>
      //                 <SurveyPendingCard
      //                   date={
      //                     date != null ? date : loginState.resumeSurveyDate
      //                   }
      //                   length={loginState.surveyLength}
      //                 />
      //               </TouchableOpacity>
      //             )}
      //           </View>
      //         )}
      //         <View style={[STYLE.surveyWrap]}>
      //           {loginState.lastSubmittedSurvey != null && (
      //             <SurveyStatusCard date={loginState.lastSubmittedSurvey} />
      //           )}
      //         </View>
      //       </View>
      //       <View style={{height: 100}}></View>
      //     </ScrollView>
      //     {loginState.inProgress === true ? (
      //       <View style={[STYLE.btnWrap]}>
      //         <Btn
      //           label="   RESUME SURVEY   "
      //           mode="contained"
      //           color={COLORS.primaryColor}
      //           labelColor={COLORS.whiteColor}
      //           size="default"
      //           contentStyle={{flexDirection: 'row-reverse'}}
      //           icon={<ArrowRightSvg />}
      //           onPress={() => {
      //             console.log(
      //               loginState.quizCount,
      //               loginState.currentSurveyId,
      //             );
      //             NavigationService.navigate('survey-quiz-screen', {
      //               currentQuiz: loginState.quizCount,
      //               surveyId: loginState.currentSurveyId,
      //             });
      //           }}
      //         />
      //       </View>
      //     ) : (
      //       <View style={[STYLE.btnWrap]}>
      //         <Btn
      //           label="START"
      //           mode="contained"
      //           color={COLORS.primaryColor}
      //           labelColor={COLORS.whiteColor}
      //           size="default"
      //           contentStyle={{
      //             flexDirection: 'row-reverse',
      //           }}
      //           icon={<ArrowRightSvg />}
      //           onPress={() => {
      //             dispatch({
      //               type: 'FETCH_LAST_SUBMITTED',
      //               fetchLastSubmitted: false,
      //             });
      //             console.log('ONPRESS', loginState.currentSurveyId);
      //             navigation.navigate('survey-quiz-screen', {
      //               id: loginState.currentSurveyId,
      //             });
      //           }}
      //         />
      //       </View>
      //     )}
      //   </React.Fragment>

      // </>

      surveyList.length === 0 ||
        surveyList.every(survey => survey.is_completed) ? (
        !fetching && (
          <>
            <View
              style={{
                backgroundColor: '#F7F9F9',
                height: 77,
                flexDirection: 'column',
                paddingHorizontal: 16,
                paddingVertical: 12,
                marginBottom: 16,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <Text style={styles.welcomeText}>Welcome back!</Text>
                <Text style={styles.dateText}>
                  {moment.tz(new Date(), 'US/Mountain').format('MMM D, YYYY')}
                </Text>
              </View>
              <Text style={styles.userName}>{loginState.username}</Text>
            </View>
            <View
              style={{
                alignItems: 'center',
                flex: 1,
              }}>
              <View style={{width: '56%', top: '20%', alignItems: 'center'}}>
                <EmptySurveyIcon />
                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: 16,
                  }}>
                  <Text
                    style={{
                      fontFamily: 'lato',
                      fontSize: 16,
                      color: 'black',
                      textAlign: 'center',
                    }}>
                    No surveys are assigned to you at the moment
                  </Text>
                </View>
              </View>
            </View>
          </>
        )
      ) : (
        <>
          <View style={styles.container}>
            <ScrollView
              style={[GLOBAL_STYLE.safeAreaView]}
              contentInsetAdjustmentBehavior="automatic"
              showsVerticalScrollIndicator={false}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={() => {
                    onRefresh();
                  }}
                />
              }>
              <View
                style={{
                  backgroundColor: '#F7F9F9',
                  height: 77,
                  flexDirection: 'column',
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  marginBottom: 16,
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <Text style={styles.welcomeText}>Welcome back!</Text>
                  <Text style={styles.dateText}>
                    {moment.tz(new Date(), 'US/Mountain').format('MMM D, YYYY')}
                  </Text>
                </View>
                <Text style={styles.userName}>{loginState.username}</Text>
              </View>

              {surveyList.map(survey => (
                <SurveyCard
                  key={survey._id}
                  surveyList={surveyList}
                  survey={survey}
                  onStart={() => {
                    console.log('ONPRESS', survey._id);
                    dispatch({
                      type: 'FETCH_LAST_SUBMITTED',
                      fetchLastSubmitted: false,
                    });

                    navigation.navigate('survey-quiz-screen', {
                      id: survey._id,
                    });
                  }}
                  onResume={() => {
                    console.log(
                      loginState.quizCount,
                      loginState.currentSurveyId,
                    );
                    NavigationService.navigate('survey-quiz-screen', {
                      currentQuiz: loginState.quizCount,
                      surveyId: survey._id,
                    });
                  }}
                />
              ))}
            </ScrollView>
          </View>
        </>
      )}
      {/* <SessionModal
        isModalOpen={healthModal}
        isModalClose={val => {
          setHealthModal(val);
          setIsLoading(false);
        }}
        // Title text 👇
        title="Permissions"
        description={
          <React.Fragment>
            <View style={[STYLE.modalDescriptionWrap]}>
              <Text style={[STYLE.modalDescription]}>
                {Platform.OS === 'android'
                  ? 'Connect with Google Fit'
                  : 'Connect with Health Kit'}
              </Text>
            </View>
            <View style={[STYLE.modalDescriptionWrap]}>
              <Text style={[STYLE.modalDescription]}>
                {Platform.OS === 'android'
                  ? 'GrittyWork App uses Google Fit to track the steps & sleep data. Kindly choose the google account linked with your google fit app to Continue.'
                  : 'GrittyWork would like to access the health data types steps & sleep data to display them on the app!'}
              </Text>
            </View>
          </React.Fragment>
        }
        // btnLeftLabel="Reject"
        btnRightLabel="Continue"
        isSingleBtn={true}
        // btnLeftOnPress={() => {
        //   setHealthModal(false);
        //   setIsLoading(false);
        // }}
        btnRightOnPress={() => {
          setHealthModal(false);
          Platform.OS === 'android' ? androidHealthCheck() : iOSHealthCheck();
        }}
      />
      <SessionModal
        isModalOpen={iosHealthkitInfoModal}
        isModalClose={val => {
          setIosHealthkitInfoModal(val);
        }}
        title="Permissions"
        description={
          <View style={[STYLE.modalDescriptionWrap]}>
            <Text style={[STYLE.modalDescription]}>
              Please make sure there are proper permissions provided to showcase
              the steps and sleep data. You can check this on Settings → Health
              → Data Access & Devices → GrittyWork → Toggle should on
            </Text>
          </View>
        }
      />
      <SessionModal
        isModalOpen={androidInfoModal}
        isModalClose={val => {
          setAndroidInfoModal(val);
        }}
        title="Permissions"
        description={
          <View style={[STYLE.modalDescriptionWrap]}>
            <Text style={[STYLE.modalDescription]}>
              Please make sure you have selected the right google account which
              is linked with your google fit app. If not please click on
              disconnect and reconnect again with the right google account.
            </Text>
          </View>
        }
        isSingleBtn={false}
        btnLeftLabel="Disconnect"
        btnRightLabel="Reconnect"
        btnLeftDisabled={!androidModalButton}
        btnRightDisabled={androidModalButton}
        btnLeftOnPress={() => {
          // setHealthModal(false);
          GoogleFit.disconnect();
          setAndroidModalButton(!androidModalButton);
          ToastAndroid.show('Disconnect Successfully', ToastAndroid.SHORT);
        }}
        btnRightOnPress={() => {
          Platform.OS === 'android' ? androidHealthCheck() : iOSHealthCheck();
          setAndroidInfoModal(false);
          setAndroidModalButton(true);
        }}
      /> */}
    </SafeAreaView>
  );
};

// screens/HomeScreen.js

import {Appbar} from 'react-native-paper';
import SurveyCard from '../../../components/cards/SurveyCard';
import {useHeader} from '../../../components/header/header-context';
import {lightGreen100} from 'react-native-paper/lib/typescript/styles/colors';

const surveyData = [
  {
    _id: '66cc82b2fb97826cda8217d6',
    survey_name: 'Testing 001',
    is_active: true,
    created_by: '634014a5bab6130c38ab5ca6',
    modified_by: '634014a5bab6130c38ab5ca6',
    status: 'active',
    start_date: 1724849809184,
    end_date: 1724968800001,
    created_at: 1724678834698,
    modified_at: 1724854153956,
    is_pulsed_active: true,
    __v: 0,
    questions: 30,
    answer: 10,
    is_completed: false,
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 16,
    color: '#414241',
  },
  userName: {
    fontSize: 20,
    fontWeight: '900',
    color: '#414241',
    lineHeight: 45,
  },
  dateText: {
    fontSize: 14,
    color: '#414241',
  },
});

export default HomeScreen;
