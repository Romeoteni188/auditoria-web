import API from '../api'
import UTILS from '../utils'
import PublicGlobalQuestionModel from '../models/publicGlobalQuestionModel'

class PublicGlobalQuestionCollection {
  constructor() {
    this.total = 0
    /** @type {PublicGlobalQuestionModel[]} */
    this.items = []
    this.dataList = []
  }

  _listApi(data) {
    return API.publicGlobalQuestions.list(data)
  }

  async list(data) {
    let response
    response = await this._listApi(data)
    this.responseData = response

    this.dataList = response.data.data
    this.items = response.data.data.map(
      data => new PublicGlobalQuestionModel(data),
    )
    this.total = response.data.total
  }

  async getAll(data) {
    const _data = UTILS.obj.clone(data || {})
    _data.page = 1
    await this._getAll(_data)
  }

  sortOptions() {
    this.items.forEach(item => {
      const options = item.node.global_question_options || []
      options.sort(function(a, b) {
        return a.position - b.position
      })
    })
  }

  async _getAll(data, list) {
    let response
    data = data || {}
    data.perpage = 200
    list = list || []
    data.page = data.page || 1

    response = await this._listApi(data)
    const hasNext = !!response.data.next_page_url
    list = list.concat(response.data.data)

    if (hasNext) {
      data.page = data.page + 1
      return this._getAll(data, list)
    }

    this.dataList = list
    this.items = list.map(data => new PublicGlobalQuestionModel(data))
    this.total = list.length
  }
}

export default PublicGlobalQuestionCollection
