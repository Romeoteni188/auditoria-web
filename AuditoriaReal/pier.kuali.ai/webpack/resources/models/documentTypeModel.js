import i18n from '../plugins/vue-i18n'

class DocumentTypeModel {
  constructor(node) {
    this.node = node || {}
    this.countryCode = ''
  }

  get id() {
    return this.node.id
  }

  get slug() {
    return this.node.slug
  }

  get name() {
    if (this.countryCode?.toUpperCase() === 'CO') {
      return i18n.t('application.form.documents_cedula.' + this.node.pattern)
    }

    return i18n.t('application.form.documents.' + this.node.pattern)
  }

  setCountryCode(countryCode) {
    this.countryCode = countryCode
  }
}

export default DocumentTypeModel
