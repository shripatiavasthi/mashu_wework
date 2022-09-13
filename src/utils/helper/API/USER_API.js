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

export default USER_API = {
  LOGIN: loginAPI,
};
