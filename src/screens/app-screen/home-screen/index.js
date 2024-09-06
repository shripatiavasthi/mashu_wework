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
import SurveyCard from '../../../components/cards/SurveyCard';
import {useHeader} from '../../../components/header/header-context';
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
        inSurvey: false,
      }));
    }, [setHeaderConfig]),
  );

  useFocusEffect(
    React.useCallback(() => {
      const fetchData = async () => {
        try {
          await fetchSurvey(loginState.authToken);
        } catch (error) {
          console.error('Error fetching survey:', error);
        }
      };

      fetchData();

      return () => {};
    }, [loginState.authToken]),
  );

  const [refreshing, setRefreshing] = useState(false);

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

  useEffect(() => {}, []);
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
  }, []);

  useEffect(() => {
    console.log('Changing Date');
    setDate(loginState.resumeSurveyDate);
  }, [loginState.resumeSurveyDate]);
  const onRefresh = React.useCallback(async () => {
    console.log('refresh start');
    setRefreshing(true);
    await fetchSurvey(loginState.authToken);
    await fetchDate();
  }, []);

  return (
    <SafeAreaView style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
      {isLoading ? (
        <Loader />
      ) : 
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
              <Text
                style={
                  styles.userName
                }>{`${loginState.firstname} ${loginState.lastname}`}</Text>
            </View>
            <ScrollView
              contentContainerStyle={{flex: 1}}
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }>
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                  paddingHorizontal: 16,
                }}>
                <View
                  style={{
                    width: '56%',
                    alignItems: 'center',
                    marginBottom: 150,
                  }}>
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
            </ScrollView>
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
                <Text
                  style={
                    styles.userName
                  }>{`${loginState.firstname} ${loginState.lastname}`}</Text>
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
                      currentQuiz: survey.answer,
                      totalQuizCount: survey.questions,
                      surveyId: survey._id,
                    });
                  }}
                />
              ))}
            </ScrollView>
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

// screens/HomeScreen.js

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
    textTransform: 'capitalize',
  },
  dateText: {
    fontSize: 14,
    color: '#414241',
  },
});

export default HomeScreen;
