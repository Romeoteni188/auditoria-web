import dayjs from 'dayjs'
import JobModel from './jobModel'
import { MainModel } from './mainModel'
import API from '../api'
import PierApplicationModel from './pierApplicationModel'

class ApplicationModel extends MainModel {
  get id() {
    return this.node.id
  }

  get interview() {
    return this.node.pier_application || {}
  }

  get email() {
    return this.node.email
  }

  get firstName() {
    return this.node.first_name
  }
  get lastName() {
    return this.node.last_name
  }

  get phone() {
    return this.node.phone
  }

  get documentType() {
    // TODO: Change to new field document_type_id
    return this.node.document_type
  }

  get documentNumber() {
    return this.node.document_number
  }

  get createdAt() {
    return this.node.created_at
  }

  get job() {
    return this.node.job
  }

  get humanizedCreated() {
    return dayjs(this.createdAt).format('DD MMM YYYY HH:mm')
  }

  get isRejected() {
    return this.node.is_rejected
  }

  get interviewStatus() {
    return this.node.pier_application?.status
  }

  get jobModel() {
    return new JobModel(this.node.job)
  }

  get pierApplicationModel() {
    return new PierApplicationModel(this.node.pier_application)
  }
}

ApplicationModel.update = async function(id, data) {
  const response = await API.applications.update(id, data)
  return new ApplicationModel(response.data)
}

export default ApplicationModel
