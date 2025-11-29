class AppSettingModel {
  constructor(node) {
    this.node = node || {}
  }

  get slug() {
    return this.node.slug
  }

  get value() {
    return this.node.value
  }

  get computedValue() {
    const value = this.node.value
    if (this.node.type === 'boolean') {
      return value === 'true' || value === '1'
    } else if (this.node.type === 'json') {
      try {
        return JSON.parse(value)
      } catch (error) {
        console.error('can not parse ', value, error)
        return
      }
    }

    return value
  }

  get isChatwootEnabled() {
    return this.node.slug === 'chatwoot_app_enabled'
  }

  get isChatwootToken() {
    return this.node.slug === 'chatwoot_app_token'
  }

  get isChatwootTokenPT() {
    return this.node.slug === 'chatwoot_app_token_pt'
  }

  get isChatwootSettings() {
    return this.node.slug === 'chatwoot_app_settings'
  }

  get isOtpSmsEnabled() {
    return this.node.slug === 'otp_sms'
  }
}

export default AppSettingModel
