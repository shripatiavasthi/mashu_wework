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
} from 'react-native';
import {Svg, Image as ImageSvg, SvgUri} from 'react-native-svg';
import {TextInput, Button, IconButton} from 'react-native-paper';
import moment from 'moment/moment';
import RenderHTML from 'react-native-render-html';
import messaging from '@react-native-firebase/messaging';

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
import {useIsFocused, useNavigation} from '@react-navigation/native';

// utils
import {getData, storeData} from '../../../utils/helper/localStorage';
import {SURVEY_QUIZ} from '../../../services/service';
import ANSWER_API from '../../../utils/helper/API/ANSWER_API';
import SURVEY_API from '../../../utils/helper/API/SURVEY_API';
import SURVEY_QUESTION_API from '../../../utils/helper/API/SURVEY_QUESTION_API';
import USER_HEALTH_API from '../../../utils/helper/API/USER_HEALTH_API';

const HomeScreen = () => {
  const navigation = useNavigation();
  const {width} = useWindowDimensions();

  const isFocused = useIsFocused();

  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);

  const [date, setDate] = useState(null);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);

  // Fetch last submitted survey
  const fetchDate = async () => {
    try {
      const res = await ANSWER_API.GET_LAST_SUBMITTED_SURVEY(
        loginState.username,
        loginState.authToken,
      );
      let data = res.data;

      console.log('LSS:', data);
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
    } catch (error) {
      console.log(error);
    }
  };

  // Post health data to db
  const postHealthData = async () => {
    try {
      const res = await USER_HEALTH_API.GET_HEALTH_DATA(
        loginState.username,
        loginState.authToken,
      );
      let _data = res.data;

      console.log('GET DATA FROM USERHEALTH DB RESPONSE: ', _data);
      let _id = null;
      if (_data.status === 'success') {
        _id = _data.id;
        storeData('@userHealthId', _data.id);
        dispatch({type: 'USER_HEALTH_ID', userHealthId: _data.id});
      } else {
        _id = null;
      }

      if (_id == null) {
        console.log('NO ID GOT FROM DATABASE FOR HEALTH', _data);
        let obj = {
          noOfSteps: loginState.steps,
          hoursOfSleep: `${hours}h ${minutes}m`,
          username: loginState.username,
        };
        const res = await USER_HEALTH_API.POST_HEALTH_DATA(
          obj,
          loginState.authToken,
        );

        let _data = res.data;
        console.log('NEW ENTRY CREATED: ', _data);
        if (_data.status === 'success') {
          storeData('@userHealthId', _data.id);
          dispatch({type: 'USER_HEALTH_ID', userHealthId: _data.id});
        }
      } else {
        let obj = {
          dataId: loginState.userHealthId,
          noOfSteps: loginState.steps,
          hoursOfSleep: `${hours}h ${minutes}m`,
        };
        const res = await USER_HEALTH_API.UPDATE_HEALTH_DATA(
          obj,
          loginState.authToken,
        );
        let _data = res.data;

        console.log(_data.status);
      }
    } catch (error) {}
  };

  // Fetch pending survey's from database
  const fetchPendingSurveys = async () => {
    try {
      const res = await ANSWER_API.GET_PENDING_SURVEYS(
        loginState.username,
        loginState.authToken,
      );

      let data = res.data;
      console.log('data', data);
      if (data.status === 'success') {
        if (data.list?.length > 0) {
          console.log('Pending survey found. Resuming survey....');
          console.log(
            'DATE TAKEN FROM PENDING SURVEY FOR CACHE DATE',
            data,
            data.list[0].created_at,
          );
          setDate(data.list[0].created_at);

          dispatch({type: 'CURRENT_QUIZ', currentQuiz: data.currentQuiz});
          storeData('@currentQuiz', data.currentQuiz);

          // Setting survey status to pending
          dispatch({type: 'SURVEY_STATUS', inProgress: true});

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
    } catch (error) {}
  };

  useEffect(() => {
    fetchDate();
  }, [loginState.isCompleted]);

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

    getData('@userHealthId')
      .then(res => {
        if (res == null) {
          res = null;
        }
        dispatch({type: 'USER_HEALTH_ID', userHealthId: res});
      })
      .catch(err => console.log('Error: ', err));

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

    function msToTime(duration) {
      var milliseconds = Math.floor((duration % 1000) / 100),
        second = Math.floor((duration / 1000) % 60),
        minute = Math.floor((duration / (1000 * 60)) % 60),
        hour = Math.floor((duration / (1000 * 60 * 60)) % 24);

      hour = hour < 10 ? '0' + hour : hour;
      minute = minute < 10 ? '0' + minute : minute;
      second = second < 10 ? '0' + second : second;

      setHours(hour);
      setMinutes(minute);
    }

    msToTime(loginState.sleep);

    // Function to update data in db

    loginState.permissions && postHealthData();
  }, [loginState.sleep, loginState.steps]);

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
              <Text style={[STYLE.title]}> {loginState.username}</Text>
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
              <HealthCheckStep stepCount={loginState.steps} />
              <HealthCheckSleep hour={hours} minute={minutes} sleepHour={24} />
            </View>
          )}
        </View>
        <View style={[GLOBAL_STYLE.container]}>
          {loginState.inProgress && (
            <View style={[STYLE.surveyWrap]}>
              {(date || loginState.resumeSurveyDate) && (
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => {
                    console.log(
                      loginState.currentQuiz,
                      loginState.currentSurveyId,
                    );
                    NavigationService.navigate('survey-quiz-screen', {
                      currentQuiz: loginState.currentQuiz,
                      surveyId: loginState.currentSurveyId,
                    });
                  }}>
                  <SurveyPendingCard
                    date={date != null ? date : loginState.resumeSurveyDate}
                    length={loginState.surveyLength}
                  />
                </TouchableOpacity>
              )}
            </View>
          )}
          <View style={[STYLE.surveyWrap]}>
            {loginState.lastSubmittedSurvey != null && (
              <SurveyStatusCard date={loginState.lastSubmittedSurvey} />
            )}
          </View>
        </View>
        <View style={{height: 100}}></View>
      </ScrollView>
      {loginState.inProgress === true ? (
        <View style={[STYLE.btnWrap]}>
          <Btn
            label="   RESUME SURVEY   "
            mode="contained"
            color={COLORS.primaryColor}
            labelColor={COLORS.whiteColor}
            size="default"
            contentStyle={{flexDirection: 'row-reverse'}}
            icon={<ArrowRightSvg />}
            onPress={() => {
              console.log(loginState.currentQuiz, loginState.currentSurveyId);
              NavigationService.navigate('survey-quiz-screen', {
                currentQuiz: loginState.currentQuiz,
                surveyId: loginState.currentSurveyId,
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
            labelColor={COLORS.whiteColor}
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
