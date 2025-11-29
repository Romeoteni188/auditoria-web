class CompanyModel {
  constructor(node) {
    this.node = node || {}
  }

  get id() {
    return this.node.id
  }

  get name() {
    return this.node.name
  }

  /** @returns {boolean} */
  get hideExamScores() {
    return !this.node.is_academy
  }

  /** @returns {boolean} */
  get hidePierScores() {
    return this.node.hide_pier_scores
  }
}

export default CompanyModel
