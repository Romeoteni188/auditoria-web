import Vue from 'vue'
import AppSettingCollection from '../collections/appSettingCollection'

const state = Vue.observable({
  settings: new AppSettingCollection(),
})

const getters = {
  settings: () => state.settings,
}

const mutations = {}

const actions = {
  async sync() {
    await state.settings.getAll()
  },
}

const AppSettingStore = {
  getters,
  mutations,
  actions,
}

export default AppSettingStore
