/**
 * @typedef {Object} RoleplayMessageNode
 * @property {number} [id]
 * @property {string} [message]
 * @property {'bot' | 'user'} [agent]
 */

class RoleplayMessageModel {
  /** @param {RoleplayMessageNode} node  */
  constructor(node) {
    this.node = node || {}
  }

  get id() {
    return this.node.id
  }

  get isBot() {
    return this.node.agent === 'bot'
  }

  get message() {
    return this.node.message
  }
}

export default RoleplayMessageModel
