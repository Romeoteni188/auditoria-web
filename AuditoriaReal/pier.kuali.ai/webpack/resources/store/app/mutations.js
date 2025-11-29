import Vuetify from '../../plugins/vuetify'

export default {
  /**
   * Main Toast
   */
  showToast: (state, toast) => {
    const { color, timeout, message } = toast

    state.toast = {
      message,
      color,
      timeout,
      show: true,
    }
  },
  hideToast: state => {
    state.toast.show = false
  },
  resetToast: state => {
    state.toast = {
      show: false,
      color: 'black',
      message: '',
      timeout: 3000,
    }
  },

  /**
   * User
   */
  setUser: (state, user) => {
    const { name, email, id } = user

    state.user = {
      name,
      email,
      id,
    }
  },

  /**
   * Theme and Layout
   */
  setGlobalTheme: (state, theme) => {
    Vuetify.framework.theme.dark = theme === 'dark'

    state.globalTheme = theme
  },
  setLocale: (state, locale) => {
    state.locales.locale = locale
    state.locales.fallbackLocale = locale
  },
  setRTL: (state, isRTL) => {
    Vuetify.framework.rtl = isRTL
    state.isRTL = isRTL
  },
  setContentBoxed: (state, isBoxed) => {
    state.isContentBoxed = isBoxed
  },
  setMenuTheme: (state, theme) => {
    state.menuTheme = theme
  },
  setToolbarTheme: (state, theme) => {
    state.toolbarTheme = theme
  },
  setTimeZone: (state, zone) => {
    state.time.zone = zone
  },
  setTimeFormat: (state, format) => {
    state.time.format = format
  },
  setCurrency: (state, currency) => {
    state.currency = currency
  },
  setToolbarDetached: (state, isDetached) => {
    state.isToolbarDetached = isDetached
  },

  setExamQuestions: (state, data) => {
    state.exam.questions = data
  },
  setExamAnswers: (state, data) => {
    state.exam.answers = data
  },
  setExamStep: (state, data) => {
    state.exam.step = data
  },
  setExamHeaders: (state, data) => {
    state.exam.headers = data
  },
  setExamId: (state, data) => {
    state.exam.id = data
  },
  setExamDate: (state, data) => {
    state.exam.date = data
  },

  setReminderEmail: (state, data) => {
    state.reminder.email = data
  },
  setReminderPassword: (state, data) => {
    state.reminder.password = data
  },
  setUserToken: (state, data) => {
    state.user.token = data
  },
}
