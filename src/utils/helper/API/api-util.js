// ENVIRONMENT VARIABLE
import {ENVIRONMENT} from '@env';

// BASE URL
import URL from '../../config/constants';

//LOCAL STORAGE CALL
import {getData} from '../../helper/localStorage';

const getUrl = async () => {
  let baseURL = URL['API_URL_' + ENVIRONMENT];

  // get api version from local-storage
  let apiVersion = await getData('api_version');
  return ENVIRONMENT === 'STAGING'
    ? `${baseURL}${apiVersion}/mock`
    : `${baseURL}${apiVersion}/mobile`;
};

export default getUrl;
