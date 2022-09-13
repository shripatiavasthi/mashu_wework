import React from 'react';

// * Initial state of the redux.
export const initialState = {
  username: null,
  authToken: null,
  permissions: true,
  inProgress: false,
  isCompleted: false,
  currentQuiz: 0,
};

// * The reducer function that uses switch to check the type of action and returns data according to the state.
export const loginReducer = (prevState, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...prevState,
        username: action.username,
        authToken: action.authToken,
      };
      break;

    case 'LOGOUT':
      return {
        ...prevState,
        username: null,
        authToken: null,
      };
      break;

    case 'HEALTH_CHECK_PERMISSIONS':
      return {
        ...prevState,
        permissions: action.permissions,
      };
      break;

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
  }
};

// * Use context to use data globally.
export const AuthContext = React.createContext();
