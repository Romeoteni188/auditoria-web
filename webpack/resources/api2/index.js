// import MyError from './utils/MyError'
import callAPI from './connector'
import PATHS from './paths'

const API2 = {


  users: {
    //AUTH
    async login(credentials) {
      return callAPI('post', PATHS.LOGIN, { data: credentials });
    },

    async logout(data) {
      return callAPI('post', PATHS.LOGOUT, { data });
    },

    async autologin(data) {
      return callAPI('post', PATHS.AUTOLOGIN, { data });
    },



  },

};

export default API2;
