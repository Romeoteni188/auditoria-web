import API from '@/api'
import DocumentTypeModel from '../models/documentTypeModel'
import UTILS from '../utils'

class DocumentTypeCollection {
  constructor() {
    this.total = 0
    /** @type {DocumentTypeModel[]} */
    this.items = []
    this.dataList = []
  }

  _listApi(data) {
    return API.publicJobs.type_documents(data)
  }

  async list(data) {
    let response
    response = await this._listApi(data)
    this.responseData = response

    this.dataList = response.data.data
    this.items = response.data.data.map(data => new DocumentTypeModel(data))
    this.total = response.data.total
  }

  async getAll(data) {
    const _data = UTILS.obj.clone(data || {})
    _data.page = 1
    await this._getAll(_data)
  }

  async _getAll(data, list) {
    let response

    response = await this._listApi(data)
    list = response.data

    this.dataList = list
    this.items = list.map(data => new DocumentTypeModel(data))
    this.total = list.length
  }

  setCountryCode(countryCode) {
    this.items.forEach(item => item.setCountryCode(countryCode))
  }
}

export default DocumentTypeCollection
