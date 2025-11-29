/**
 * @typedef {Object} RoleplayApplicationNode
 * @property {number} [id]
 * @property {string} [roleplay__context_html	]
 * @property {string} [roleplay__asistente_id]
 */

import API from '@/api'

class RoleplayApplicationModel {
  /** @param {RoleplayApplicationNode} [node]  */
  constructor(node) {
    /** @type {RoleplayApplicationNode} */
    this.node = node || {}
  }

  get id() {
    return this.node.id
  }

  get ropleplayAsistenteId() {
    return this.node.roleplay__asistente_id
  }

  get roleplayContextHtml() {
    return this.node.roleplay__context_html
  }
}

RoleplayApplicationModel.fetch = async function(id) {
  const response = await API.roleplayApplications.get(id)
  console.log(response)
  return new RoleplayApplicationModel(response.data)
}

export default RoleplayApplicationModel
