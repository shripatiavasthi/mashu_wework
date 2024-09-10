import axios from 'axios';

// ! ENVIRONMENT VARIABLE
import {ENVIRONMENT} from '@env';

// ! BASE URL
import URL from '../../config/constants';
console.log('Linked link:', ENVIRONMENT);
console.log(URL);
console.log('Link: in USER:', `${URL['BASE_URL_' + ENVIRONMENT]}/user/login`);

// * User Login.
const loginAPI = payload =>
  axios({
    method: 'post',
    url: `${URL['BASE_URL_' + ENVIRONMENT]}/user/login`,
    headers: {
      'Content-Type': 'application/json',
    },
    validateStatus: false,
    data: JSON.stringify(payload),
  });

// * Get data-use status

const getDataUseStatus = authToken =>
  axios({
    method: 'get',
    url: `${URL['BASE_URL_' + ENVIRONMENT]}/user/data-use-status`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    validateStatus: false,
  });

// * Update data-use status
const updateDataUseStatus = authToken =>
  axios({
    method: 'put',
    url: `${URL['BASE_URL_' + ENVIRONMENT]}/user/update-data-use-status`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    validateStatus: false,
  });

const deleteProfile = authToken =>
  axios({
    method: 'delete',
    url: `${URL['BASE_URL_' + ENVIRONMENT]}/user/delete`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    validateStatus: false,
  });

export default USER_API = {
  LOGIN: loginAPI,
  GET_DATA_USE_STATUS: getDataUseStatus,
  UPDATE_DATA_USE_STATUS: updateDataUseStatus,
  DELETE_PROFILE: deleteProfile,
};
