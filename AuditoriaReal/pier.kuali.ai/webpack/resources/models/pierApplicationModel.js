import dayjs from 'dayjs'
import JobApplicationModel from './jobApplicationModel'
import PierApplicationStatusModel from './pierApplicationStatusModel'

class PierApplicationModel {
  constructor(node) {
    this.node = node || {}
  }

  get id() {
    return this.node.id
  }

  get jobApplicationModel() {
    return new JobApplicationModel(this.node.application)
  }

  get createdAt() {
    return this.node.created_at
  }

  get humanizedCreated() {
    return dayjs(this.createdAt).format('DD MMM YYYY HH:mm')
  }

  get statusModel() {
    return new PierApplicationStatusModel(this.node.status)
  }
}

export default PierApplicationModel
