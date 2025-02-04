import axios from 'axios';

// ! ENVIRONMENT VARIABLE
import {ENVIRONMENT} from '@env';

// ! BASE URL
import URL from '../../config/constants';
console.log('Linked link:', ENVIRONMENT);
console.log(URL);
console.log(
  'Link: in SURVEY:',
  `${URL['BASE_URL_' + ENVIRONMENT]}/survey/new/all`,
);

// * User Login.
const surveyAPI = authToken =>
  axios({
    method: 'get',
    url: `${URL['BASE_URL_' + ENVIRONMENT]}/survey/new/all`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    validateStatus: false,
  });

const completedSurveyAPI = authToken =>
  axios({
    method: 'get',
    url: `${URL['BASE_URL_' + ENVIRONMENT]}/survey/new/complete`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    validateStatus: false,
  });

const markSurveycompletedAPI = (surveyId, authToken) =>
  axios({
    method: 'post',
    url: `${URL['BASE_URL_' + ENVIRONMENT]}/answer/survey/complete/${surveyId}`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    validateStatus: false,
  });

export default SURVEY_API = {
  SURVEY: surveyAPI,
  COMPLETED_SURVEY: completedSurveyAPI,
  MARK_SURVEY_COMPLETED: markSurveycompletedAPI,
};
