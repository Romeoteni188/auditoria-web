class TicketTypeModel {
  constructor(node) {
    this.node = node || {}
  }

  get id() {
    return this.node.id
  }

  get name() {
    return this.node.name
  }
}

export default TicketTypeModel
