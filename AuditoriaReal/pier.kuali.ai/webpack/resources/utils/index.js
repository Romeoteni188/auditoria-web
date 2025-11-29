import patcher from './patcher'
const KEY_LENGHT = 3
import i18n from '../plugins/vue-i18n'

const UTILS = {
  chrypter: {
    encode(val) {
      let key = UTILS.str.rand(KEY_LENGHT)
      return window.base64.encode(val + key)
    },
    decode(val) {
      let str = window.base64.decode(val)
      return str.substring(0, str.length - KEY_LENGHT)
    },
  },
  str: {
    rand(length) {
      var result = ''
      var characters =
        'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
      var charactersLength = characters.length
      for (var i = 0; i < length; i++) {
        result += characters.charAt(
          Math.floor(Math.random() * charactersLength),
        )
      }
      return result
    },
    limit(string = '', limit = 0) {
      if (string.length <= limit) {
        return string
      }
      return string.substring(0, limit) + '...'
    },
  },
  toastr: {
    success(message, vm) {
      vm.$swal({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: message,
        showConfirmButton: false,
        timerProgressBar: true,
        timer: 2500,
      })
    },
    ok(message, vm) {
      vm.$swal({
        icon: 'success',
        title: vm.$t('utils.toastr.ok.title'),
        text: message,
      })
    },
    error(message, vm) {
      vm.$swal({
        icon: 'error',
        title: vm.$t('utils.toastr.error.title'),
        text: message,
      })
    },
    alert(message, vm) {
      vm.$swal({
        icon: 'warning',
        title: vm.$t('utils.toastr.alert.title'),
        text: message,
      })
    },
    info(message, vm) {
      vm.$swal({
        toast: false,
        icon: 'info',
        title: message,
        showConfirmButton: false,
        timerProgressBar: true,
        timer: 3000,
      })
    },
    promt(message, text, action, vm) {
      vm.$swal({
        icon: 'info',
        title: message,
        text: text,
        showCancelButton: true,
        confirmButtonText: i18n.t('toast.ok'),
        cancelButtonText: i18n.t('common.cancel'),
      }).then(result => {
        if (result.isConfirmed) {
          action()
        }
      })
    },
    confirm(title, message, options = {}, vm) {
      const { confirm = () => {} } = options
      return vm
        .$swal({
          title: title,
          html: message,
          showDenyButton: false,
          showCancelButton: true,
          confirmButtonText: 'OK',
          denyButtonText: 'Close',
        })
        .then(result => {
          /* Read more about isConfirmed, isDenied below */
          if (result.isConfirmed) {
            confirm()
          }
        })
    },
  },
  rules: {
    only_numbers: value => {
      const pattern = /^\d+$/
      return pattern.test(value) || vm.$t('utils.toastr.rules.only_numbers')
    },
    required: [value => !!value || vm.$t('utils.rules.required')],
    fail: [value => false || vm.$t('utils.toastr.rules.fail')],
  },
  const: {
    TIMEOUT: 1000,
    REFRESH: 100,
  },
  patcher,
  queryParams: {
    get(params) {
      let queryString = Object.keys(params)
        .map(key => key + '=' + params[key])
        .join('&')
      return queryString
    },
  },
  obj: {
    clone(obj) {
      if (null == obj || 'object' != typeof obj) return obj
      var copy = obj.constructor()
      for (var attr in obj) {
        if (obj.hasOwnProperty(attr)) {
          copy[attr] = Array.isArray(obj[attr]) ? [...obj[attr]] : obj[attr]
        }
      }
      return copy
    },
    diff(objA, objB) {
      let changes = {}
      for (var attr in objB) {
        if (Array.isArray(objB[attr])) {
          if (!UTILS.arr.equals(objB[attr], objA[attr])) {
            changes[attr] = objB[attr]
          }
        } else if (objA[attr] !== objB[attr]) {
          changes[attr] = objB[attr]
        }
      }
      return changes
    },
  },
  loadScript(src) {
    return new Promise(function(resolve, reject) {
      let script = document.createElement('script')
      script.src = src
      script.async = true

      script.onload = () => resolve(script)
      script.onerror = () => reject(new Error(`Script load error for ${src}`))

      document.head.append(script)
    })
  },
  storage: {
    // LocalStorage
    setObjItem(key, value) {
      if (typeof localStorage !== 'undefined') {
        try {
          localStorage.setItem(key, JSON.stringify(value))
        } catch (e) {
          console.error('Error', e)
        }
      }
    },
    getObjItem(key) {
      if (typeof localStorage !== 'undefined') {
        try {
          const resp = localStorage.getItem(key)
          if (typeof resp === 'undefined') {
            return resp
          }
          return JSON.parse(resp)
        } catch (e) {
          console.error('error', e)
        }
      }
    },
    storageClear() {
      localStorage.clear()
    },
  },
  getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min
  },
  darkenColor(hex, percent) {
    // Eliminar el '#' si está presente
    hex = hex.replace(/^#/, '')

    // Convertir a RGB
    let r = parseInt(hex.substring(0, 2), 16)
    let g = parseInt(hex.substring(2, 4), 16)
    let b = parseInt(hex.substring(4, 6), 16)

    // Reducir cada componente en el porcentaje dado
    r = Math.max(0, Math.floor(r * (1 - percent / 100)))
    g = Math.max(0, Math.floor(g * (1 - percent / 100)))
    b = Math.max(0, Math.floor(b * (1 - percent / 100)))

    // Convertir de nuevo a hexadecimal y devolver el color
    return `#${r.toString(16).padStart(2, '0')}${g
      .toString(16)
      .padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
  },
  getContrastedBWColor(bgColor) {
    // Eliminar el "#" si está presente
    bgColor = bgColor.replace('#', '')

    // Convertir el color a valores RGB
    let r = parseInt(bgColor.substring(0, 2), 16)
    let g = parseInt(bgColor.substring(2, 4), 16)
    let b = parseInt(bgColor.substring(4, 6), 16)

    // Calcular la luminancia relativa
    let luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255

    // Si la luminancia es alta, usar texto negro; si es baja, usar texto blanco
    return luminance > 0.5 ? '#000000' : '#FFFFFF'
  },
}
export default UTILS
