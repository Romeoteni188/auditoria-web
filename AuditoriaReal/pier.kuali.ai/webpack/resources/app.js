import './bootstrap'
import Vue from 'vue'
import App from './App.vue'

// VUEX - https://vuex.vuejs.org/
import store from './store'

// VUE-ROUTER - https://router.vuejs.org/
import router from './router'

// PLUGINS
import vuetify from './plugins/vuetify'
import i18n from './plugins/vue-i18n'
import './plugins/vue-google-maps'
import './plugins/vue-shortkey'
import './plugins/vue-head'
import './plugins/vue-gtag'
import './plugins/apexcharts'
import './plugins/echarts'
import './plugins/animate'
import './plugins/clipboard'
import './plugins/moment'

// FILTERS
import './filters/capitalize'
import './filters/lowercase'
import './filters/uppercase'
import './filters/formatCurrency'
import './filters/formatDate'

import AppSettingCollection from './collections/appSettingCollection'
import UserStore from './store/userStore'

// STYLES
// Main Theme SCSS
import '../sass/theme.scss'

// Animation library - https://animate.style/
import 'animate.css/animate.min.css'

// Set this to false to prevent the production tip on Vue startup.
Vue.config.productionTip = false

// Sweet Alert 2

import VueSweetalert2 from 'vue-sweetalert2'
// import 'sweetalert2/dist/sweetalert2.min.css';
Vue.use(VueSweetalert2)

import VueTour from 'vue-tour'
Vue.use(VueTour)
require('vue-tour/dist/vue-tour.css')

import VueSmooth from 'vue2-smooth-scroll'
Vue.use(VueSmooth)
// window.Vue.use(require('vue-tour'));

import VueSocialSharing from 'vue-social-sharing'
Vue.use(VueSocialSharing)

/**GOOGLE ANALITYCS */
import VueGtag from 'vue-gtag'
Vue.use(VueGtag, {
  config: { id: 'G-VKDNX8WFF6' },
})

import dayjs from 'dayjs'
import esLocale from 'dayjs/locale/es'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import AppSettingStore from './store/appSettingStore'
import chatwootUtils from './vendor/chatwoot'
import CompanySettings from './utils/companySettings'
import API from './api'
dayjs.locale('es')
dayjs.extend(customParseFormat)

/*
|---------------------------------------------------------------------
| Main Vue Instance
|---------------------------------------------------------------------
|
| Render the vue application on the <div id="app"></div> in index.html
|
| https://vuejs.org/v2/guide/instance.html
|
*/
vuetify.framework.theme.dark = store.getters['app/toolbarTheme'] == 'dark'

const APP = {
  isLogged() {
    return typeof UserStore.getters.id() !== 'undefined'
  },
  async init() {
    this.cleanStorage()
    await this.loadUser()
    await AppSettingStore.actions.sync()

    if (
      this.isLogged() &&
      typeof window?.APP?.settings?.company_id === 'undefined'
    ) {
      try {
        const settings = await API.companies.settings()
        window.APP = window.APP || {}
        window.APP.settings = settings?.data?.data?.settings || {}
      } catch (error) {
        window.APP = window.APP || {}
        window.APP.settings = window.APP.settings || {}
      }
    }

    CompanySettings.render()
    new Vue({
      i18n,
      vuetify,
      router,
      store,
      render: h => h(App),
    }).$mount('#app')

    setTimeout(() => {
      this.loadChatwoot()
    }, 1000)
  },
  cleanStorage() {
    // const version = localStorage.getItem('version')
    // if (!version || version !== '5.24.6') {
    //   localStorage.clear()
    //   location.reload()
    // }
  },
  async loadUser() {
    const userData = localStorage.getItem('user_id')
    if (userData) {
      await UserStore.actions.sync()
    }
  },
  loadChatwoot() {
    chatwootUtils.loadChatwoot()
  },
}

APP.init()
