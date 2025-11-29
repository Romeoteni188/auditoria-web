import API from '../api'
import JobModel from './jobModel'
import PublicJobCollection from '../collections/publicJobCollection'
import JobApplicationModel from './jobApplicationModel'

class PublicJobModel extends JobModel {}

PublicJobModel.fetch = async function(jobId) {
  const data = await API.publicJobs.fetchById(jobId)

  if (data?.data) {
    return new PublicJobModel(data.data)
  }

  return
}

PublicJobModel.apply = async function(data) {
  const response = await API.publicJobs.apply(data)
  return new JobApplicationModel(response.data)
}

PublicJobModel.resend = async function(data) {
  return await API.publicJobs.resend(data)
}

export default PublicJobModel
