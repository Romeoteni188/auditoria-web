/**
 * @typedef {Object} BrandSettings
 * @property {string} primary_color
 * @property {string} logo_url - brand image url
 * @property {string} logo_square_url - brand image squuare url, ratio 1:1
 */

/**
 * @typedef {Object} AuthSettings
 * @property {string} pattern_url
 * @property {string} logo_url
 * @property {string} brand_title
 * @property {string} bg_color
 */

/**
 * @typedef {Object} DashboardBannerSettingTexts
 * @property {string} title
 * @property {string} description
 * @property {string} language__code
 */

/**
 * @typedef {Object} DashboardBannerSettings
 * @property {string} bg_color
 * @property {string} image_url
 * @property {boolean} is_active
 * @property {DashboardBannerSettingTexts[]} texts
 */

/**
 * @typedef {Object} AppSettings
 * @property {BrandSettings} brand
 * @property {AuthSettings} auth
 * @property {DashboardBannerSettings} dashboard_banner
 */

/**
 * @typedef {Object} App
 * @property {AppSettings} settings
 */

class CompanySettings {
  /** @returns {AppSettings} */
  static getAppSettings() {
    return window?.APP?.settings || {}
  }

  static getBrandLogo() {
    return CompanySettings.getAppSettings()?.brand?.logo_url
  }

  static getBrandSquareLogo() {
    return CompanySettings.getAppSettings()?.brand?.logo_square_url
  }

  static hasBanner() {
    const bannerSettings = CompanySettings.getAppSettings()?.dashboard_banner
    return bannerSettings && bannerSettings?.is_active
  }

  static isAcademy() {
    const result = !!window.APP?.settings?.is_academy
    console.log('[CompanySettings.isAcademy] Called')
    console.log('[CompanySettings.isAcademy] window.APP:', window.APP)
    console.log('[CompanySettings.isAcademy] window.APP.settings:', window.APP?.settings)
    console.log('[CompanySettings.isAcademy] is_academy value:', window.APP?.settings?.is_academy)
    console.log('[CompanySettings.isAcademy] Result:', result)
    return result
  }

  static hasOldProgress() {
    return !!window.APP.settings.has_old_progress
  }

  static isAvla() {
    // Check from settings first (subdomain-based or company_id)
    if (window.APP?.settings?.company_id === 142) {
      return true
    }

    // Fallback: Check from user's company (if available in user object)
    if (window.user && window.user.company_id === 142) {
      return true
    }

    // Additional check: AVLA is Academy company, check by company name in settings
    if (window.APP?.settings?.company_slug === 'avla') {
      return true
    }

    return false
  }

  static render() {
    /** @type AppSettings */
    const settings = CompanySettings.getAppSettings() || {}

    // Configuramos el color principal
    if (settings.brand?.primary_color) {
      document.documentElement.style.setProperty(
        '--v-primary-base',
        settings.brand?.primary_color,
        'important',
      )
    }

    // Configuramos el uso del bg image con el logo de la empresa
    if (settings.brand?.logo_url) {
      const style = document.createElement('style')
      style.innerHTML = `
        .bg-brand-image {
          background-image: url("${settings.brand?.logo_url}") !important;
          background-size: cover;
          background-position: center;
        }
      `
      document.head.appendChild(style)
    }
  }
}

export default CompanySettings
