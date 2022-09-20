import axios from 'axios';

// ! ENVIRONMENT VARIABLE
import {ENVIRONMENT} from '@env';

// ! BASE URL
import URL from '../../config/constants';
console.log('Linked link:', ENVIRONMENT);
console.log(URL);
console.log('Link: in CACHE DATA:', `${URL['BASE_URL_' + ENVIRONMENT]}/cache`);

// * Post surveyList.
const postCacheDataAPI = (payload, authToken) =>
  axios({
    method: 'post',
    url: `${URL['BASE_URL_' + ENVIRONMENT]}/cache/create`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    validateStatus: false,
    data: JSON.stringify(payload),
  });

// * Update surveyList.
const updateCacheDataAPI = (payload, authToken) =>
  axios({
    method: 'put',
    url: `${URL['BASE_URL_' + ENVIRONMENT]}/cache/update`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    validateStatus: false,
    data: JSON.stringify(payload),
  });

// * Get surveyList.
const getCacheDataAPI = (username, surveyId, authToken) =>
  axios({
    method: 'get',
    url: `${
      URL['BASE_URL_' + ENVIRONMENT]
    }/cache?username=${username}&surveyId=${surveyId}`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    validateStatus: false,
  });

// * Delete surveyList.
const deleteCacheDataAPI = (id, authToken) =>
  axios({
    method: 'delete',
    url: `${URL['BASE_URL_' + ENVIRONMENT]}/cache/remove?dataId=${id}`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    validateStatus: false,
  });

export default CACHE_DATA_API = {
  POST_DATA: postCacheDataAPI,
  UPDATE_DATA: updateCacheDataAPI,
  GET_DATA: getCacheDataAPI,
  DELETE_DATA: deleteCacheDataAPI,
};
