import Vue from 'vue'
import UserModel from '../models/userModel'
import Util from '../utils'
import store from '../store'

const LABEL = 'store_user'

const update = function() {
  Util.storage.setObjItem(LABEL, state)
}

const state = Vue.observable(
  Util.storage.getObjItem(LABEL) || {
    id: undefined,
    email: undefined,
    name: undefined,
    lastname: undefined,
  },
)

const getters = {
  id: () => state.id,
  name: () => state.name,
  lastName: () => state.lastName,
  email: () => state.email,
  userModel: () => new UserModel(state),
  isLogged() {
    return !!store.getters['app/userToken']
  },
}

const mutations = {
  setUser(user) {
    for (let [key, value] of Object.entries(user)) {
      state[key] = value
    }

    update()
  },
}

const actions = {
  async sync() {
    const user = await UserModel.fetchMe()
    mutations.setUser(user.node)

    return user
  },
}

const UserStore = {
  getters,
  mutations,
  actions,
}

export default UserStore
