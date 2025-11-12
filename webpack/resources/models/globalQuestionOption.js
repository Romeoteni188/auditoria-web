class GlobalQuestionOptionModel {
  constructor(node) {
    this.node = node || {}
  }

  get id() {
    return this.node.uuid
  }

  get uuid() {
    return this.node.uuid
  }

  get option() {
    return this.node.option
  }
}

export default GlobalQuestionOptionModel
