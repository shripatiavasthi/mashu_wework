import axios from 'axios';

// ! ENVIRONMENT VARIABLE
import {ENVIRONMENT} from '@env';

// ! BASE URL
import URL from '../../config/constants';
console.log('Linked link:', ENVIRONMENT);
console.log(URL);
console.log(
  'Link: in CREATE_ANSWER:',
  `${URL['BASE_URL_' + ENVIRONMENT]}/ans/create`,
);
console.log(
  'Link: in UPDATE_ANSWER:',
  `${URL['BASE_URL_' + ENVIRONMENT]}/ans/update`,
);
console.log('Link: in GET_ANSWER:', `${URL['BASE_URL_' + ENVIRONMENT]}/ans`);
console.log(
  'Link: in GET_PENDING_SURVEYS:',
  `${URL['BASE_URL_' + ENVIRONMENT]}/ans/pendingSurvey`,
);

// * User Login.
const postAnswerAPI = async (data, authToken) => {
  console.log('Posting answer:', data, authToken);

  try {
    const response = await axios({
      method: 'post',
      url: `${URL['BASE_URL_' + ENVIRONMENT]}/answer/create`,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      validateStatus: false,
      data: JSON.stringify(data),
    });
    console.log('post ans response', response.data);
    return response.data;
  } catch (error) {
    console.error('Request failed:', error);
    throw new Error(`Request failed: ${error.message || 'Unknown error'}`);
  }
};

// ansId=6315cdf05b37aca68a568525&ansCode=ans_code_2

const updateAnswerAPI = (ansId, isCompleteStatus, payload, authToken) =>
  axios({
    method: 'put',
    url: `${
      URL['BASE_URL_' + ENVIRONMENT]
    }/ans/update?ansId=${ansId}&is_complete=${isCompleteStatus}`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    validateStatus: false,
    data: JSON.stringify(payload),
  });

const updateAnswerNewAPI = async (
  surveyId,
  questionId,
  is_complete,
  answer,
  authToken,
) => {
  try {
    console.log(
      `UpdatingAnswer`,
      surveyId,
      questionId,
      is_complete,
      answer,
      authToken,
    );

    const resp = await axios({
      method: 'put',
      url: `${URL['BASE_URL_' + ENVIRONMENT]}/answer/update`,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },

      data: {
        surveyId: surveyId,
        questionId: questionId,
        answer: JSON.stringify(answer),
        is_complete: is_complete,
      },
    });

    console.log('Updating Response:', resp.data);
    return resp.data;
  } catch (error) {
    console.error('Error updating answer:', error);
    throw error;
  }
};

const getAnswerAPI = (username, surveyId, date, authToken) =>
  axios({
    method: 'get',
    url: `${
      URL['BASE_URL_' + ENVIRONMENT]
    }/ans?username=${username}&surveyId=${surveyId}&date=${date}`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    validateStatus: false,
    // data: JSON.stringify(data),
  });

const getPendingSurveyAPI = (username, authToken) =>
  axios({
    method: 'get',
    url: `${
      URL['BASE_URL_' + ENVIRONMENT]
    }/ans/pendingSurvey?username=${username}`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    validateStatus: false,
    // data: JSON.stringify(data),
  });

const getLastSubmittedSurveyAPI = (username, authToken) =>
  axios({
    method: 'get',
    url: `${
      URL['BASE_URL_' + ENVIRONMENT]
    }/ans/latestSurvey?username=${username}`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    validateStatus: false,
    // data: JSON.stringify(data),
  });

export default ANSWER_API = {
  POST_ANSWER: postAnswerAPI,
  UPDATE_ANSWER: updateAnswerNewAPI,
  GET_ANSWER: getAnswerAPI,
  GET_PENDING_SURVEYS: getPendingSurveyAPI,
  GET_LAST_SUBMITTED_SURVEY: getLastSubmittedSurveyAPI,
};
