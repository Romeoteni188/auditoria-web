import axios from 'axios';
import UTILS from '../utils';
import store from '../store'

const BASE_URL = '/';

// let token = document.head.querySelector('meta[name="csrf-token"]');


const caller = axios
  .create({
    baseURL: BASE_URL,
    withCredentials: true,
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    }
  });
caller.defaults.withCredentials = true;
caller.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest'


function addToFormdata(formdata, data, key) {
  if (data instanceof Array) {
    for (let i = 0; i < data.length; i++) {
      const element = data[i]

      addToFormdata(formdata, element, `${key}[${i}]`)
    }
  }

  // File
  else if (data instanceof File) {
    formdata.append(key, data)
  }

  // Object
  else if (typeof data === 'object') {
    for (const [_key, value] of Object.entries(data)) {

      addToFormdata(formdata, value, `${key}[${_key}]`)
    }
  }

  // Other
  else {
    formdata.append(key, data)
  }
}

function toMultipart(data) {
  if (data instanceof FormData) {
    return data
  }

  const formData = new FormData()

  for (const [key, value] of Object.entries(data)) {
    addToFormdata(formData, value, key)
  }

  return formData
}

const call = async (_type, _endpoint, _body, _options) => {

  if (store.getters["app/userToken"]) {
    caller.defaults.headers.common['Authorization'] = 'Bearer ' + store.getters["app/userToken"];

  }

  if (_options?.isMultipart) {
    caller.defaults.headers.common['Content-Type'] = 'multipart/form-data'
    _body = toMultipart(_body)
  } else {
    caller.defaults.headers.common['Content-Type'] = 'application/json'
  }


  var _data = undefined;
  switch (_type) {
    case 'get':
      _data = await caller.get(_endpoint, { params: _body });
      break;
    case 'post':
      _data = await caller.post(_endpoint, _body, _options);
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
    return await call(type, endpoint, options.data, options.options);
  } catch (error) {
    throw error;
  }
}
export default callAPI;
