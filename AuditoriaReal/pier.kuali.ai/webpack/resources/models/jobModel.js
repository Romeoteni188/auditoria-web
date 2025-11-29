import { QuillDeltaToHtmlConverter } from 'quill-delta-to-html'
import CompanyModel from './companyModel'
import UTILS from '../utils'

class JobModel {
  constructor(node) {
    this.node = node || {}
  }

  get id() {
    return this.node.id
  }

  get name() {
    return this.node.name
  }

  get title() {
    return this.node.title
  }

  get companyId() {
    return this.node.company_id
  }

  get hasPier() {
    return this.node.has_pier
  }

  get meta() {
    return this.node.meta
  }

  get bannerUrl() {
    if (this.bannerImageUrl) {
      return this.bannerImageUrl
    }

    if (window?.APP?.banner_image_url) {
      return window.APP.banner_image_url
    }

    // Banner for webhelp
    if (this.companyId === 24 || this.companyId === 72) {
      return '/images/silabuz-concentrix-logo-2024.png'
    }
    // For Yape
    else if (this.companyId === 48) {
      return 'https://storage.googleapis.com/silabuz-app/Documentos%20varios/yape-2025-banner.png'
    }
    // For ivisa
    else if (this.companyId === 137) {
      return 'https://storage.googleapis.com/silabuz-app/Documentos%20varios/ivisa-banner.png'
    }

    return `https://storage.googleapis.com/silabuz-app/works/work_${UTILS.getRandomNumber(
      1,
      17,
    )}.jpg`
  }

  get bannerImageUrl() {
    if (window?.APP?.banner_image_url) {
      return window.APP.banner_image_url
    }

    return this.node.banner_image_url
  }

  get hideTitle() {
    if (this.bannerImageUrl) {
      return true
    }

    // Banner for webhelp
    if (this.companyId === 24 || this.companyId === 72) {
      return true
    }
    // For Yape
    else if (this.companyId === 48) {
      return true
    }

    return false
  }

  get hideBgShadow() {
    if (this.color) {
      return true
    }

    return this.hideTitle
  }

  get description() {
    return this.node.description
  }

  get state() {
    return this.node.state
  }

  get htmlDescription() {
    try {
      const template = JSON.parse(this.description)
      if (template) {
        const converter = new QuillDeltaToHtmlConverter(template.ops)
        return converter.convert()
      }
    } catch (error) {
      console.error('can not parse job description')
    }

    return ''
  }

  get companyModel() {
    return new CompanyModel(this.node.company)
  }

  get showMediaTestBeforeLogin() {
    return this.node.show_media_test_before_login
  }

  get languageCode() {
    return (
      {
        1: 'es',
        2: 'en',
        3: 'pt',
        4: 'fr',
      }[this.node.language_id] || undefined
    )
  }

  get color() {
    return this.node.color
  }

  get ctaLabel() {
    return this.node.cta_label
  }
}

export default JobModel
