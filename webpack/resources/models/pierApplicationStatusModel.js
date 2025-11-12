import i18n from '../plugins/vue-i18n'

class PierApplicationStatusModel {
  constructor(node) {
    this.node = node || {}
  }

  get id() {
    return this.node.id
  }

  get slug() {
    return this.node.slug
  }

  get name() {
    return this.node.name
  }

  get color() {
    return this.node.color
  }

  get labelName() {
    switch (this.node.slug) {
      case 'pending':
        return i18n.t('pierStatus.pending.name')

      case 'active':
        return i18n.t('pierStatus.active.name')

      case 'completed':
        return i18n.t('pierStatus.completed.name')

      default:
        return this.name || '-'
    }
  }
}

export default PierApplicationStatusModel
