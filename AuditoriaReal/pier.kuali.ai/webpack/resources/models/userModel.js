import API from '../api'
import store from '../store'

class UserModel {
  constructor(node) {
    this.node = node || {}
  }

  get name() {
    return this.node.name
  }

  get lastName() {
    return this.node.lastname
  }

  get email() {
    return this.node.email
  }

  get id() {
    return this.node.id
  }

  get hmacChatwoot() {
    return this.node.hmac_chatwoot
  }

  get hmacChatwootPT() {
    return this.node.hmac_chatwoot_pt
  }

  get fullName() {
    return `${this.node.name || ''} ${this.node.lastname || ''}`.trim()
  }

  get companyName() {
    return this.node.company_name
  }

  async fetch() {
    let response = await API.users.auth()
    this.node = response.data
  }
}

UserModel.fetchMe = async function() {
  const response = await API.users.me()
  return new UserModel(response?.data)
}

UserModel.login = async function(token, vm) {
  store.dispatch('app/setUserToken', token)

  /**GA LOGIN */
  vm.$gtag.event('login', { method: 'Email' })

  // Check if user belongs to an Academy company and update window.APP.settings
  try {
    console.log('[UserModel.login] START - Fetching progress...')
    const progressResponse = await API.users.progress()
    console.log('[UserModel.login] Progress response:', progressResponse)

    if (progressResponse.data && progressResponse.data.data && progressResponse.data.data.length > 0) {
      const items = progressResponse.data.data
      console.log('[UserModel.login] Progress items count:', items.length)
      console.log('[UserModel.login] Progress items:', items)

      // Log each item to see company details
      items.forEach((item, index) => {
        console.log(`[UserModel.login] Item ${index}:`, {
          path_id: item.path_id,
          path_name: item.path?.name,
          company_id: item.company?.id,
          company_name: item.company?.name,
          is_academy: item.company?.is_academy,
          full_company: item.company
        })
      })

      // Check if any of the user's paths belong to an Academy company
      const hasAcademyCompany = items.some(item => {
        return item.company?.is_academy === true
      })

      // Update window.APP.settings.is_academy so CompanySettings.isAcademy() returns correct value
      window.APP = window.APP || {}
      window.APP.settings = window.APP.settings || {}
      window.APP.settings.is_academy = hasAcademyCompany

      // If user belongs to Academy company, load their company settings (banner, etc)
      if (hasAcademyCompany) {
        const academyItem = items.find(item => item.company?.is_academy === true)

        // Store company identification for isAvla() check
        if (academyItem?.company) {
          window.APP.settings.company_id = academyItem.company.id
          window.APP.settings.company_slug = academyItem.company.slug
          console.log('[UserModel.login] Set company identification:', {
            company_id: academyItem.company.id,
            company_slug: academyItem.company.slug
          })
        }

        if (academyItem?.company?.settings) {
          console.log('[UserModel.login] Loading Academy company settings:', academyItem.company.settings)
          // Merge company settings into window.APP.settings
          if (academyItem.company.settings.dashboard_banner) {
            window.APP.settings.dashboard_banner = academyItem.company.settings.dashboard_banner
          }
          if (academyItem.company.settings.brand) {
            window.APP.settings.brand = academyItem.company.settings.brand
          }
        }
      }

      console.log('[UserModel.login] RESULT - is_academy:', hasAcademyCompany)
      console.log('[UserModel.login] window.APP.settings after update:', window.APP.settings)
    } else {
      console.log('[UserModel.login] No progress data found')
    }
  } catch (error) {
    console.error('[UserModel.login] Error checking Academy status:', error)
  }

  vm.$root.$emit('update_user')

  if (vm.$route.query.redirect == undefined) {
    vm.$router.push('/')
  } else {
    vm.$router.push(vm.$route.query.redirect)
  }
}

export default UserModel
