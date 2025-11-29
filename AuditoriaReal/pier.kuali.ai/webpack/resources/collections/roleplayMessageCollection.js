import API from '../api'
import MainCollection from './mainCollection'
import RoleplayMessageModel from '../models/roleplayMessageModel'

class RoleplayMessageCollection extends MainCollection {
  constructor() {
    super()
    /** @type {RoleplayMessageModel[]} */
    this.items = []
  }

  _listApi(data) {
    return API.roleplayMessages.list(data)
  }

  _getModel() {
    return RoleplayMessageModel
  }
}

export default RoleplayMessageCollection
