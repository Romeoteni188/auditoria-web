import API from '../api'
import MainCollection from './mainCollection'
import AppSettingModel from '../models/appSettingModel'

class AppSettingCollection extends MainCollection {
  constructor() {
    super()
    /** @type {AppSettingModel[]} */
    this.items = []
  }

  _listApi(data) {
    return API.appSettings.listPublic(data)
  }

  _getModel() {
    return AppSettingModel
  }

  // Chatwoot
  isChatwootEnabled() {
    return this.items.find(item => item.isChatwootEnabled)?.computedValue
  }

  /**
   *
   * @param {string} [lang] Idioma de chatwoot
   * @returns
   */
  getChatwootToken(lang) {
    if (lang === 'pt') {
      const data =
        this.items.find(item => item.isChatwootTokenPT)?.computedValue || ''

      if (data) {
        return data
      }
    }

    return this.items.find(item => item.isChatwootToken)?.computedValue || ''
  }

  getChatwootSettings() {
    return (
      this.items.find(item => item.isChatwootSettings)?.computedValue ||
      undefined
    )
  }

  isOtpSmsEnabled() {
    return this.items.find(item => item.isOtpSmsEnabled)?.computedValue
  }
}

export default AppSettingCollection
