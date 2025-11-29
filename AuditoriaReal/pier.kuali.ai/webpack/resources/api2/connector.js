import axios from 'axios';
import store from '../store'

// FIXME: change to env
const BASE_URL = process.env.MIX_API_URL + "/api";

const caller = axios
  .create({
    baseURL: BASE_URL,
    withCredentials: true,
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
      'Access-Control-Allow-Origin': '*',
    }
  });


//caller.defaults.headers.common[''] = 'XMLHttpRequest'


const call = async (_type, _endpoint, _body) => {
  var _data = undefined;

  if (store.getters["app/userToken"]) {
    caller.defaults.headers.common['Authorization'] = 'Bearer ' + store.getters["app/userToken"];
  }


  switch (_type) {
    case 'get':
      _data = await caller.get(_endpoint);
      break;
    case 'post':
      _data = await caller.post(_endpoint, _body);
      break;
    case 'put':
      _data = await caller.put(_endpoint, _body);
      break;
    case 'delete':
      _data = await caller.delete(_endpoint, _body);
      break;
    default:
      throw new Error('Not allowed method')
  }
  return _data;
}

async function callAPI(type, endpoint, options = {}) {

  try {
    return await call(type, endpoint, options.data);
  } catch (error) {
    throw error;
  }
}
export default callAPI;
