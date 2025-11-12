import i18n from '../plugins/vue-i18n'
import AppSettingStore from '../store/appSettingStore'
import UserStore from '../store/userStore'

const chatwootUtils = {
  async loadChatwoot() {
    const settings = AppSettingStore.getters.settings()
    const token = settings.getChatwootToken(i18n.locale)

    if (settings.isChatwootEnabled() && token) {
      window.addEventListener('chatwoot:ready', function() {
        if (UserStore.getters.isLogged()) {
          const user = UserStore.getters.userModel()

          let hash = user.hmacChatwoot
          if (i18n.locale === 'pt') {
            hash = user.hmacChatwootPT
            window.$chatwoot.setLocale('pt_BR')
          }

          window.$chatwoot.setUser('id-' + user.id, {
            email: user.email,
            name: user.fullName,
            company_name: user.companyName,
            identifier_hash: hash,
          })

          console.log('custom ', {
            company_name: user.companyName,
            user_type: 'candidate',
          })
          window.$chatwoot.setCustomAttributes({
            company_name: user.companyName,
            user_type: 'candidate',
          })
        }
      })

      const chatwootSettings = settings.getChatwootSettings()
      if (chatwootSettings) {
        window.chatwootSettings = chatwootSettings
      }

      ;(function(d, t) {
        var BASE_URL = 'https://app.chatwoot.com'
        var g = d.createElement(t),
          s = d.getElementsByTagName(t)[0]
        g.src = BASE_URL + '/packs/js/sdk.js'
        g.defer = true
        g.async = true
        s.parentNode.insertBefore(g, s)
        g.onload = function() {
          window.chatwootSDK.run({
            websiteToken: token,
            baseUrl: BASE_URL,
          })
        }
      })(document, 'script')
    }
  },
}

export default chatwootUtils
