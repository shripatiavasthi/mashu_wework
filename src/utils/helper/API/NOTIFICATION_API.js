import axios from 'axios';

// ! ENVIRONMENT VARIABLE
import {ENVIRONMENT} from '@env';

// ! BASE URL
import URL from '../../config/constants';
console.log('Linked link:', ENVIRONMENT);
console.log(URL);
console.log(
  'Link: in NOTIFICATION:',
  `${URL['BASE_URL_' + ENVIRONMENT]}/notifications`,
);

// * User Login.
const notificationsAPI = (username, authToken) =>
  axios({
    method: 'get',
    url: `${
      URL['BASE_URL_' + ENVIRONMENT]
    }/notifications/all?username=${username}`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    validateStatus: false,
  });

const notificationsDetailsAPI = async (id, userId, authToken) =>
  axios({
    method: 'get',
    url: `${
      URL['BASE_URL_' + ENVIRONMENT]
    }/notifications?notificationId=${id}&userId=${userId}`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    validateStatus: false,
  });

export default NOTIFICATION_API = {
  NOTIFICATIONS: notificationsAPI,
  NOTIFICATIONS_DETAILS: notificationsDetailsAPI,
};
