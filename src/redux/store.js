import React from 'react';

// * Initial state of the redux.
export const initialState = {
  username: null,
  email: null,
  authToken: null,
  fcmToken: null,
  firstname: null,
  lastname: null,
  // permissions: false,
  inProgress: false,
  isCompleted: false,
  currentQuiz: 0,
  quizCount: 0,
  currentSurveyId: null,
  answerId: null,
  lastSubmittedSurvey: null,
  surveyLength: 20,
  cacheDataId: null,
  cacheSListDate: null,
  // steps: 0,
  // sleep: 0,
  notificationUpdate: null,
  badgeStatus: false,
  // userHealthId: null,
  resumeSurveyDate: null,
  fetchLastSubmitted: false,
  refreshFCMToken: false,
  dataUseStatus: false,
};

// * The reducer function that uses switch to check the type of action and returns data according to the state.
export const loginReducer = (prevState, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...prevState,
        username: action.username,
        authToken: action.authToken,
        firstname: action.firstname,
        lastname: action.lastname,
      };
      break;
    case 'FCM_TOKEN':
      return {
        ...prevState,
        fcmToken: action.fcmToken,
      };
      break;

    case 'LOGOUT':
      return {
        ...prevState,
        username: action.username,
        authToken: action.authToken,
        fcmToken: action.fcmToken,
        // permissions: action.permissions,
        inProgress: action.inProgress,
        isCompleted: action.isCompleted,
        currentQuiz: action.currentQuiz,
        quizCount: action.quizCount,
        currentSurveyId: action.currentSurveyId,
        answerId: action.answerId,
        lastSubmittedSurvey: action.lastSubmittedSurvey,
        surveyLength: action.surveyLength,
        cacheDataId: action.cacheDataId,
        cacheSListDate: action.cacheSListDate,
        steps: action.steps,
        sleep: action.sleep,
        notificationUpdate: action.notificationUpdate,
        badgeStatus: action.badgeStatus,
        // userHealthId: action.userHealthId,
        resumeSurveyDate: action.resumeSurveyDate,
        fetchLastSubmitted: action.fetchLastSubmitted,
        refreshFCMToken: action.refreshFCMToken,
        dataUseStatus: action.dataUseStatus,
      };
      break;

    // case 'HEALTH_CHECK_PERMISSIONS':
    //   return {
    //     ...prevState,
    //     permissions: action.permissions,
    //   };
    //   break;

    case 'SURVEY_STATUS':
      return {
        ...prevState,
        inProgress: action.inProgress,
      };
      break;

    case 'SURVEY_COMPLETE_STATUS':
      return {
        ...prevState,
        isCompleted: action.isCompleted,
      };
      break;
    case 'CURRENT_QUIZ':
      return {
        ...prevState,
        currentQuiz: action.currentQuiz,
      };
      break;
    case 'CURRENT_SURVEY_ID':
      return {
        ...prevState,
        currentSurveyId: action.currentSurveyId,
      };
      break;

    case 'ANSWER_ID':
      return {
        ...prevState,
        answerId: action.answerId,
      };
      break;
    case 'LAST_SUBMITTED_SURVEY':
      return {
        ...prevState,
        lastSubmittedSurvey: action.lastSubmittedSurvey,
      };
      break;

    case 'SURVEY_LENGTH':
      return {
        ...prevState,
        surveyLength: action.surveyLength,
      };
      break;

    case 'CACHE_DATA_ID':
      return {
        ...prevState,
        cacheDataId: action.cacheDataId,
      };
      break;

    case 'CACHE_DATA_DATE':
      return {
        ...prevState,
        cacheSListDate: action.cacheSListDate,
      };
      break;

    case 'SET_STEPS_COUNT':
      return {
        ...prevState,
        steps: action.steps,
      };
      break;

    case 'SET_SLEEP_COUNT':
      return {
        ...prevState,
        sleep: action.sleep,
      };
      break;

    case 'NOTIFICATION_UPDATE':
      return {
        ...prevState,
        notificationUpdate: action.notificationUpdate,
      };
      break;

    case 'UPDATE_BADGE_STATUS':
      return {
        ...prevState,
        badgeStatus: action.badgeStatus,
      };
      break;

    // case 'USER_HEALTH_ID':
    //   return {
    //     ...prevState,
    //     userHealthId: action.userHealthId,
    //   };
    //   break;

    case 'RESUME_SURVEY_DATE':
      return {
        ...prevState,
        resumeSurveyDate: action.resumeSurveyDate,
      };
      break;

    case 'QUIZ_COUNT':
      return {
        ...prevState,
        quizCount: action.quizCount,
      };
      break;

    case 'FETCH_LAST_SUBMITTED':
      return {
        ...prevState,
        fetchLastSubmitted: action.fetchLastSubmitted,
      };
      break;

    case 'REFRESH_FCM_TOKEN':
      return {
        ...prevState,
        refreshFCMToken: action.refreshFCMToken,
      };
      break;

    case 'DATA_USE_STATUS':
      return {
        ...prevState,
        dataUseStatus: action.dataUseStatus,
      };
      break;
  }
};

// * Use context to use data globally.
export const AuthContext = React.createContext();
