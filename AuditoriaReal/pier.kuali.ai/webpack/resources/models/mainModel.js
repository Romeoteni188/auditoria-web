import dayjs from 'dayjs'

export class MainModel {
  constructor(node) {
    this.node = node || {}
  }

  get hzCreated() {
    return dayjs(this.node.created_at).format('DD MMM YYYY HH:mm')
  }
}
