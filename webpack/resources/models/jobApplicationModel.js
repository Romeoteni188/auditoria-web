import JobModel from "./jobModel";

class JobApplicationModel {
  constructor(node) {
    this.node = node || {}
  }

  get id() {
    return this.node.id
  }

  get email() {
    return this.node.email
  }

  get isRejected() {
    return this.node.is_rejected
  }

  get jobModel() {
    return new JobModel(this.node.job);
  }
}

export default JobApplicationModel
