import axios from 'axios';

// ! ENVIRONMENT VARIABLE
import {ENVIRONMENT} from '@env';

// ! BASE URL
import URL from '../../config/constants';
console.log('Linked link:', ENVIRONMENT);
console.log(URL);
console.log(
  'Link: in USER HEALTH:',
  `${URL['BASE_URL_' + ENVIRONMENT]}/userHealth`,
);

// * Check for Health Data.
const getData = (username, authToken) =>
  axios({
    method: 'get',
    url: `${URL['BASE_URL_' + ENVIRONMENT]}/userHealth?username=${username}`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    validateStatus: false,
  });

const postData = (payload, authToken) =>
  axios({
    method: 'post',
    url: `${URL['BASE_URL_' + ENVIRONMENT]}/userHealth/create`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    data: JSON.stringify(payload),
    validateStatus: false,
  });

const updateData = (payload, authToken) =>
  axios({
    method: 'put',
    url: `${URL['BASE_URL_' + ENVIRONMENT]}/userHealth/update`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    data: JSON.stringify(payload),
    validateStatus: false,
  });

export default USER_HEALTH_API = {
  GET_HEALTH_DATA: getData,
  POST_HEALTH_DATA: postData,
  UPDATE_HEALTH_DATA: updateData,
};
