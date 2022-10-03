import axios from 'axios';

// ! ENVIRONMENT VARIABLE
import {ENVIRONMENT} from '@env';

// ! BASE URL
import URL from '../../config/constants';
console.log('Linked link:', ENVIRONMENT);
console.log(URL);
console.log(
  'Link: in SURVEY QUESTIONS:',
  `${URL['BASE_URL_' + ENVIRONMENT]}/survey/question`,
);

// * User Login.
const surveyQuestionAPI = (id, authToken) =>
  axios({
    method: 'get',
    url: `${
      URL['BASE_URL_' + ENVIRONMENT]
    }/survey/question?surveyId=${id}`,
    headers: {
      'Content-Type': 'application/json',
      Authorization : `Bearer ${authToken}`
    },
    validateStatus: false,
  });

export default SURVEY_QUESTION_API = {
  SURVEY_QUESTION: surveyQuestionAPI,
};
